export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api',
  siteUrl: 'http://localhost:4200',
  // Square's Application ID and Location ID are not secret — safe to ship in
  // frontend bundles. Get them from developer.squareup.com/apps.
  squareApplicationId: '',
  squareLocationId: '',
  squareEnvironment: 'sandbox' as 'sandbox' | 'production',
};
