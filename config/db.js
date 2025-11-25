import mongoose from 'mongoose';
import 'colors';

const connectDB = async () =>{
    mongoose.connection.on(`connected`,()=>{
        console.log(`Mongodb Database Connected`.bgMagenta.white)
    }) 
    await mongoose.connect(`${process.env.PROJECT_LOCAL_URL}/doctorapp`)
}

export default connectDB;