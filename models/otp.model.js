import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
    otpType:{
    type:String,
    },
    sendby:{
    type:String,
    },
    expiredat:{
    type:String,
    },
    otp:{
    type:String,
    },
});
  
    
    
 

const Otp = mongoose.model("Otp", otpSchema);

export default Otp;