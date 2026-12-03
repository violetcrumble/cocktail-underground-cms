'use strict';

/**
 * bar-item service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::bar-item.bar-item');
