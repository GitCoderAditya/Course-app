const { Router } = require("express");

const userRouter = Router();
const { userModel, courseModel, purchaseModel } = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { userMiddleware } = require("../middlewares/user");

const saltRounds = 10;

const secretKey = "password";

userRouter.post("/signup", async (req, res) => {
  const { email, password, firstName, lastName } = req.body;

  const hash = await bcrypt.hash(password, saltRounds);

  try {
    await userModel.create({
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

userRouter.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.json({
      message: "enter both id and password",
    });
  }

  const user = await userModel.findOne({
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

userRouter.get("/purchases", userMiddleware, async () => {

  const userId = req.userId;

  const purchases = await purchaseModel.find({
      userId
  });


  res.json({
    purchases
  })
});

module.exports = { userRouter };
//  export default  userRouter;
