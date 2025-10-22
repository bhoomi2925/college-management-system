import mongoose from 'mongoose'

const connectDB = async () =>{     //arrow function to connect with database
    try {
       const conn = await mongoose.connect("mongodb://localhost:27017/college-management");  //connect to database
        console.log('connected to database')
        
    } catch (error) {
        console.log(`error in connecting to databse ${error}`)
    }
}

export default connectDB  // send function to server file