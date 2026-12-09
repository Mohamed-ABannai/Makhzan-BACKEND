const router = require('express').Router();
const Suppliers = require('../models/Suppliers')
const requireAdmin = require('../middleware/requireAdmin')
const validateObjectId = require('../middleware/validateObjectId');
const requireStaff = require('../middleware/requireStaff');

router.post('/',requireAdmin,async (req, res) => {

    try {

        const {name,email,address,phone}= req.body

        const addSupplier = await Suppliers.create({name,email,address,phone})
        res.status(201).json(addSupplier)
        console.log(addSupplier)

    } catch (error) {
        res.status(403).json(`error to create supplier`)
        console.log('message:' + error)

    }

})

router.get('/',requireAdmin,requireStaff,async(req,res)=>{

    try {

        const allSuppliers = await Suppliers.find()
        res.status(200).json(allSuppliers)
        console.log(allSuppliers)
    } catch (error) {
        res.status(403).json(`error to fetch suppliers`)
        console.log('message:' + error)
        
    }
})

router.get('/:id',requireAdmin,requireStaff,async(req,res)=>{

    try {

        const oneSupplier = await Suppliers.findById(req.params.id)
        res.status(200).json(oneSupplier)
        console.log(oneSupplier)
    } catch (error) {
        res.status(403).json(`error to fetch supplier`)
        console.log('message:' + error)
        
    }
})

router.put('/:id',requireAdmin,async(req,res)=>{

    try {

        const updateSupplier = await Suppliers.findByIdAndUpdate(req.params.id,req.body,{runValidators:true})
        res.status(200).json(updateSupplier)
        console.log(updateSupplier)
    } catch (error) {
        res.status(403).json(`error to update supplier`)
        console.log('message:' + error)
        
    }
})

router.delete('/:id',requireAdmin,async(req,res)=>{

    try {

        const deleteSupplier = await Suppliers.findByIdAndDelete(req.params.id)
        res.status(200).json(deleteSupplier)
        console.log(deleteSupplier)
    } catch (error) {
        res.status(403).json(`error to delete supplier`)
        console.log('message:' + error)
        
    }
})


module.exports = router;