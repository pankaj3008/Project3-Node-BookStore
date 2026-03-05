let express = require('express');
const validation = require('../middleware/task.middleware');
const Task = require('../model/task.model');

let taskRouter = express.Router();

taskRouter.post("/add", validation, async (req,res)=>{
    try {
        let newTask = new Task({...req.body});
        await newTask.save();
        res.json({message:"Task Added successfully", success:true});
        
        
    } catch (e) {
        res.json({message:e.message , success:false});
        
    }
});


taskRouter.get("/show", async (req,res)=>{
    try {
        let data = await Task.find({});
        res.json({message:"Data fetch successfully",success:true ,data});
        
    } catch (e) {
        res.json({message:e.message,success:false});
        
    }
});


taskRouter.delete("/delete/:id", async(req,res)=>{
    try {
        let task1 = await Task.findById(req.params.id);
        
        if(!task1){
            return res.json({message:"Task not found"});
        }

        await task1.deleteOne();

        res.json({message:"Task Deleted successfully", success:true});
    } catch (e) {
        res.json({message:e.message, success:false});
        
    }
})




module.exports = taskRouter;