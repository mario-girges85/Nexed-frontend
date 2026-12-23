import { t } from "../i18n/i18n.ts";

/** The display name of each value, in the order they are offered. */
type Labels = Record<string, string>;

/** Shows a value the API may add before this app knows it as it is. */
export const getLabel = (labels: Labels, value?: string | null) =>
  value ? (labels[value.toLowerCase()] ?? value) : t("Unknown");

export const toOptions = (labels: Labels) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));
