const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
async function main() {
  await mongoose.connect(process.env.Secret_url);
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

module.exports = main;