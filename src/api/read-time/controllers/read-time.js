'use strict';

/**
 * read-time controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::read-time.read-time');
