import { Injectable } from "@nestjs/common";
import { RegulatoryItem, UserContext } from "@regecheck/shared";

@Injectable()
export class RulesEngine {
  evaluate(context: UserContext, items: any[]) {
    const matches = [];
    const reasoning = [];

    for (const item of items) {
      const matchedCriteria: string[] = [];
      if (item.jurisdiction && context.country !== item.jurisdiction) {
        continue;
      }
      if (item.domain && context.domain !== item.domain) {
        continue;
      }
      const activityHit =
        item.activityTags?.some((tag: string) =>
          context.activityTypes.includes(tag)
        ) || false;
      if (activityHit) {
        matchedCriteria.push("activity");
      }
      const riskHit =
        item.riskTags?.some((tag: string) =>
          context.riskCategories.includes(tag)
        ) || false;
      if (riskHit) {
        matchedCriteria.push("risk");
      }

      const roleHit =
        item.obligations?.some((o: any) =>
          context.roles?.includes(o.responsibleRole)
        ) || false;
      if (roleHit) {
        matchedCriteria.push("role");
      }

      if (!activityHit && !riskHit) {
        continue;
      }

      matches.push(item);
      reasoning.push({
        itemId: item.id,
        rationale: `Matched on ${matchedCriteria.join(", ")}`,
        matchedCriteria,
      });
    }

    return { items: matches, reasoning };
  }
}

