import { Router } from "express";
import { addTodo } from "../controllers/adminTodoController";
import {
  fetchEmployeesController,
  addEmployeeController,
  removeEmployeeController,
} from "../controllers/adminEmployeeController";
import verifyToken from "../middleware/verifyToken";
import isAdmin from "../middleware/isAdmin";

const router = Router();

// Todo broadcast
router.post("/add", verifyToken, isAdmin, addTodo);

// Employee / User account management
router.get("/employees", verifyToken, isAdmin, fetchEmployeesController);
router.post("/employees", verifyToken, isAdmin, addEmployeeController);
router.delete("/employees/:id", verifyToken, isAdmin, removeEmployeeController);

export default router;
