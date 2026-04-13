'use strict';

/**
 * blog-schema service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::blog-schema.blog-schema');
