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

export const userService ={
    createUser
}