import { Router } from "express";
import {
  fetchTodos,
  addTodo,
  changeTodoStatus,
  removeTodo,
} from "../controllers/todoController";
import verifyToken from "../middleware/verifyToken";

const router = Router();

router.get("/", verifyToken, fetchTodos);
router.post("/add", verifyToken, addTodo);
router.patch("/update/:id", verifyToken, changeTodoStatus);
router.delete("/delete/:id", verifyToken, removeTodo);

export default router;

