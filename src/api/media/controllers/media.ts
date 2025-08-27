/**
 * media controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::media.media', ({ strapi }) => ({
  async byLocation(ctx) {
    const { country, city } = ctx.request.query as { country?: string; city?: string }

    const filters: any = {}
    if (country) filters.country = country
    if (city) filters.city = city

    const entries = await strapi.entityService.findMany('api::media.media', {
      filters,
      populate: ['file', 'advertiser'],
    })

    ctx.body = entries
  },
}))
