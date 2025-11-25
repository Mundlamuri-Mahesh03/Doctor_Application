// const express = require('express')


import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import testRoutes from './routes/testRoutes.js'
import morgan from 'morgan'
import cors from 'cors'
import 'colors'
import connectDB from './config/db.js'
import userRoutes from './routes/userRoutes.js'
import webMessageRoutes from './routes/webMessageRoutes.js'
import doctorRoutes from './routes/doctorRoutes.js'
import appointmentRoutes from './routes/appointmentRoutes.js'

//


const app =  express()

// dotenv 

connectDB();

// middlewares

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// routes 

app.use('/api/v1/test',testRoutes)
app.use('/api/v1/user',userRoutes)
app.use('/api/v1/doctor',doctorRoutes)
app.use('/api/v1/webmessage',webMessageRoutes)
app.use('/api/v1/appointments',appointmentRoutes)


app.get('/',(req,res)=>{
    res.send(`<h1>Node Server Running</h1>`)
})


const PORT = process.env.PORT || 5000
app.listen(PORT,()=>{
    console.log(`node Server Running ${process.env.NODE_ENV} Mod on port ${PORT}`.bgCyan.yellow)
})