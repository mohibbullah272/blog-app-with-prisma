import { Router } from "express";
import { postController } from "./post.controller";



const router = Router()

router.get('/:id',postController.getSinglePost)
router.post('/',postController.createPost)
router.delete('/:id',postController.deletePost)
router.patch('/:id',postController.updatePost)

export  const postRouter = router