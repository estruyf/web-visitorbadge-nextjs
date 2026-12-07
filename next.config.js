module.exports = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        // One indexable host: www.visitorbadge.io -> visitorbadge.io with a 301.
        source: '/:path*',
        has: [{ type: 'host', value: 'www.visitorbadge.io' }],
        destination: 'https://visitorbadge.io/:path*',
        statusCode: 301,
      },
    ];
  },
}
