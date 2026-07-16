const { SquareClient, SquareEnvironment } = require('square');

function getSquareClient() {
  if (!process.env.SQUARE_ACCESS_TOKEN) {
    return null;
  }

  return new SquareClient({
    token: process.env.SQUARE_ACCESS_TOKEN,
    environment:
      process.env.SQUARE_ENVIRONMENT === 'production'
        ? SquareEnvironment.Production
        : SquareEnvironment.Sandbox,
  });
}

module.exports = { getSquareClient };
