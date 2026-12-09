const router = require('express').Router();
const Customer = require('../models/Customer')
const requireAdmin = require('../middleware/requireAdmin')
const validateObjectId = require('../middleware/validateObjectId');
const requireStaff = require('../middleware/requireStaff');

router.post('/',requireAdmin,requireStaff,async(req,res)=>{

    try {
        const {shopName,contactName,phone,address}=req.body
        const addCustomer = await Customer.create({shopName,contactName,phone,address})
        res.status(201).json(addCustomer)
        console.log(addCustomer)
    } catch (error) {
        res.status(403).json(`error to add Customer`)
        console.log('message: '+ error)
        
    }
})

router.get('/',requireAdmin,requireStaff,async(req,res)=>{

    try{
        const allCustomers= await Customer.find()
        res.status(200).json(allCustomers)
        console.log(allCustomers)
    }
    catch(error){
        res.status(403).json(`error to fetch Customers`)
        console.log('message:'+ error)

    }

})

router.get('/:id',requireAdmin,requireStaff,async(req,res)=>{

    try{
        const oneCustomer= await Customer.findById(req.params.id)
        res.status(200).json(oneCustomer)
        console.log(oneCustomer)
    }
    catch(error){
        res.status(403).json(`error to fetch Customer`)
        console.log('message:'+ error)

    }

})

router.put('/:id',requireAdmin,requireStaff,async(req,res)=>{

    try{
        const updateCustomer= await Customer.findByIdAndUpdate(req.params.id,req.body,{runValidators:true})
        res.status(200).json(updateCustomer)
        console.log(updateCustomer)
    }
    catch(error){
        res.status(403).json(`error to update Customer`)
        console.log('message:'+ error)

    }

})

router.delete('/:id',requireAdmin,async(req,res)=>{

    try{
        const deleteCustomer= await Customer.findByIdAndDelete(req.params.id)
        res.status(200).json(deleteCustomer)
        console.log(deleteCustomer)
    }
    catch(error){
        res.status(403).json(`error to delete Customer`)
        console.log('message:'+ error)

    }

})

module.exports = router;