import { Router } from "express";
import validate from "../../middlewares/validate.middleware";
import { user } from "./user.index";
import { changeRoleBodySchema, changeUserStatusBodySchema, getAllUserSchema, getUserEmailSchema, getUserIdSchema } from "./user.schema";

const router = Router();

router.get(
  "/users/:id",
  validate({
    params: getUserIdSchema,
  }),
  user.getUserById,
);

router.get(
  "/users/email/:email",
  validate({
    params:getUserEmailSchema
  }),
  user.getUserByEmail
)

router.get(
  "/users",
  validate({
    query: getAllUserSchema,
  }),
  user.getAllUsers
);

router.patch(
  "/users/:id/role",
  validate({
    params:getUserIdSchema,
    body:changeRoleBodySchema
  }),
  user.changeRole
)

router.patch(
  "/users/:id/status",
  validate({
    params:getUserIdSchema,
    body:changeUserStatusBodySchema
  }),
  user.changeStatus
)