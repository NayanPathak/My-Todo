"use server";
import { revalidatePath } from "next/cache";
import connectDB from "@/lib/db";
import Todo from "@/models/todo";
import { todoSchema } from "@/validations/todo";
import { success } from "zod";


export async function createTodo(data){
  try{
     const validatedData = todoSchema.parse(data)

     await connectDB()

     const todo = await Todo.create(validatedData);

     revalidatePath("/");

     return {
        success: true,
        data: JSON.parse(JSON.stringify(todo)),
     };

  }
  catch(error){
    throw error

  }


}