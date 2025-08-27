/**
 * device controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::device.device', ({ strapi }) => ({
  async register(ctx) {
    const { deviceId, ipAddress, name, locationCountry, locationCity } = ctx.request.body || {}

    if (!deviceId) {
      ctx.throw(400, 'deviceId is required')
    }

    const now = new Date().toISOString()

    const existing = await strapi.entityService.findMany('api::device.device', {
      filters: { deviceId },
      limit: 1,
    })

    let device
    if (existing && existing.length > 0) {
      const id = existing[0].id
      device = await strapi.entityService.update('api::device.device', id, {
        data: {
          ipAddress: ipAddress ?? ctx.request.ip,
          name,
          locationCountry,
          locationCity,
          lastSeenAt: now,
        },
      })
    } else {
      device = await strapi.entityService.create('api::device.device', {
        data: {
          deviceId,
          ipAddress: ipAddress ?? ctx.request.ip,
          name,
          locationCountry,
          locationCity,
          lastSeenAt: now,
        },
      })
    }

    ctx.body = device
  },
}))


