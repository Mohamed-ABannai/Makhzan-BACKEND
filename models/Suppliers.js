const mongoose=require('mongoose')

const suppliersSchema = new mongoose.Schema({

   name:{
    type:String,
    trim:true,
    rqeuired:true
   },
   phone:{
    type:String
   },
   email:{
    type:String,
    trim:true,
    required:true,
    unique:true
   },
   address:{
    type:String,
    required:true,
    trim:true
   }

},{timestamps:true})

const Suppliers = mongoose.model('Suppliers',suppliersSchema)

module.exports=Suppliers