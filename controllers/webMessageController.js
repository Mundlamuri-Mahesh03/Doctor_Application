import webMessageModel from "../models/webMessage.js";

export const createMessage = async(req,res)=>{
    try{
        const {name,contact,message} = req.body;
        if(!name || !contact || !message){
            return res.status(402).send({
                success:false,
                message:"Please provide All fields"
            })
        }
       const webMessage = new webMessageModel({name,contact,message});
       webMessage.save();
       res.status(201).send({
        success:true,
        message:"Your Message SentSuccessfully",
        webMessage
       })
    }catch(error){
        console.log(error)
            res.status(500).send({
                success:false,
                message:"Failed to load Message"
            })
        
    }
}

export const getAllMessages = async (req,res)=>{
    try{
        const webMessages = await webMessageModel.find({})
        res.status(201).send({
            success:true,
            message:"Web messages fetched Successfully",
            totalCount:webMessages.length,
            webMessages,
        })
    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error Messages request"
        })
    }
}


export const deleteWebMessage = async(req,res)=>{
    try{
      const {id} = req.params 

      if(!id){
        return res.status(404).send({
            success:false,
            message:"Please Provide message id"
        })
      }
      
      // find message 
      const webMessage = await webMessageModel.findByIdAndDelete(id)

      res.status(201).send({
       success:true,
       message:"Message has been deleted"
      })

    }catch(error){
        console.log(error)
         return res.status(500).send({
            success:false,
            message:"Please Provide message id",
            error
        })
    }
}
