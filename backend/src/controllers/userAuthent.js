const redisClient = require("../config/redis");
const User =  require("../models/user")
const validate = require('../utils/validator');
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const Submission = require("../models/submission")


const register = async (req,res)=>{
    
    try {
      // validate the data;

      validate(req.body);
      const { firstName, emailId, password } = req.body;

      req.body.password = await bcrypt.hash(password, 10);
      req.body.role = "user";
      

      const user = await User.create(req.body);
      const token = jwt.sign(
        { _id: user._id, emailId: emailId, role: "user" },
        process.env.JWT_KEY,
        { expiresIn: 60 * 60 },
      );
      const reply = {
        firstName: user.firstName,
        emailId: user.emailId,
        _id: user._id,
        role: user.role,
      };

      res.cookie("token", token, { maxAge: 60 * 60 * 1000 });
      res.status(201).json({
        user: reply,
        message: "Loggin Successfully",
      });
    } catch (err) {
      // DUPLICATE EMAIL ERROR

      if (err.code === 11000) {
        return res.status(400).json({
          message: "User already exists",
        });
      }

      return res.status(400).json({
        message: err.message || "Signup failed",
      });
    }
}


const login = async (req, res) => {
  try {
    const { emailId, password } = req.body;

    if (!emailId || !password) {
      return res.status(400).json({
        message: "Email and Password are required",
      });
    }

    const user = await User.findOne({ emailId });

    // USER DOES NOT EXIST

    if (!user) {
      return res.status(404).json({
        message: "User does not exist",
      });
    }

    // PASSWORD CHECK

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({
        message: "Incorrect password",
      });
    }

    // RESPONSE OBJECT

    const reply = {
      firstName: user.firstName,
      emailId: user.emailId,
      _id: user._id,
      role: user.role,
    };

    // JWT TOKEN

    const token = jwt.sign(
      {
        _id: user._id,
        emailId: emailId,
        role: user.role,
      },
      process.env.JWT_KEY,
      {
        expiresIn: 60 * 60,
      },
    );

    res.cookie("token", token, {
      maxAge: 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(200).json({
      user: reply,
      message: "Login Successfully",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


// logOut feature

const logout = async(req,res)=>{

    try{
        const {token} = req.cookies;
        const payload = jwt.decode(token);


        await redisClient.set(`token:${token}`,'Blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);
    

    res.cookie("token",null,{expires: new Date(Date.now())});
    res.send("Logged Out Succesfully");

    }
    catch(err){
       res.status(503).send("Error: "+err);
    }
}


const adminRegister = async(req,res)=>{
    try{
        // validate the data;
    //   if(req.result.role!='admin')
    //     throw new Error("Invalid Credentials");  
      validate(req.body); 
      const {firstName, emailId, password}  = req.body;

      req.body.password = await bcrypt.hash(password, 10);
    
    
     const user =  await User.create(req.body);
     const token =  jwt.sign({_id:user._id , emailId:emailId, role:user.role},process.env.JWT_KEY,{expiresIn: 60*60});
     res.cookie('token',token,{maxAge: 60*60*1000});
     res.status(201).send("User Registered Successfully");
    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}

const deleteProfile = async(req,res)=>{
  
    try{
       const userId = req.result._id;
      
    await User.findByIdAndDelete(userId);

   
    res.status(200).send("Deleted Successfully");

    }
    catch(err){
      
        res.status(500).send("Internal Server Error");
    }
}


module.exports = {register, login,logout,adminRegister,deleteProfile};