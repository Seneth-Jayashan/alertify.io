import {
  IsBoolean,
  IsOptional,
  IsArray,
  IsString,
  IsNumber,
} from "class-validator";

export class UpdateWebsiteRulesDto {
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  includeKeywords?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  excludeKeywords?: string[];

  @IsOptional()
  @IsNumber()
  maxPerDay?: number;

  @IsOptional()
  mutedUntil?: Date | null;
}
