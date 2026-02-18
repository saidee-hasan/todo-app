import { model, Schema } from "mongoose";
import { ITodo } from "../interface/todo.interface";

 const todoSchema = new Schema<ITodo>({
    
  title: {
    type: String,
    required: true,
    trim: true,
     unique: true,
     uppercase:true

  },
  description: {
    type: String,
    trim: true,
    default: "",
    lowercase:true
  },
  completed: {
    type: Boolean,
    default: false
  },

},{
    timestamps:true
})


export const Todo = model("Todo",todoSchema)