import type { Core } from "@strapi/strapi";
import seed from "./seed/data.json";

/** Content types the public website may read without a token. */
const PUBLIC_READ = ["blog-post", "faq", "feature", "step"] as const;

async function grantPublicReadAccess(strapi: Core.Strapi) {
  const role = await strapi.db.query("plugin::users-permissions.role").findOne({ where: { type: "public" } });
  if (!role) return;
  for (const name of PUBLIC_READ) {
    for (const action of ["find", "findOne"]) {
      const key = `api::${name}.${name}.${action}`;
      const exists = await strapi.db.query("plugin::users-permissions.permission").findOne({ where: { action: key, role: role.id } });
      if (!exists) await strapi.db.query("plugin::users-permissions.permission").create({ data: { action: key, role: role.id } });
    }
  }
}

async function seedContent(strapi: Core.Strapi) {
  const groups = [
    ["api::blog-post.blog-post", seed.blogPosts],
    ["api::faq.faq", seed.faqs],
    ["api::feature.feature", seed.features],
    ["api::step.step", seed.steps],
  ] as const;
  for (const [uid, rows] of groups) {
    const existing = await strapi.documents(uid).count({});
    if (existing > 0) continue; // never overwrite editor content
    for (const data of rows) await strapi.documents(uid).create({ data: data as never, status: "published" });
    strapi.log.info(`Seeded ${rows.length} entries into ${uid}`);
  }
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicReadAccess(strapi);
    if (process.env.SEED_ON_BOOT === "true") await seedContent(strapi);
  },
};
