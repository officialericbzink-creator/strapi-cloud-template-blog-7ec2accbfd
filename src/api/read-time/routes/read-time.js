'use strict';

/**
 * read-time router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::read-time.read-time');
