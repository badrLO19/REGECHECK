import { RulesEngine } from "../src/rules/rules.engine";
import { UserContext } from "@regecheck/shared";

describe("RulesEngine", () => {
  const engine = new RulesEngine();

  const item = {
    id: "ri-test",
    jurisdiction: "France",
    domain: "construction",
    activityTags: ["welding"],
    riskTags: ["fire"],
    obligations: [
      { responsibleRole: "Site Manager" },
    ],
  } as any;

  it("matches by activity and risk", () => {
    const context: UserContext = {
      country: "France",
      domain: "construction",
      activityTypes: ["welding"],
      siteContext: [],
      riskCategories: ["fire"],
      roles: ["Site Manager"],
      companySize: "SME",
      certifications: [],
    };

    const result = engine.evaluate(context, [item]);
    expect(result.items).toHaveLength(1);
    expect(result.reasoning[0].matchedCriteria).toContain("activity");
  });

  it("rejects when country mismatch", () => {
    const context: UserContext = {
      country: "Germany",
      domain: "construction",
      activityTypes: ["welding"],
      siteContext: [],
      riskCategories: ["fire"],
      roles: ["Site Manager"],
      companySize: "SME",
      certifications: [],
    };
    const result = engine.evaluate(context, [item]);
    expect(result.items).toHaveLength(0);
  });
});

