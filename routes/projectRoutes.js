const express=require("express");

const router=express.Router();

const auth=require("../middleware/authMiddleware");

const controller=require("../controllers/projectController");


router.get("/",controller.getProjects);


router.post(
"/",
auth,
controller.addProject
);


router.put(
"/:id",
auth,
controller.updateProject
);


router.delete(
"/:id",
auth,
controller.deleteProject
);


module.exports=router;