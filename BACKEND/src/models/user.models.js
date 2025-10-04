import mongoose, {Schema} from "mongoose"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

export const Gender = ["MALE", "FEMALE", "OTHER"]
export const Subclass = ["Admin", "Student", "Teacher"]

const userSchema = new Schema(
    {
        address:
        {
            street:
            {
                type:String,
                required:true
            },
            building_no:
            {
                type:Number,
                required:true
            },
            city:
            {
                type:String,
                required:true
            }
        },
        mobile:
        {
            type:String,
            required:true
        },
        email:
        {
            type:String,
            required:true
        },
        user_id:
        {
            type:String,
            required:true
        },
        password:
        {
            type:String,
            required:true
        },
        name:
        {
            fname:
            {
                type:String,
                required:true
            },
            lname:
            {
                type:String,
                required:true
            }
        },
        gender:
        {
            type:String,
            enum:Gender,
            required:true
        },
        dob:
        {
            type:Date,
            required:true
        },
        role:
        {
            type:String,
            enum:Subclass,
            required:true
        },
        adminRef: {
            type:Schema.Types.ObjectId,
            ref:"Admin"
        },
        refreshToken:
        {
            type:String
        }
    },
    {
        timestamps:true
    }
)

userSchema.pre("save", async function(next){
    if(this.isModified("password")){
        this.password = await bcrypt.hash(this.password, 20)
        next()
    }
})

userSchema.methods.isPasswordCorrect = async function(password) {
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken = function(){
    return  jwt.sign(
        {
            _id: this._id,
            email: this.email
        },
        process.env.ACCESS_TOKEN,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}


userSchema.methods.generateRefreshToken = function(){
    return  jwt.sign(
        {
            _id: this._id,
        },
        process.env.REFRESH_TOKEN,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export const User = mongoose.model("User", userSchema)