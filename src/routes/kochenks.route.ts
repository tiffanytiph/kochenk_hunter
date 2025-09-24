import { KochenkController } from "@/controller/kochenk.controller";
import { validateRequest } from "@/middlewares/validate.middleware";
import { createKochenkRequestSchema, getKochenkByIdRequestSchema } from "@/validation/kochenk.validation";
import { Router } from "express";

const kochenksRouter: Router = Router();

// GET endpoints
kochenksRouter.get("/", KochenkController.getKochenks);
kochenksRouter.get(
   "/:kochenkId",
   validateRequest(getKochenkByIdRequestSchema),
   KochenkController.getKochenkById,
);

// POST endpoints
kochenksRouter.post(
   "/",
   validateRequest(createKochenkRequestSchema),
   KochenkController.createKochenk,
);

export { kochenksRouter };
