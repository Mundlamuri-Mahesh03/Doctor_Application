import express from 'express'
import { updatePassword, updateUser, userLogin, userRegister } from '../controllers/userController.js'
import { userAuth } from '../middlewares/authMiddleware.js'
import upload from '../middlewares/multer.js'

const router = express()

// Register

router.post('/register',userRegister)

//Login 
router.post('/login',userLogin)

//Update Profile || Patch 

router.patch('/update/:id',userAuth,upload.single('image'),updateUser)

// Update Password || Patch
router.patch('/update-password/:id',userAuth,updatePassword)


export default router;