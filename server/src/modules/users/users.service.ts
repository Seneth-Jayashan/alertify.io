import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User } from "../../schemas/user.schema";

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async findById(userId: string) {
    const user = await this.userModel.findById(userId).lean();
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async updateNotificationPreferences(
    userId: string,
    prefs: Partial<{
      push: boolean;
      email: boolean;
      telegram: boolean;
      whatsapp: boolean;
    }>,
  ) {
    return this.userModel.findByIdAndUpdate(
      userId,
      {
        $set: {
          notificationMethods: prefs,
        },
      },
      { new: true },
    );
  }
  async savePushToken(userId: string, token: string) {
    return this.userModel.findByIdAndUpdate(
      userId,
      { $addToSet: { pushTokens: token } },
    );
  }

}
