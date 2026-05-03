import { Router } from "express";
import userAuth from "../../middleware/userAuth";
import prisma from "store";

const courseRouter = Router();

courseRouter.get("/:slug", userAuth, async (req, res) => {
  try {
    const slug = req.params.slug as string;

    const course = await prisma.course.findFirst({
      where: {
        slug,
      },
    });

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.status(200).json({ course });
  } catch (err) {
    res.status(500).json({
      error: err,
    });
  }
});

export default courseRouter;
