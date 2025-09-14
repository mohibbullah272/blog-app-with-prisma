import { Router } from "express";
import { userController } from "./user.controller";


const router = Router()

router.get('/:id',userController.getMe)
router.post("/",userController.createUser)


export const userRouter = router