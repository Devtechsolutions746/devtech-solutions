let app;

module.exports = async (req, res) => {
  if (!app) {
    ({ default: app } = await import('../server/index.js'));
  }
  return app(req, res);
};
