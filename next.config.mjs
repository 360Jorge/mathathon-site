// Serve the approved research notebook at the home URL, preserving legacy routes.
export default {
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/research-site/index.html' }],
      afterFiles: [],
      fallback: [],
    };
  },
};
