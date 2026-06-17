import 'dotenv/config';

export default ({ config }) => ({
  ...config,
  extra: {
    apiUrl: process.env.API_URL || 'http://172.20.10.2:5000'
  }
});
