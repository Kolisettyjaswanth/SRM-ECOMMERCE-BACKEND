let users=require('../models/usermodel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const mail=require('../utils/gmail')
let secretkey=process.env.JWTSECRET

exports.register=async (req,res)=>{
  try {
   let {username,password,email}=req.body
   //1stcheck
   if(!username ||  !password || !email ) return res.json({"msg":"missing fields"})
    //2ndcheck
   let checkuser=await users.findOne({username})
   if(checkuser) return res.json({"msg":"user already exists"})
   let hashedpassword=await bcrypt.hash(password,10)
   await users.create({username,password:hashedpassword,email})
    let payload={emailadress:email,username:username}
  //generarte a token
  let token=await jwt.sign(payload,secretkey,{expiresIn:'1hr'})
res.json({"msg":"registartion succesfull",token})
    mail(email,username);
  } catch (error) {
    res.json({msg:error.message})
  }
}


exports.login=async (req,res)=>{
 const {email,password}=req.body
 if(!email || !password)  return res.json({"msg":"missing fields"})
   let checkuser= await users.findOne({email})
if(!checkuser) return res.json({msg:"email not found"})
 let checkpassword= await bcrypt.compare(password,checkuser.password)
if(!checkpassword) return res.json({msg:"password is incorrect"})
  let token= req.headers.authorization.split(' ')[1]
let istoken=await jwt.verify(token,secretkey)
if(!istoken) return res.json({msg:"token invalid"})
   res.json({msg:"login succesfull"})
}