import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getTodos, addTodo, clearAllTodos, deleteTodo, toggleTodo, editTodo
} from "../controllers/todoController.js";

const router = express.Router();

router.get("/", authMiddleware, getTodos);
router.post("/", authMiddleware, addTodo);
router.delete("/all", authMiddleware, clearAllTodos);
router.delete("/:id", authMiddleware, deleteTodo);
router.put("/:id", authMiddleware, toggleTodo);
router.put("/edit/:id", authMiddleware, editTodo);

export default router;