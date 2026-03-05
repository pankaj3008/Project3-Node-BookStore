let dotenv = require("dotenv");
dotenv.config();

let express = require("express");
const ConnectDB = require("./config/mongoDBconfig");
const taskRouter = require("./routes/task.routes");
let App = express();
let Port = 5000;

App.use(express.json());

App.use("/task", taskRouter)

App.listen(Port , ()=>{
    ConnectDB();
    console.log("Server is Runnig on Port 5000");
})