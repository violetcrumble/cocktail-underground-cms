'use strict';

/**
 * recipe controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

const isCount = (value) => Number.isInteger(value) && value >= 0;

module.exports = createCoreController('api::recipe.recipe', ({ strapi }) => ({
  async updateRatingTotals(ctx) {
    const { documentId } = ctx.params;
    const { ratingCount, ratingTotal } = ctx.request.body?.data ?? {};
    if (!isCount(ratingCount) || !isCount(ratingTotal)) {
      return ctx.badRequest('ratingCount and ratingTotal must be whole numbers, 0 or more');
    }
    const { count } = await strapi.db.query('api::recipe.recipe').updateMany({
      where: { documentId },
      data: { ratingCount, ratingTotal },
    });
    if (!count) return ctx.notFound();
    ctx.body = { data: { documentId, ratingCount, ratingTotal } };
  },
}));
