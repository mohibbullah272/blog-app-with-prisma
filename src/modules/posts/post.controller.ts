import { Request, Response } from "express"
import { postService } from "./post.service"

const createPost = async(req:Request,res:Response)=>{
    try {
        const result = await postService.createPost(req.body)
        res.status(201).json({
            "message":"post create successful",
            data:result
        })
    } catch (error) {
        console.log(error)
    }
}
const getSinglePost = async(req:Request,res:Response)=>{
    try {
        const result = await postService.getSinglePost(Number(req.params.id))
        res.status(201).json({
           
            data:result
        })
    } catch (error) {
        console.log(error)
    }
}
const updatePost = async(req:Request,res:Response)=>{
    try {
        const result = await postService.updatePost(Number(req.params.id),req.body)
        res.status(201).json({
           
            data:result
        })
    } catch (error) {
        console.log(error)
    }
}
const deletePost = async(req:Request,res:Response)=>{
    try {
        const result = await postService.deletePost(Number(req.params.id))
        res.status(201).json({
           
            data:result
        })
    } catch (error) {
        console.log(error)
    }
}

export const postController={
    createPost,
    deletePost,
    updatePost,
    getSinglePost
}
