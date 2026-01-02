'use strict';

/**
 * read-time service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::read-time.read-time');
