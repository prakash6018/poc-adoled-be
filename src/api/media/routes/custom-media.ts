export default {
  routes: [
    {
      method: 'GET',
      path: '/medias/actions/by-location',
      handler: 'media.byLocation',
      config: {
        auth: false,
      },
    },
  ],
}


