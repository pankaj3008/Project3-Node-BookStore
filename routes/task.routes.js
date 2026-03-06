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


taskRouter.put("/update/:id", validation, async (req, res) => {
    try {

        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.json({ message: "Task not found", success: false });
        }

        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.priority = req.body.priority || task.priority;
        task.isCompleted = req.body.isCompleted ?? task.isCompleted;
        task.completionDate = req.body.completionDate || task.completionDate;
        task.dueDate = req.body.dueDate || task.dueDate;

        await task.save();

        res.json({
            message: "Task updated successfully",
            success: true,
            data: task
        });

    } catch (e) {
        res.json({ message: e.message, success: false });
    }
});




module.exports = taskRouter;