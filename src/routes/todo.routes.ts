import { Router } from 'express';
import { createTodo, deleteTodo, getTodo, updateTodo } from '../controllers/todo.controller';

const router = Router();

router.post('/todo', createTodo);
router.get('/todos', getTodo);
router.delete("/todo/:id", deleteTodo);
router.put("/todo/:id", updateTodo); 

export default router;
