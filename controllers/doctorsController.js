
import doctorModel from './../models/doctorModel.js';


export const addDoctor = async(req,res)=>{
    try{
        const {name,email,degree,fees,about,gender,phone,address,image,specialty,experience,dob}=req.body;

        if(!name || !email||!degree||!fees||!about||!gender||!phone||!address||!specialty||!experience||!dob){
            return res.status(400).send({
                success:false,
                message:"Please provide all fields",

            })
        }

        const photoBase64 = req.file && req.file.buffer.toString('base64')
        const doctorData = {name,email,degree,fees,about,gender,phone,address,image:photoBase64,specialty,experience,dob}
        const doctor = new doctorModel(doctorData)
       await doctor.save()

       res.status(201).send({
        success:true,
        message:"Doctor Created",
        doctor
       })

    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in add doctor API",
            error
        })
    }
}


export const getAllDoctor = async(req,res)=>{
    try{
     const doctors = await doctorModel.find()
     res.status(200).send({
        success:true,
        message:"All Doctors List",
        totalCount:doctors.length,
        doctors
     })
     
    }catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in getting doctor info",
            error
        })
    }
}

export const getDoctorDetails = async(req,res)=>{
    try{
        const {id} =req.params;
        if(!id){
            return res.status(404).send({
                success:false,
                message:"Doctor id is needed",
            })
        }

      const doctor = await doctorModel.findById(id)

      if(!doctor){
        return res.status(404).send({
            success:false,
            message:"No Doctor Details Found"
        })
      }

       return res.status(200).send({
            success: true,
            message: "Doctor details fetched successfully",
            data: doctor
        });

    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:error
        })
    }
}


export const updateDoctor = async(req,res) =>{
    try{

        const {id}= req.params;
        if(!id){
            return res.status(404).send({
                success:false,
                message:"Please add doctor Id"
            })
        }

        const data = req.body;
        const photoBase64 = req.file && req.file.buffer.toString('base64');
        const doctor = await doctorModel.findByIdAndUpdate(id,{$set:data},{returnOriginal:false})

        res.status(200).send({
            success:true,
            message:"Doctor details updated successfully",
            doctor
        })

    }catch(error){
      res.status(500).send({
        success:false,
        message:"Error in update Doctor API",
        error
      })
    }
}


export const deleteDoctor = async(req,res)=>{
    try{
      const {id} = req.params;
    if(!id){
        return res.status(404).send({
            success:false,
            message:"Please Add Doctor Id"
        })
    }
    await doctorModel.findByIdAndDelete(id);
    res.status(200).send({
        success:true,
        message:"Doctor deleted Successfully"
    })
      
    }
    catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:error
        })
    }
}



export const updateAvailableStatus = async(req,res)=>{
    try{
        const {id} = req.params;
        if(!id){
            return res.status(404).send({
                success:false,
                message:"Please add doctor id"
            })
        }
        const {availableStatus:boolean} = req.body;

        if(!availableStatus){
            return  res.status(404).send({
                success:false,
                message:"Please provide available status"
            })
        }

        const doctor = await doctorModel.findByIdAndUpdate(id,{$set:{available:availableStatus}},{returnOriginal:false})

        res.status(200).send({
            success:true,
            message:"Doctor status has been updated",
        })

    }
    catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Failed to update the Doctor API",
            error
        })
    }
}