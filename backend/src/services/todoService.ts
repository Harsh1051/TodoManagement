import { AppDataSource } from "../config/data-source";
import { Todo } from "../entities/Todo";

export interface CreateTodoInput {
  title: string;
  description: string;
  userId: number;
  companyId?: number | null;
}

export async function getUserTodos(
  userId: number,
  companyId?: number | null,
  userRole?: string
): Promise<Todo[]> {
  const todoRepo = AppDataSource.getRepository(Todo);
  const qb = todoRepo
    .createQueryBuilder("todo")
    .leftJoinAndSelect("todo.user", "user")
    .leftJoinAndSelect("todo.updatedBy", "updatedBy");

  if (companyId) {
    if (userRole === "admin") {
      qb.where("todo.companyId = :companyId", { companyId });
    } else {
      qb.where(
        "todo.companyId = :companyId AND (todo.userId = :userId OR user.role = 'admin')",
        { companyId, userId }
      );
    }
  } else {
    qb.where("todo.userId = :userId OR user.role = 'admin'", { userId });
  }

  return await qb.orderBy("todo.createdAt", "DESC").getMany();
}

export async function createTodo({
  title,
  description,
  userId,
  companyId,
}: CreateTodoInput): Promise<Todo> {
  const todoRepo = AppDataSource.getRepository(Todo);
  const todo = todoRepo.create({
    title,
    description,
    status: "Pending",
    userId,
    companyId: companyId || null,
  });
  return await todoRepo.save(todo);
}

export async function updateTodoStatus(
  id: string | number,
  status: string,
  updatedById: number
): Promise<Todo | null> {
  const todoRepo = AppDataSource.getRepository(Todo);
  const todoId = typeof id === "string" ? parseInt(id, 10) : id;

  await todoRepo.update({ id: todoId }, { status, updatedById });
  return await todoRepo.findOne({
    where: { id: todoId },
    relations: ["user", "updatedBy"],
  });
}

export async function deleteTodo(id: string | number): Promise<void> {
  const todoRepo = AppDataSource.getRepository(Todo);
  const todoId = typeof id === "string" ? parseInt(id, 10) : id;
  await todoRepo.delete({ id: todoId });
}
