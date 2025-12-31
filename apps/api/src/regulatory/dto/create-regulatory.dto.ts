import { Type } from "class-transformer";
import {
  ArrayNotEmpty,
  IsArray,
  IsDateString,
  IsOptional,
  IsString,
  ValidateNested,
} from "class-validator";

class ObligationDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  frequency: string;

  @IsArray()
  @IsString({ each: true })
  triggers: string[];

  @IsString()
  responsibleRole: string;
}

class RecommendationDto {
  @IsString()
  description: string;

  @IsArray()
  @IsString({ each: true })
  controls: string[];

  @IsArray()
  @IsString({ each: true })
  checklist: string[];
}

class EvidenceDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  templateUrl?: string;
}

export class CreateRegulatoryDto {
  @IsString()
  title: string;

  @IsString()
  jurisdiction: string;

  @IsString()
  domain: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  activityTags: string[];

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  riskTags: string[];

  @ValidateNested({ each: true })
  @Type(() => ObligationDto)
  obligations: ObligationDto[];

  @ValidateNested({ each: true })
  @Type(() => RecommendationDto)
  recommendations: RecommendationDto[];

  @ValidateNested({ each: true })
  @Type(() => EvidenceDto)
  evidence: EvidenceDto[];

  @IsString()
  sourceUrl: string;

  @IsString()
  sourceAuthority: string;

  @IsDateString()
  lastCheckedAt: string;

  @IsString()
  summary: string;

  @IsOptional()
  applicabilityRules?: Record<string, any>;
}

