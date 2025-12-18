import { IsArray, IsString } from "class-validator";

export class ScrapeItemDto {
  @IsString()
  title: string;

  @IsString()
  url: string;
}

export class ScrapeResultDto {
  @IsString()
  websiteId: string;

  @IsString()
  userId: string;

  @IsArray()
  items: ScrapeItemDto[];
}
