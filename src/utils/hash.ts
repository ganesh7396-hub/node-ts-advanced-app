//import bcrypt from "bcrypt";

import bcrypt from "bcrypt";

export const hashPassword =async(password:string)=>{
    return bcrypt.hash(password,10);
}

export const comparedPassword =(password:string,hash:string)=>{
    return bcrypt.compare(password,hash);
}