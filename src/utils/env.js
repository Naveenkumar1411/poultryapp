const env = 'test'; // change to 'live' when ready
// src/utils/env.js

const host = 'test'; // 🔄 change to 'live' when building production

let BASE_URL;
let apilogo;

if (host === 'test') {
  BASE_URL = 'https://testapi.poultry.care/v1/';
  apilogo = require('../../assets/logo-test.png');
}

if (host === 'live') {
  BASE_URL = 'https://api.poultry.care/v1/';
  apilogo = require('../../assets/logo.png');
}

export default BASE_URL;
export { apilogo};
