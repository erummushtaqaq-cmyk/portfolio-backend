const Project=require("../models/Project");


exports.addProject=async(req,res)=>{


const project =
await Project.create({

...req.body,

createdBy:req.user.id

});


res.json(project);

};



exports.getProjects=async(req,res)=>{


const projects =
await Project.find();


res.json(projects);

};



exports.updateProject=async(req,res)=>{


const project =
await Project.findByIdAndUpdate(

req.params.id,

req.body,

{new:true}

);


res.json(project);

};



exports.deleteProject=async(req,res)=>{


await Project.findByIdAndDelete(
req.params.id
);


res.json({
message:"Deleted"
});


};