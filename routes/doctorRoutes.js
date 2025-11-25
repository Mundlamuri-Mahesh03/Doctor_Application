import express from 'express'
import { isAdmin, userAuth } from './../middlewares/authMiddleware.js';
import upload from './../middlewares/multer.js';
import { addDoctor, deleteDoctor, getAllDoctor, getDoctorDetails, updateAvailableStatus, updateDoctor } from '../controllers/doctorsController.js';


const router = express.Router()

router.post('/add',userAuth,isAdmin,upload.single('image'),addDoctor)

router.get('/get-all',getAllDoctor)

router.get('/get-details/:id',getDoctorDetails)

router.patch('/update/:id',userAuth,isAdmin,upload.single('image'),updateDoctor)

router.delete('/delete/:id',userAuth,isAdmin,deleteDoctor)

router.patch('/update-status/:id',userAuth,isAdmin,updateAvailableStatus)
export default router;