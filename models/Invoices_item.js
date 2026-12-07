const mongoose=require('mongoose')

const invociesItemSchema = new mongoose.Schema({

    inventory:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Inventory'
    },
    quantity:{
        type:Number,
    },
    unitPrice:{
        type:Number
    }

},{timestamps:true})

const InvoicesItem = mongoose.model('InvoicesItem',invociesItemSchema)

module.exports=InvoicesItem