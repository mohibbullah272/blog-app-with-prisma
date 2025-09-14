import { Prisma } from "@prisma/client";
import prisma from "../../config/db";

const createUser =async(payload:Prisma.UsersCreateInput)=>{
try {
    const result = await prisma.users.create({
        data:payload
    })
    return result
} catch (error) {
    console.log(error)
}
}

const getMe = async(id:number)=>{
    try {
        const result = await prisma.users.findUnique({
            where:{
                id
            },
            include:{
                posts:true
            }
        })
        return result
    } catch (error) {
        console.log(error)
    }
}

export const userService ={
    createUser,
    getMe
}