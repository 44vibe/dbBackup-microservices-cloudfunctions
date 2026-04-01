const jwa = require('node-jwa');
const { env } = require('./env');
const logger = require('../utils/logger');

const jwaClient = new jwa({
  accountNumber: env.JWA_ACCOUNT_NUMBER,
  akiKey: env.JWA_AKI_KEY,
});

const testConnection = async () => {
  try {
    const response = await jwaClient.whois('44vibe.com');
    console.log(response);
    logger.success('JSONWhoisAPI connection test successful');
  } catch (error) {
    logger.error('JSONWhoisAPI connection test failed', error);
  }
};

testConnection();
module.exports = {
  jwaClient,
  testConnection,
};