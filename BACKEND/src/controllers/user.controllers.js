import {asyncHandler} from '../utils/asyncHandler.js'
import {User} from '../models/user.models.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import { Admin } from '../models/admin.models.js'


const Users = asyncHandler(async(req, res) => {
    // get user details from frontend
    // validation - not empty
    // check if user already exists : username, email
    // create user object - create entry in db
    // remove passsword and refreshtoken field from response
    // check for user creation
    // return res

    const{address:{street, building_no, city}, mobile, email, user_id, password, name:{fname, lname}, gender, dob, role} = req.body

    const isUserExists = await User.findOne({
        $or:[{email}, {mobile}]
    })

    if(isUserExists){
        throw new ApiError(400, "user already exists")
    }

    const user = await User.create({
        address:{street, building_no, city},
        mobile,
        email,
        user_id,
        password,
        name:{fname, lname},
        gender,
        dob,
        role
    })


    if(role === "Admin"){
        const admin = await Admin.create({
            user:user._id,
            description:`${user.name.fname} ${user.name.lname} - Admin`
        });
        user.adminRef = admin._id;
        await user.save();
    }

    const updatedUser = await User.findById(user._id);

    res.status(201).json(
        new ApiResponse(201, updatedUser, "User created Successfully")
    )

})

const createDescription = asyncHandler(async(req, res) => {
    const {description, adds} = req.body

    if(description.trim() === ""){
        throw new ApiError(400, "description is required")
    }

    const isExists = await Admin.findOne({description})
    if(isExists){
        throw new ApiError(400, "description is already exists")
    }

    const CreateDescription = await Admin.create({
        description,
        adds:adds,
    })

    return res.status(201).json(
        new ApiResponse(201, CreateDescription, "description is created")
    )
})

const getDescrip = asyncHandler(async(req, res) => {

    const extractDesc = await Admin.find();

    return res.status(200).json(
        new ApiResponse(200, extractDesc, "all desc extract successful")
    )
})

const descripOwner = asyncHandler(async(req, res) => {
    const {id} = req.params

    const findUser = await User.findById(id)

    return res.status(201).json(
        new ApiResponse(201, findUser, "Userfind")
    )
})

const Updatedescrip = asyncHandler(async(req, res) => {
    const{id} = req.params
    const {description} = req.body

    const Update = await Admin.findByIdAndUpdate(
        id,
        {description:description.toUpperCase()},
        {new: true, runValidators: true}
    )

    return res.status(200).json(
        new ApiResponse(200, Update, "Update successfull")
    )
})

const deleteDescrip = asyncHandler(async(req, res) => {
    const{id} = req.params

    const deleted = await Admin.findByIdAndDelete(id)

    return res.status(200).json(
        new ApiResponse(200, deleted, "Delete successfully")
    )
})

export{
    Users,
    createDescription,
    getDescrip,
    descripOwner,
    Updatedescrip,
    deleteDescrip
}

