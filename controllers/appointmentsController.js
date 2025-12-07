import appointmentModel from "../models/appointmentsModel.js";
import doctorModel from "../models/doctorModel.js";
import userModel from "../models/userModel.js";

export const bookAppointments = async(req,res)=>{
    try{
     const {userId,doctorId,amount,slotDate,slotTime,payment} = req.body;
     if(!userId || !doctorId || !amount|| !slotTime){
        return res.status(400).send({
            success:false,
            message:"Please provide all fields"
        })
     }
     
     const appointment = new appointmentModel({
        userId,
        doctorId,
        slotDate,
        slotTime,
        amount,
        payment
     })
     await appointment.save()

     res.status(201).send({
        success:true,
        message:"Appointment Book Successfully",
        appointment
     })

    }
    catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in Create appointment API",
            error,
        })
    }
}


export const getAllAppointments = async(req,res)=>{

    try{
        const appointments = await appointmentModel.find({})

        res.status(200).send({
            success:true,
            message:"All appointments are fetched successfully",
            totalCount:appointments.length,
            appointments
        })

    }catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in Create appointment API",
            error,
        })
    }

}


export const getAppointmentDetails = async(req,res)=>{
    try{
     const {id} = req.params;

     if(!id){
        return res.status(404).send({
            success:false,
            message:"Please Provide Appointment"
        })
     }
 
    const appointment = await appointmentModel.findById(id)

    if(!appointment){
        return res.status(404).send({
            success:true,
            message:"No Appointments are found by this ID."
        })
    }

    // find user & doctor 

    const user = await userModel.findOne({_id:appointment?.userId})
    const doctors = await doctorModel.findOne({_id:appointmentModel?.doctorId})

    res.status(200).send({
        success:true,
        message:"Appointment Details Fetched Successfully",
        appointmentDetails:{
            clientName:user?.name,
            clientPhone:user?.phone,
            clientEmail:user?.email,
            doctorName:user?.name,
            doctorPhone:doctors?.phone,
            doctorEmail:doctors?.email,
            bookingDate:appointment?.slotDate,
            bookingTime:appointment?.slotTime,
            amount:appointment?.amount,
            bookingStatus:appointment?.bookingStatus,
            paymentMode:appointment?.payment
        }
    })


    }catch(error){
         console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in Create appointment API",
            error,
        })
    }
}


export const updateAppointmentStatus = async(req,res)=>{
    try{
        const {id} =req.params;

        if(!id){
            return res.status(404).send({
                success:false,
                message:"Please Provide Appointment ID",
            })
        }

        const {appointmentStatus} =req.body;

        const appointmentStatusUpdate = await appointmentModel.findByIdAndUpdate(id,{$set:{status:appointmentStatus}},{returnOriginal:false})


        res.status(200).send({
            success:true,
            message:"Appointment Status Has been updated"
        })

        if(!appointmentStatus){
            return res.status(404).send({
                success:false,
                message:'Please Provide Appointment ID'
            })
        }

    }catch(error){
      console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in Create appointment API",
            error,
        })
    }
}



export const getUserAppointments = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(404).send({
                success: false,
                message: "Please provide User ID"
            });
        }

        // Check if user exists
        const user = await userModel.findById(id);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        // Fetch all appointments for this user
        const appointments = await appointmentModel.find({ userId: id });

        if (appointments.length === 0) {
            return res.status(200).send({
                success: true,
                message: "No appointments found for this user",
                totalCount: 0,
                appointments: []
            });
        }

        return res.status(200).send({
            success: true,
            message: "User Appointments Fetched Successfully",
            totalCount: appointments.length,
            appointments
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in Get User Appointments API",
            error
        });
    }
};



export const cancelAppointment = async(req,res)=>{
    try{
       const {id} = req.params;

       if(!id){
        return res.status(404).send({
         success:false,
         message:"Please Provide Appointment ID."
        })
       }
        const appointment = await appointmentModel.findById(id);
        if(!appointment){
            return res.status(404).send({
                success:false,
                message:"No Appointment ID"
            })
        }
        await appointment.updateOne({$set:{status:'cancel'}})

        res.status(200).send({
            success:true,
            message:"Appointment Cancelled Successfully"
        })
    }catch(error){
    console.log(error)
    res.status(500).send({
        success:false,
        message:"Error in cancel appointment API ."
    })
    }
}