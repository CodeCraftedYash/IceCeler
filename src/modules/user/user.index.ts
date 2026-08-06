import db from "../../lib/Prisma";
import { UserRepository } from "../../repositories/user.repository";
import { userController } from "./user.controller";
import { UserService } from "./user.service";

/**
 * flow
 * we first import the client object created in the lib
 * then we create a repository object passing this client object
 * then we pass the repository object to the service object
 * then we pass the service object to the controller object 
 */

const userRepository = new UserRepository(db);
const userService = new UserService(userRepository);

export const user =
  new userController(userService);