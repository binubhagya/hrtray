import { factories } from "@strapi/strapi";

export default factories.createCoreRouter("api::trial-lead.trial-lead", { only: ["create"] });
