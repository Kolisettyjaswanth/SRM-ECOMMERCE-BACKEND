const express=require('express')
const {fetchallproducts,fetchsingleproduct,createproduct,bulkproducts,updateproduct,deleteproduct}=require('../controllers/productcontroller')
let router=express.Router();
//http://localhost:3000/products
router.get('/',fetchallproducts)
router.get('/:id',fetchsingleproduct)
router.post('/',createproduct)
router.post('/bulkproducts',bulkproducts)
router.put('/:id',updateproduct)
router.delete('/:id',deleteproduct)
module.exports=router