import express from 'express'
import { getAllUsers, getStats, getUsersDetails, updatePassword, updateUser, userLogin, userRegister } from '../controllers/userController.js'
import { userAuth,isAdmin } from '../middlewares/authMiddleware.js'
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

router.get('/get-all',userAuth,isAdmin,getAllUsers)

// Get users Details || GET

router.get('/get-user/:id',userAuth,isAdmin,getUsersDetails)


// Get All Stats

router.get('/get-stats',userAuth,isAdmin,getStats)

export default router;