import { Router } from "Express";
import prisma from "store";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userRouter = Router();

userRouter.post("/signIn", async (req, res) => {
  try {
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
      token: token,
      message: "Signed In Successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err,
    });
  }
});

export default userRouter;
