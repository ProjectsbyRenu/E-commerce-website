const mongoose = require("mongoose")
const config= require("config")
const db = config.get("MONGOOSE_URL")

mongoose.connect(`${db}/echo-mart`)
.then(()=>{
    console.log("connected")
    
})
.catch(()=>{
    console.log("not connected")
})


module.exports= mongoose.connect ;
