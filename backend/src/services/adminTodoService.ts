import nodemailer from "nodemailer";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { Todo } from "../entities/Todo";

export interface AdminAddTodoInput {
  title: string;
  description: string;
  sendToAll?: boolean;
  selectedEmail?: string;
  companyId?: number | null;
}

const getTransporter = () => {
  return nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export async function addTodoAndSendEmail({
  title,
  description,
  sendToAll,
  selectedEmail,
  companyId,
}: AdminAddTodoInput): Promise<{ message: string }> {
  if (!title || !description) {
    throw new Error("Title and Description are required");
  }

  const userRepo = AppDataSource.getRepository(User);
  const todoRepo = AppDataSource.getRepository(Todo);

  let recipients: string[] = [];

  if (sendToAll) {
    const whereClause: any = {};
    if (companyId) {
      whereClause.companyId = companyId;
    }

    const users = await userRepo.find({
      where: whereClause,
      select: ["id", "email"],
    });

    recipients = users.map((u) => u.email);

    const todos = users.map((user) =>
      todoRepo.create({
        title,
        description,
        status: "Pending",
        userId: user.id,
        companyId: companyId || null,
      })
    );

    if (todos.length > 0) {
      await todoRepo.save(todos);
    }
  } else {
    if (!selectedEmail) {
      throw new Error("User email is required");
    }

    const whereClause: any = { email: selectedEmail };
    if (companyId) {
      whereClause.companyId = companyId;
    }

    const user = await userRepo.findOne({
      where: whereClause,
    });

    if (!user) {
      throw new Error("Employee not found in your company workspace");
    }

    recipients = [user.email];

    const newTodo = todoRepo.create({
      title,
      description,
      status: "Pending",
      userId: user.id,
      companyId: companyId || null,
    });

    await todoRepo.save(newTodo);
  }

  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    const transporter = getTransporter();
    for (const email of recipients) {
      try {
        await transporter.sendMail({
          from: `"Admin" <${process.env.EMAIL_USER}>`,
          to: email,
          subject: "📝 New Task Assigned",
          html: `<p>Hello,</p><p>You have a new task in your company workspace:</p><ul><li><strong>${title}</strong></li><li>${description}</li></ul>`,
        });
      } catch (mailError) {
        console.error(`Failed to send email to ${email}:`, mailError);
      }
    }
  }

  return { message: "Task(s) assigned and notification(s) sent" };
}
