import { Request, Response } from "express";
import { UserService } from "./user.service";
import { ApiResponse } from "../../utils/ApiResponse";
import { GetUserEmailParams, GetUserIdParams, GetAllUserParams, UserRoleBodyType, UserStatusBodyType } from "./user.schema";

export class userController {
  constructor(private readonly userService: UserService) {}

  getUserById = async (req: Request<GetUserIdParams>, res: Response) => {
    const result = await this.userService.getUserById(req.params.id);
    res
      .status(200)
      .json(new ApiResponse("Data Fetched Successfully", result, true));
  };

  getUserByEmail = async (req: Request<GetUserEmailParams>, res: Response) => {
    const result = await this.userService.getUserByEmail(req.params.email);
    res
      .status(200)
      .json(new ApiResponse("Data Fetched Successfully", result, true));
  };

  getAllUsers = async (
    req: Request<{}, {}, {}, GetAllUserParams>,
    res: Response,
  ) => {
    const { skip, limit } = req.query;

    const result = await this.userService.getAllUsers(skip, limit);

    res.status(200).json(new ApiResponse("Data Fetched Successfully", result, true));
  };

  changeRole = async (req: Request<GetUserIdParams,{},UserRoleBodyType>, res: Response) => {
    const id = req.params.id;
    const role = req.body.role;
    const result = await this.userService.changeRole(id, role);
    res
      .status(200)
      .json(new ApiResponse("Role changed successfully", result, true));
  };

  changeStatus = async (req: Request<GetUserIdParams,{},UserStatusBodyType>, res: Response) => {
    const id = req.params.id;
    const Status = req.body.status;
    const result = await this.userService.changeStatus(id, Status);
    res
      .status(200)
      .json(new ApiResponse("Status changed successfully", result, true));
  };
}
