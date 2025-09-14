import { Prisma } from "@prisma/client"
import prisma from "../../config/db"

const createPost =async(payload:Prisma.PostsCreateInput)=>{
    try {
        const result = await prisma.posts.create({
            data:payload
        })
        return result
    } catch (error) {
        console.log(error)
    }
    }
    
    const getSinglePost = async(id:number)=>{
        try {
            const result = await prisma.posts.findUnique({
                where:{
                    id
                },
               
            })
            return result
        } catch (error) {
            console.log(error)
        }
    }
    

    const updatePost = async(id:number , payload:Prisma.PostsUpdateInput)=>{
        try {
            const result = await prisma.posts.update({
                where:{
                    id
                },
                data:payload
            })
            return result
        } catch (error) {
            console.log(error)
        }
    }

    const deletePost = async(id:number)=>{
        try {
            const result = await prisma.posts.delete({
                where:{
                    id
                }
            })
            return result
        } catch (error) {
            console.log(error)
        }
    }

 export   const postService ={
        createPost,
        updatePost,
        getSinglePost,
        deletePost
    }