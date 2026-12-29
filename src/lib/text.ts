/** "TNT, Watch me Explode..." -> "tnt-watch-me-explode...": used as the address of an item in its page. */
export const slug = (title: string, words = 8) =>
  title
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .split("-")
    .filter(Boolean)
    .slice(0, words)
    .join("-");

/** "2024 - 2028" or "2024-2028" -> "2024 to 2028" */
export const period = (years: string | number) => String(years).replace(/\s*-\s*/, " to ");

/** "2024-01-31" -> "January 2024". In UTC, so that it does not depend on the visitor's time zone. */
export const month = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", timeZone: "UTC" });
