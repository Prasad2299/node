const mongoose = require('mongoose')

const companySchema = new mongoose.Schema({
  name:{
    type:String
  },
  city:{
    type:String
  }
})

const Company = mongoose.model('company',companySchema)

module.exports = Company