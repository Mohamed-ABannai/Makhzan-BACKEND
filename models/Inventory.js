const mongoose=require('mongoose')

const inventorySchema = new mongoose.Schema({

    name:{
        type:String,
        trim:true
    },
    sku:{
        type:String,
        requried:true
    },
    costPrice:{
        type:Number
    },
    sellPrice:{
        type:Number
    },
    quantity:{
        type:Number
    },
    supplier:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Suppliers'
    },
    category:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Categories'
    },
    minStock:{
        type:Number,
        min:0
    },
    image:{
        data: Buffer,
        contentType: string
    }
},{timestamps:true})

const Inventory = mongoose.model('Inventory',inventorySchema)

module.exports=Inventory