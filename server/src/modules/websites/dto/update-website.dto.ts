import { IsOptional, IsBoolean, IsInt, Min } from "class-validator";

export class UpdateWebsiteDto {
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsInt()
  @Min(60)
  interval?: number;
}
