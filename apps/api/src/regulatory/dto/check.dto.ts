import {
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsOptional,
  IsString,
} from "class-validator";
import {
  ActivityTypes,
  CompanySizes,
  Domains,
  RiskCategories,
  Roles,
} from "@regecheck/shared";

export class CheckDto {
  @IsString()
  country: string;

  @IsOptional()
  @IsString()
  region?: string;

  @IsEnum(Domains)
  domain: (typeof Domains)[number];

  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(ActivityTypes, { each: true })
  activityTypes: (typeof ActivityTypes)[number][];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  siteContext?: string[];

  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(RiskCategories, { each: true })
  riskCategories: (typeof RiskCategories)[number][];

  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Roles, { each: true })
  roles: (typeof Roles)[number][];

  @IsEnum(CompanySizes)
  companySize: (typeof CompanySizes)[number];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  certifications?: string[];
}
