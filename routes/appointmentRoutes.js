import express from 'express'
import { userAuth } from '../middlewares/authMiddleware.js'
import { bookAppointments, cancelAppointment, getAllAppointments, getAppointmentDetails, getUserAppointments, updateAppointmentStatus } from '../controllers/appointmentsController.js'
import { isAdmin } from '../middlewares/authMiddleware.js'

const router = express.Router()

router.post('/create',userAuth,isAdmin,bookAppointments)

router.get('/get-all',userAuth,isAdmin,getAllAppointments)

router.get('/get-details/:id',userAuth,isAdmin,getAppointmentDetails)

router.patch('/update-status/:id',userAuth,isAdmin,updateAppointmentStatus)

router.get('/get-user-appointments/:id',userAuth,getUserAppointments)

router.post('/cancel/:id',userAuth,cancelAppointment)

export default router;