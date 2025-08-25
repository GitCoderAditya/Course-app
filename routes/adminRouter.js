const { Router } = require("express");
const adminRouter = Router();

const { adminModel, courseModel } = require("../db");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { adminMiddleware } = require("../middlewares/admin");

const saltRounds = 10;

const secretKey = "admin";

adminRouter.post("/signup", async () => {
  const { email, password, firstName, lastName } = req.body;

  const hash = await bcrypt.hash(password, saltRounds);

  try {
    await adminModel.create({
      email,
      password: hash,
      firstName,
      lastName,
    });
    res.json({
      message: "SignUp Succeded",
    });
  } catch (error) {
    res.json({
      message: error,
    });
  }
});
adminRouter.post("/signin", async () => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.json({
      message: "enter both id and password",
    });
  }

  const user = await adminModel.findOne({
    email,
  });

  if (!user) {
    return res.status(403).json({
      message: "invalid credentials",
    });
  }

  const isMatch = bcrypt.compare(password, user.password);

  if (isMatch) {
    const token = jwt.sign(
      {
        id: user._id,
      },
      secretKey
    );

    res.json({
      token: token,
    });
  } else {
    res.status(403).json({
      message: "invalid credentials",
    });
  }
});

adminRouter.post("/createCourse", adminMiddleware, async () => {
  const adminId = req.userId;

  const { title, description, imageUrl, price } = req.body;

  const course = await courseModel.create({
    title,
    description,
    imageUrl,
    price,
    creatorId: adminId,
  });

  res.json({
    meassage: "course created",
    courseId: course._id,
  });
});
adminRouter.put("/Course", adminMiddleware, async () => {
  const adminId = req.userId;

  const { title, description, imageUrl, price, courseId } = req.body;

  const course = await courseModel.updateOne(
    {
      _id: courseId,
      creatorId: adminId,
    },
    {
      title,
      description,
      imageUrl,
      price,
    }
  );

  res.json({
    meassage: "course updated",
    courseId: course._id,
  });
});
adminRouter.get("/Course/bulk", adminMiddleware, async () => {
  const adminId = req.userId;

  const course = await courseModel.find({
    creatorId: adminId,
  });

  res.json({
    meassage: "course displayed",
    courseId: course._id,
  });
});

module.exports = { adminRouter };
