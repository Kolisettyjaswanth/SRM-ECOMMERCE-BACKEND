let products=require('../models/productmodel')
exports.fetchallproducts=async (req,res)=>{
try {
  let maxlimit=req.query.limit
let allproducts=await  products.find().limit(maxlimit)
res.status(200).json(allproducts)
} catch (error) {
    res.json({msg:error.message})
}
}

exports.fetchsingleproduct=async (req,res)=>{
try {
 let productid=req.params.id
let singleproduct=await products.findById(productid)
res.status(200).json(singleproduct)
} catch (error) {
    res.json({msg:error.message})
}
}

exports.createproduct=async (req,res)=>{
try {
await products.create(req.body)
res.status(201).json({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
}

exports.bulkproducts=async (req,res)=>{
try {
await products.insertMany(req.body)
res.status(201).json({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
}

exports.updateproduct=async (req,res)=>{
try {
 await  products.findByIdAndUpdate(req.params.id,req.body)
 res.status(201).json({msg:"product updated"})
} catch (error) {
    res.json({msg:error.message})
}
}

exports.deleteproduct=async (req,res)=>{
try {
 await  products.findByIdAndDelete(req.params.id)
 res.status(201).json()({msg:"product deleted"})
} catch (error) {
    res.json({msg:error.message})
}
}