let mongoose = require("mongoose");

let TaskSchema = new mongoose.Schema({
    title:{type:String},
    description:{type:String},
    priority:{type:String},
    isCompleted:{type:Boolean, default:false},
    completionDate:{type:Date},
    dueDate:{type:Date}
});

let Task = mongoose.model('Task',TaskSchema);


module.exports = Task;