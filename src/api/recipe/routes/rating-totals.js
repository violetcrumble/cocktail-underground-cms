'use strict';

module.exports = {
  routes: [
    {
      method: 'PUT',
      path: '/recipes/:documentId/rating-totals',
      handler: 'api::recipe.recipe.updateRatingTotals',
    },
  ],
};
