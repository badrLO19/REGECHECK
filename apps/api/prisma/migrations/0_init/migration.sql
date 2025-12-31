-- Initial schema for REGECHECK
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE "RegulatoryItem" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "title" TEXT NOT NULL,
    "jurisdiction" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "activityTags" TEXT[] NOT NULL,
    "riskTags" TEXT[] NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "sourceAuthority" TEXT NOT NULL,
    "lastCheckedAt" TIMESTAMP NOT NULL,
    "summary" TEXT NOT NULL,
    "applicabilityRules" JSONB NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE "Obligation" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "frequency" TEXT NOT NULL,
    "triggers" TEXT[] NOT NULL,
    "responsibleRole" TEXT NOT NULL,
    "regulatoryItemId" TEXT NOT NULL REFERENCES "RegulatoryItem"("id") ON DELETE CASCADE
);

CREATE TABLE "Recommendation" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "description" TEXT NOT NULL,
    "controls" TEXT[] NOT NULL,
    "checklist" TEXT[] NOT NULL,
    "regulatoryItemId" TEXT NOT NULL REFERENCES "RegulatoryItem"("id") ON DELETE CASCADE
);

CREATE TABLE "Evidence" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "templateUrl" TEXT,
    "regulatoryItemId" TEXT NOT NULL REFERENCES "RegulatoryItem"("id") ON DELETE CASCADE
);

CREATE TABLE "AuditLog" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "userContext" JSONB NOT NULL,
    "resultsSummary" JSONB NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT now()
);
