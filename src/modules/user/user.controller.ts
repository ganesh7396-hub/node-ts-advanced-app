import { Request,Response } from "express";
import * as userService from "./user.service";

export const register =async(req:Request,res:Response)=>{
    const user =await userService.createUser(req.body)
    res.status(201).json(user)
}
export const login = async (req: Request, res: Response) => {
  const result = await userService.LoginUser(
    req.body.email,
    req.body.password
  );
  res.json(result);
};

export const getAllUsers = async (req: Request, res: Response) => {
  const users = await userService.getUsers();
  res.json(users);
};