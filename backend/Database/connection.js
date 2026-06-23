const mongoose = require("mongoose")
const db =
  "mongodb+srv://thakurkunal99260_db_user:kunal123@cluster0.zydinsd.mongodb.net/?appName=Cluster0";
mongoose.connect(db,{}).then(()=>
  console.log("Mongodb connected")
).catch((error)=>{
  console.log(error.message)
})