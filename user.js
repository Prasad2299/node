const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name:{
    type:String,
  },
  email:{
    type:String,
  },
  companies:[
    {
      type:mongoose.ObjectId,
      ref:'company'
    }
  ]
})

const User = mongoose.model('user',userSchema)

module.exports = User