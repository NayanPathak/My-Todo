import mongoose from "mongoose";
import { timeStamp } from "node:console";
import { maxLength } from "zod";
import { required } from "zod/v4/core/util.cjs";


const TodoSchema = new mongoose.Schema(
    {
      title: {
        type: String,
        required: [true,"please enter title"],
        trim: true,
        maxLength: [100, "title lenth should be less than 100"]
      }
    },
    {
      desciption:{
        type : String,
        required: [true, "please enter the description"],
        trim: true,
        maxLength: [500, "description length should be less than 500"]
      }

    },
    {
        completed: {
            type: Boolean,
            default: false,
        }
    },
    {
        priority:{
            type: String,
            enum: ["low", "medium", "high"],
            default: lowercase,
        }
    },
    {
        timestamps: true,
    }
);


//OverwriteModelError: Cannot overwrite 'Todo' model once compiled.
export default mongoose.models.Todo || mongoose.model("Todo", TodoSchema)