export default {
  routes: [
    {
      method: 'POST',
      path: '/devices/actions/register',
      handler: 'api::device.device.register',
      config: {
        auth: false,
      },
    },
  ],
}


