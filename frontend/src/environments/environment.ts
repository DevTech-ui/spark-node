export const environment = {
  production: false,
  apiUrl: 'https://spark-node-sr1q.onrender.com/api',
  siteUrl: 'http://localhost:4200',
  // Square's Application ID and Location ID are not secret — safe to ship in
  // frontend bundles. Get them from developer.squareup.com/apps.
  squareApplicationId: '',
  squareLocationId: '',
  squareEnvironment: 'sandbox' as 'sandbox' | 'production',
};
