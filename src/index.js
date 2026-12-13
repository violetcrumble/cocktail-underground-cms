'use strict';

const READ_ACTIONS = new Set(['findMany', 'findOne', 'findFirst', 'count']);
const TOKEN_STRATEGIES = new Set(['content-api-token', 'api-token']);

const isContentApiRequest = (path) => path.startsWith('/api/') || path === '/graphql';

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }) {
    strapi.documents.use((context, next) => {
      if (!READ_ACTIONS.has(context.action)) return next();
      if (!strapi.contentType(context.uid)?.options?.draftAndPublish) return next();
      const request = strapi.requestContext.get();
      if (!request || !isContentApiRequest(request.path)) return next();
      if (TOKEN_STRATEGIES.has(request.state?.auth?.strategy?.name)) return next();
      context.params = { ...context.params, status: 'published' };
      return next();
    });
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap(/*{ strapi }*/) {},
};
