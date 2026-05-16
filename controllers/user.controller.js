import User from "../models/user.model.js";
import Otp from "../models/otp.model.js";
import { generateToken, verifyToken } from "../utils/jwt.js";
export const signup =async (req, res) => {

  var email = req.body.email;
  var password = req.body.password;
  var mobile = req.body.mobile;
  var name = req.body.name;

  if(!email || !mobile || !password || !name ){
    return res.json({
      message:"all field are required"
    })
  }

  const existuser= await User.findOne({email:email});
  if (existuser){
     return res.json({
    message: "this email is all ready exist",
    
  });
  }

  const newuser = new User({ email, mobile, password, name });
  await newuser.save()

 

  return res.json({
    message: "data submitted successfully",
    data: { email, name, mobile }
  });
}


export const login =async  (req,res)=>{
  try {
    var email = req.body.email; 
    var password = req.body.password;

    const existuser=await User.findOne ({email}); 

    if (!existuser){ 
      return res.json({ 
        message: "this email is not registered", 
      }); 
    }

    if(existuser.password!=password){ 
      return res.json({ 
        message: "invalid email password", 
      }); 
    }

    const token=generateToken({id:existuser._id , email:existuser.email})
    return res.json({ 
      message: "login successfully", 
       
      token
    }); 
  }

  
  catch(error){
     return res.json({ 
      message: "server error", 
      error: error. message
    }); 
  }

}


export const allUser = async (req, res) => {

  const alluser = await User.find();

  if (alluser.length == 0) {
    return res.json({
      message: "no user found",
    });
  }

  return res.json({
    message: "get all users successfully",
    data: alluser
  });
};

export const sendotp = async (req, res) => {

 const {otpType,sendby}=req.body;
 
   if(!otpType || !sendby ){
    return res.json({
      message:"all field are required"
    })
  }

   const otp = Math.floor(100000 + Math.random() * 900000);

  // expiry time (5 minutes)
  const expiredat = new Date(Date.now() + 5 * 60 * 1000);

  const newOtp = new Otp({
    otpType,
    sendby,
    otp,
    expiredat
  });

  await newOtp.save();


  return res.json({
    message: "get all users successfully",
    otp
  });
};

export const getuserdetails = async (req,res) => {
  try {
    const {id}=req.user;
    const user=await User.findById(id)
    if(!user){
      return res.json({
      message:"user not found",
      
    })

    }

    return res.json({
      message:"user get successfully",
      user
    })
  }
  catch(error){
    return res.json({
      message:"server error",
      error:error.message
    })
  }
}