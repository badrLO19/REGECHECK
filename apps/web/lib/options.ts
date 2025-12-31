import {
  ActivityTypes,
  CompanySizes,
  Domains,
  RiskCategories,
  Roles,
} from "@regecheck/shared";

export const domainOptions = Domains.map((value) => ({
  value,
  label: value.replace("_", " "),
}));

export const activityOptions = ActivityTypes.map((value) => ({
  value,
  label: value.replace("_", " "),
}));

export const riskOptions = RiskCategories.map((value) => ({
  value,
  label: value.replace("_", " "),
}));

export const roleOptions = Roles.map((value) => ({
  value,
  label: value,
}));

export const companyOptions = CompanySizes.map((value) => ({
  value,
  label: value,
}));

