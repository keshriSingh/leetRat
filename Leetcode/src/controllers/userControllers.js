const validate = require('../utils/validate');
const User = require('../models/userModel')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const redisClient = require('../.config/redis');
const submit = require('../models/submitModel');

const register = async (req,res)=>{
    try {
        validate(req.body);
        req.body.password = await bcrypt.hash(req.body.password,10);
        req.body.role='user';

        const user = await User.create(req.body);
        const token = jwt.sign({_id:user._id,emailId:user.emailId,role:user.role},process.env.SECRET_KEY,{expiresIn:3600000});
        res.cookie('token',token,{maxAge:60*60*1000});
        const reply = {
            firstName:user.firstName,
            photo:user.photoUrl,
            emailId:user.emailId,
            _id:user._id,
            role:user.role

        }
        res.status(201).json({
            message:"user created successfully",
            user:reply
        })
        
    } catch (error) {
        res.status(400).send("Error :"+error)
    }
}

const login = async(req,res)=>{
    try {
        const {emailId,password} = req.body;
        if(!emailId){
            throw new Error("Invalid Credentials");
        }
        if(!password){
            throw new Error("Invalid Credentials");
        }

        const user = await User.findOne({emailId});
        const verify = await bcrypt.compare(password,user.password);

         if(!verify){
            throw new Error("Invalid Credentials");
        }
        const token = jwt.sign({_id:user._id,emailId:emailId,role:user.role},process.env.SECRET_KEY,{expiresIn:3600000});
        res.cookie('token',token,{maxAge:60*60*1000});
        
         const reply = {
            firstName:user.firstName,
            photo:user.photoUrl,
            emailId:user.emailId,
            _id:user._id,
            role:user.role

        }
        res.status(201).json({
            message:"user login successfully",
            user:reply
        })

    } catch (error) {
        res.status(401).send(''+error)
    }
}

const logout = async(req,res)=>{
    try {

        const {token} = req.cookies;
        const payload = jwt.decode(token);
        await redisClient.set(`token:${token}`,'blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);
        res.cookie('token',null,{expires:new Date(Date.now())});
        res.status(200).send("Logout Succesfully");
        
    } catch (error) {
     res.status(401).send("Err:"+error);
    }
}

const adminRegister = async (req,res)=>{
     try {
        if(req.result.role!='admin'){
            throw new Error("Invalid Token");
        }
        validate(req.body);
        req.body.password = await bcrypt.hash(req.body.password,10);

        const user = await User.create(req.body);
        const token = jwt.sign({_id:user._id,emailId:user.emailId,role:user.role},process.env.SECRET_KEY,{expiresIn:3600});
        res.cookie('token',token,{maxAge:60*60*1000});
        res.status(201).send("User Registered Succesfully");

        
    } catch (error) {
        res.status(400).send("Error :"+error)
    }
}


const getProfile = async (req,res)=>{
   try {
     res.status(200).send(req.result);
    
   } catch (error) {
    res.status(404).send("Err :"+error)
   }
}

const deleteUser = async(req,res)=>{
    try {
        const userId = req.result._id;
        await User.findByIdAndDelete(userId);
        
        res.status(200).send("User deleted sucessfully");
        
    } catch (error) {
        res.status(500).send("Error: "+error);
    }
}

const submitedResult = async(req,res)=>{
    try {
        const userId = req.result._id;
        const problemId = req.params.id;
        
        const ans = await submit.find({userId,problemId});
        if(ans.length==0){
            return res.status(200).send(ans);
        }
        res.status(200).send(ans);

    } catch (error) {
        res.status(500).send("Error: "+error);
    }
}

const checkAuth = async(req,res)=>{
    try {
        const reply = {
            firstName:req.result.firstName,
            photo:req.result.photoUrl,
            emailId:req.result.emailId,
            _id:req.result._id,
            role:req.result.role
        }
        
        res.status(200).json({
            message:'valid user',
            user:reply,
        })


    } catch (error) {
        res.status(500).send("Error: "+error);    
    }
}

const getAllUser = async(req,res)=>{
    try {
        if(req.result.role!=='admin'){
             throw new Error("Invalid Token");
        }
       const response =  await User.find({});
       res.status(200).send(response)
    } catch (error) {
        res.status(500).send("Error: "+error);    
    }
}

const getAllSubmission = async(req,res)=>{
    try {
         if(req.result.role!=='admin'){
             throw new Error("Invalid Token");
        }
        const response = await submit.find({userId:req.result._id}).populate({
            path:"problemId",
            select:"title difficulty"
        });
        res.status(200).send(response);
    } catch (error) {
        res.status(500).send('Error:'+error)
    }
}

const editProfile = async(req,res)=>{
    try {
        //validate
        const isEdit = ['firstName','lastName','age','emailId'];
        const isAllowed = Object.keys(req.body).every((key)=>isEdit.includes(key));
        if(!isAllowed){
            throw new Error("Edits Fields Invalid");
        }
        if(req.body.firstName.length<=3||req.body.firstName.length>20){
            throw new Error("firstName is invalid");
        }

        if(req.body.lastName){
            if(req.body.lastName.length<=2||req.body.lastName.length>20){
            throw new Error("lastName is invalid");
        }
        }

         if(req.body.age<6||req.body.age>80){
            throw new Error("age should be greater than 16 and also smaller than 70");
        }

        //save in data base

        const user = req.result;
        Object.keys(req.body).every((key)=>user[key]=req.body[key]);
        await user.save();

        res.status(200).send(user)

    } catch (error) {
     res.status(500).send(''+error)   
    }
}


module.exports = {register,login,logout,getProfile,adminRegister,deleteUser,submitedResult,checkAuth,getAllUser,getAllSubmission,editProfile};