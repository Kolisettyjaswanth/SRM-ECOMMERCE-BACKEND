const express=require('express')
let router=express.Router();
const {login,register}=require('../controllers/authcontroller')
//http://localhost:3000/
router.post('/register',register)
router.post('/login',login)
module.exports=router