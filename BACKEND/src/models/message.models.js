import mongoose, { Schema } from "mongoose";

const messageSchema = new Schema(
    {
        content:
        {
            type:String
        },
        message_date:
        {
            type:Date,
            default:Date.now()
        },
        sender: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        receiver: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {timestamps:true}
)

export const Message = mongoose.model("Message", messageSchema)