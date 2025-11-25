import express from 'express'
import { getTestController } from '../controllers/getTestController.js'

const router = express.Router()


// routes
router.get('/',getTestController)


export default router