import {
  Controller,
  Get,
  Patch,
  Body,
  Req,
  UseGuards,
  Post
} from "@nestjs/common";

import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { UsersService } from "./users.service";
import { UpdateNotificationDto } from "./dto/update-notification.dto";

@UseGuards(JwtAuthGuard)
@Controller("users")
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get("me")
  async getProfile(@Req() req) {
    return this.usersService.findById(req.user.userId);
  }

  @Post("push-token")
  async savePushToken(
    @Req() req,
    @Body("token") token: string,
  ) {
    return this.usersService.savePushToken(
      req.user.userId,
      token,
    );
  }

  @Patch("notification-preferences")
  async updateNotificationPreferences(
    @Req() req,
    @Body() dto: UpdateNotificationDto,
  ) {
    return this.usersService.updateNotificationPreferences(
      req.user.userId,
      dto,
    );
  }



}
