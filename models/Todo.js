import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({

    task: { type: String, required: true},
    status: { type: String, default: 'pending'}

})

const Todo = mongoose.models.Todo || mongoose.model('Todo', todoSchema)

export default Todo