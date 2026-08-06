import { Status, UserRole } from "../../generated/prisma/enums";
import { UserRepository } from "../../repositories/user.repository";
import { ApiError } from "../../utils/apiError";

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getUserById(id: string) {
    if (!id) {
      throw new ApiError(400, "user ID is required");
    }
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new ApiError(400, "user does not exist");
    }
    return {
      user: {
        id: user.id,
        userName: user.userName,
        email: user.email,
        mobNo: user.mobNo,
        role: user.userRole,
        status: user.status,
      },
    };
  }
  async getUserByEmail(email: string) {
    if (!email) {
      throw new ApiError(400, "email required");
    }
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new ApiError(400, "user does not exist");
    }
    return {
      user: {
        id: user.id,
        userName: user.userName,
        email: user.email,
        mobNo: user.mobNo,
        role: user.userRole,
        status: user.status,
      },
    };
  }

  async getAllUsers(skip?:number,limit?: number) {
    const users = await this.userRepository.findMany(skip,limit);

    return {
      users: users.map((user) => ({
        id: user.id,
        userName: user.userName,
        email: user.email,
        mobNo: user.mobNo,
        role: user.userRole,
        status: user.status,
      })),
    };
  }

  async changeRole(userId: string, role: UserRole) {
    if (!userId || !role) {
      throw new ApiError(404, "user or role not found");
    }
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new ApiError(404, "User not found");
    }
    const updatedUser = await this.userRepository.update(userId, {
      userRole: role,
    });
    return {
      user: {
        id: updatedUser.id,
        userName: updatedUser.userName,
        email: updatedUser.email,
        mobNo: updatedUser.mobNo,
        role: updatedUser.userRole,
        status: updatedUser.status,
      },
    };
  }

  async changeStatus(userId: string, status: Status) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }
    const updatedUser = await this.userRepository.update(userId, { status });

    return {
      user: {
        id: updatedUser.id,
        userName: updatedUser.userName,
        email: updatedUser.email,
        mobNo: updatedUser.mobNo,
        role: updatedUser.userRole,
        status: updatedUser.status,
      },
    };
  }
}
