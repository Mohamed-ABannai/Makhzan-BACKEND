const mongoose=require('mongoose')

const invoicesSchema = new mongoose.Schema({

    customer:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Customer'
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'
    },
    totalAmount:{
        type:Number
    },
    items:{
        type:[String]
    }

},{timestamps:true})

const Invoices = mongoose.model('Invoices',invoicesSchema)

module.exports=Invoices