import { User } from "./user.model";
import { hashPassword,comparedPassword } from "../../utils/hash";
import { generateToken } from "../../utils/jwt";

export const createUser =async(data:any)=>{
    data.password=await hashPassword(data.password)
    return User.create(data);
}

export  const LoginUser =async(email:string,password:string)=>{
    const user =await User.findOne({email})
        if (!user) {
            throw new Error("User not found!")
        }
    
    const isMatch= await comparedPassword(password, user.password);
    if(!isMatch){
        throw new Error("Invalid credentials");
    }
 const token = generateToken({ id: user._id });
  return { user, token };
}

export const getUsers =async()=>{
    return User.find()
}