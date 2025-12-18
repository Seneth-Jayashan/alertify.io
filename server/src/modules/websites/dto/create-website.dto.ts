import { IsUrl, IsOptional, IsBoolean, IsInt, Min } from "class-validator";

export class CreateWebsiteDto {
  @IsUrl()
  url: string;

  @IsOptional()
  @IsInt()
  @Min(60)
  interval?: number; // seconds (min 1 min)
}
