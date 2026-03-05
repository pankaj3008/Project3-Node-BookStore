let mongoose = require("mongoose");



async function ConnectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected");
    }catch(e){
        console.log(e.message);

    }
}


module.exports = ConnectDB;  