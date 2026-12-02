"use strict";

// Reviews written before the category field existed have no category. The
// site used to count those as THC reviews; it no longer does, so they get the
// value written down. Run once by Strapi on startup, before anything else.
// Every review with no category at this point is a THC drink review (Artet,
// Willie's Remedy, Crescent 9), drafts and published copies alike.
module.exports = {
  async up(knex) {
    await knex("reviews")
      .whereNull("category")
      .update({ category: "thc_drinks" });
  },
};
