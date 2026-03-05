
let validation = (req,res,next)=>{
let {title, description, priority} = req.body;

if(!title || !description || !priority){
    return res.json({message:"Some Data is Incomplete", success: false});
}

if(priority !== "high" && priority !== "low" && priority !== "medium" ){
    return res.json({message:"priority must be low, medium or high", success: false});

}

next();

}


module.exports = validation;