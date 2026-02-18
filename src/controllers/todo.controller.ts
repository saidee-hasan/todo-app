import { Request, Response } from 'express';
import { Todo } from '../models/todo.model';


export const createTodo = async (req: Request, res: Response) => {
  try {
    const { title, description, completed } = req.body;
    
    if (!title) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }

    const todo = await Todo.create({
      title,
      description,
      completed: completed ?? false 
    });

    res.status(201).json({ success: true, data: todo });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};



export const getTodo =  async (req: Request, res: Response) => { 



    try {
        
        const todo = await Todo.find()
       res.status(201).json({ success: true, data: todo });
    } catch (error) {
            res.status(500).json({ success: false, message: "Server Error" });
    }
}



export const deleteTodo =  async (req: Request, res: Response) => { 


try {
    
const { id } = req.params;
 const deletedTodo = await Todo.findByIdAndDelete(id);
 res.status(200).json({ success: true, message: "Todo deleted successfully", data: deletedTodo });

} catch (error) {
     res.status(500).json({ success: false, message: "Server Error" });
}


}


export const updateTodo =  async (req: Request, res: Response) => { 


try {
    
const { id } = req.params;
    const { title, description, completed } = req.body;
 const updatedTodo = await Todo.findByIdAndUpdate(
      id, { title, description, completed },
 
      { new: true, runValidators: true } 
    );
if (!updatedTodo) {
      return res.status(404).json({ success: false, message: "Todo not found" });
    }

    res.status(200).json({ success: true, data: updatedTodo });

} catch (error) {
     res.status(500).json({ success: false, message: "Server Error" });
}


}

