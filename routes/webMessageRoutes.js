import express from 'express'
import { createMessage, deleteWebMessage, getAllMessages } from '../controllers/webMessageController.js'
import { isAdmin } from '../middlewares/authMiddleware.js'
import { userAuth } from './../middlewares/authMiddleware.js';

const router = express.Router()

//Create Message || POST
router.post('/create',createMessage)

// Get Message || GET
router.get('/get-all',getAllMessages)

// Delete Message || Delete 
router.delete('/delete/:id',userAuth,isAdmin,deleteWebMessage)


export default router;