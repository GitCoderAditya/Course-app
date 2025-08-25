const {Router} = require("express");
const { purchaseModel, courseModel } = require("../db");
const { userMiddleware } = require("../middlewares/user");

const courseRouter = Router();
 

courseRouter.post("/purchase", userMiddleware, async(req, res) => {
  const userId = req.userId;
  const courseId = req.body.courseId;

  await purchaseModel.create({
    userId,
    courseId
  })

  res.json({
    message: "you have successfully bought the course"
  })

  
});

courseRouter.get("/preview", async(req, res) => {
  
  const course = await courseModel.find({
    userId,
  })

  res.json({
    message: " course preview endpoint"
  })
});

module.exports = {courseRouter};
