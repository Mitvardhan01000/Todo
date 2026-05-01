import { NextResponse } from "next/server"
import connectDB from "../../../config/db"
import Todo from "../../../models/Todo"

export async function POST(request) {
    try {
        
        const body = await request.json()
        const {task,status} = body

        if(!task){
            return NextResponse.json({success: false, message: 'Task Required'})
        }

        await connectDB()

        const todo = await Todo.create({
            task,
            status: status || "pending"
        })

        
        
        return NextResponse.json({success: true, message: 'Todo Added'})

    } catch (error) {
        return NextResponse.json({success: false, message: error.message})
    }
}

export async function GET(request) {
    
    try {
        
        await connectDB()

        const todos = await Todo.find().sort({ createdAt: -1})

        return NextResponse.json({ success: true, todos})

    } catch (error) {
         return NextResponse.json({success: false, message: error.message})
    }
}

export async function DELETE(request) {

    try {
        
        await connectDB()

        const { searchParams } =new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ success: false, message: "Todo ID is required" })
        }

        const deletedTodo = await Todo.findByIdAndDelete(id);

        if (!deletedTodo) {
            return NextResponse.json({ success: false, message: "Todo not found" });
        }

        return NextResponse.json({ success: true, message: "Todo Deleted" });

    } catch (error) {
        return NextResponse.json({ success: false, message: error.message });
    }
    
}