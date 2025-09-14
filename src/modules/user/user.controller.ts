import { Request,Response } from "express";
import { userService } from "./user.service";

const createUser = async(req:Request,res:Response)=>{
    try {
        const result = await userService.createUser(req.body)
        res.status(201).json({
            "message":"user create successful",
            data:result
        })
    } catch (error) {
        console.log(error)
    }
}

export const userController ={
    createUser
}