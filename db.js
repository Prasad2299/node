const  mongoose = require('mongoose')

const db = mongoose.connect('mongodb+srv://prasadramphale354_db_user:prasad354@cluster0.d7yok1s.mongodb.net/practice?retryWrites=true&w=majority&appName=Cluster0')

db.then((res)=>{
  console.log("mongodb connected successfully!")
}).catch((err)=>{
  console.log(err)
})