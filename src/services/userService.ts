import User, { IUser, UserRole } from "../model/User";
import bcrypt from "bcryptjs";
import ApiError from "../utils/ApiError";


export const getAllUsers = async (): Promise<IUser[]> => {
    return User.find().select("-password -__v");
};

export const getUserById = async (id: string): Promise<IUser> => {
    const user = await User.findById(id).select("-password -__v");
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return user;
    
}

export const addUsers = async (data: Partial<IUser>): Promise<IUser> => {
    const exists = await User.findOne({ email: data.email });
    if (exists) {
        throw new ApiError(400, "User already exists");
    }
    const hashedPassword = await bcrypt.hash(data.password!, 10);

    const user = new User({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: data.role
    });
    return user.save().then((user) => {
        return user
    })
   
}

export const updatUser = async(id: string, data: Partial<IUser>): Promise<IUser> => {
    const user = await User.findById(id);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    if (data.password) {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        user.password = hashedPassword;
    }
    user.name = data.name || user.name;
    user.email = data.email || user.email;
    user.role = data.role || user.role;
    return user.save().then((user) => {
        return user
    })
}

export const deleteUsers = async(id:string): Promise<IUser> => {
    const user= await User.findByIdAndDelete(id);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return user
}