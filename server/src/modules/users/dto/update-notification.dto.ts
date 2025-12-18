import { IsBoolean, IsOptional } from "class-validator";

export class UpdateNotificationDto {
  @IsOptional()
  @IsBoolean()
  push?: boolean;

  @IsOptional()
  @IsBoolean()
  email?: boolean;

  @IsOptional()
  @IsBoolean()
  telegram?: boolean;

  @IsOptional()
  @IsBoolean()
  whatsapp?: boolean;
}
