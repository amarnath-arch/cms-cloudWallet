import { Router } from "Express";
import prisma from "store";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userRouter = Router();

userRouter.post("/sign-in", async (req, res) => {
  try {
    // TODO: add zod type infernecing

    // check if the user already exists
    const { email, password } = req.body;

    const foundUser = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (!foundUser) {
      res.status(411).json({
        error: "User does not exists",
      });
    }

    // check if it matcehs the password
    const passwordMatch = await bcrypt.compare(password, foundUser?.password!);

    if (!passwordMatch) {
      return res.status(411).json({
        error: "password mismatch error",
      });
    }

    const token = jwt.sign(
      {
        userId: foundUser?.id,
      },
      process.env.JWT_SECRET ?? "sec3et",
    );

    return res.status(200).json({
      id: foundUser?.id,
      mobile: foundUser?.mobile,
      username: foundUser?.username,
      token: token,
      message: "Signed In Successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err,
    });
  }
});

userRouter.post("/sign-up", async (req, res) => {
  try {
    // check if the user already exists
    const { email, password, mobile, username } = req.body;

    // TODO: add zod type infernecing

    const userExists = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (userExists) {
      res.status(403).json({
        error: "User already exists",
      });
    }

    // hash the password
    const hashedPassword = await bcrypt.hash(password, 6);

    // create the user
    const newUser = await prisma.user.create({
      data: {
        mobile: mobile,
        username: username,
        email: email,
        password: hashedPassword,
      },
    });

    const token = jwt.sign(
      {
        userId: newUser?.id,
      },
      process.env.JWT_SECRET ?? "sec3et",
    );

    return res.status(200).json({
      id: newUser?.id,
      token: token,
      username: newUser.username,
      message: "Signed Up Successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err,
    });
  }
});

export default userRouter;
