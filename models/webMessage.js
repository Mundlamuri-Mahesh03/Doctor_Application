import mongoose from 'mongoose'

const webMessageSchema = new mongoose.Schema({
    name:{type:String,required:[true,"Name is required"]},
    contact:{type:String,required:[true,"contact number or email is required"]},
    message:{type:String,required:[true,"Message is Required"]}
},{timestamps:true });

const webMessageModel = mongoose.model('webmessage',webMessageSchema)

export default webMessageModel;