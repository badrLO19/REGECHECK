import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { CheckDto } from "./dto/check.dto";
import { CreateRegulatoryDto } from "./dto/create-regulatory.dto";
import { PrismaService } from "../prisma/prisma.service";
import { RulesEngine } from "../rules/rules.engine";

@Injectable()
export class RegulatoryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly engine: RulesEngine
  ) {}

  async check(context: CheckDto) {
    const items = await this.prisma.regulatoryItem.findMany({
      include: { obligations: true, recommendations: true, evidence: true },
    });
    const result = this.engine.evaluate(context, items);
    await this.prisma.auditLog.create({
      data: {
        userContext: context as unknown as Prisma.JsonObject,
        resultsSummary: {
          itemCount: result.items.length,
          matchedIds: result.items.map((i) => i.id),
        },
      },
    });
    return result;
  }

  async list(params: { domain?: string; risk?: string; search?: string }) {
    const { domain, risk, search } = params;
    return this.prisma.regulatoryItem.findMany({
      where: {
        AND: [
          domain ? { domain } : {},
          risk ? { riskTags: { has: risk } } : {},
          search
            ? {
                OR: [
                  { title: { contains: search, mode: "insensitive" } },
                  { summary: { contains: search, mode: "insensitive" } },
                ],
              }
            : {},
        ],
      },
      orderBy: { title: "asc" },
      include: { obligations: true, recommendations: true, evidence: true },
    });
  }

  async get(id: string) {
    return this.prisma.regulatoryItem.findUnique({
      where: { id },
      include: { obligations: true, recommendations: true, evidence: true },
    });
  }

  async create(dto: CreateRegulatoryDto) {
    return this.prisma.regulatoryItem.create({
      data: {
        ...dto,
        lastCheckedAt: new Date(dto.lastCheckedAt),
        applicabilityRules: dto.applicabilityRules ?? {},
        obligations: { create: dto.obligations },
        recommendations: { create: dto.recommendations },
        evidence: { create: dto.evidence },
      },
      include: { obligations: true, recommendations: true, evidence: true },
    });
  }

  async update(id: string, dto: CreateRegulatoryDto) {
    await this.prisma.obligation.deleteMany({ where: { regulatoryItemId: id } });
    await this.prisma.recommendation.deleteMany({
      where: { regulatoryItemId: id },
    });
    await this.prisma.evidence.deleteMany({ where: { regulatoryItemId: id } });
    return this.prisma.regulatoryItem.update({
      where: { id },
      data: {
        ...dto,
        lastCheckedAt: new Date(dto.lastCheckedAt),
        applicabilityRules: dto.applicabilityRules ?? {},
        obligations: { create: dto.obligations },
        recommendations: { create: dto.recommendations },
        evidence: { create: dto.evidence },
      },
      include: { obligations: true, recommendations: true, evidence: true },
    });
  }
}
