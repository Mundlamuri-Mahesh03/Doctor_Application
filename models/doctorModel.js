import mongoose from 'mongoose'

const doctorSchema = new mongoose.Schema({
    name:{type:String,required:[true,"Name is required"]},
    about:{type:String,required:[true,"about is required"]},
    degree:{type:String,required:[true,"degree is required"]},
    specialty:{type:String,required:[true,"specialty is required"]},
    experience:{type:Number,required:[true,"specialty is required"]},
    fees:{type:Number,required:[true,"fees is required"]},
    password:{type:String,required:[true,"password is required"]},
    email: {type:String,required:[true,"Email is required"],unique:true},
    image:{type:String},
    phone:{type:String},
    address:{type:String},
    dob:{type:String},
    gender:{type:String},
    available:{type:Boolean,default:true},
},{timestamps:true });

const doctorModel = mongoose.model('doctor',doctorSchema)

export default doctorModel;