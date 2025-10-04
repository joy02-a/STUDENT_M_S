import mongoose, { Schema } from "mongoose"
const adminSchema = new Schema(
    {
        description:
        {
            type: String,
            // required:true
        },

        adds:
        [
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"Message",
            }
        ],
        user: { type: Schema.Types.ObjectId, ref: "User" },
    },
    {
        timestamps: true
    }
)

export const Admin = mongoose.model("Admin", adminSchema)