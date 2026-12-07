const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase:true
    },
      email:{
      type:String,
      required:true,
      trim:true,
      lowercase:true,
      unique:true
    },
    firstName:{
      type:String,
      lowercase:true,
      trim:true
    },
    lastName:{
      type:String,
      lowercase:true,
      trim:true
    },
    role:{
      type:String,
      enum:['admin','staff'],
      required:true,
    },
    hashedPassword: {
      type: String,
      required: true
    },
    avatar:{
      data:Buffer,
      contentType: String
    }
  
  },
  { timestamps: true },
);

userSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    delete returnedObject.hashedPassword;
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
