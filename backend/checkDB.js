    const mongoose = require('mongoose');
const Product = require('./models/Product');
const dotenv = require('dotenv');

dotenv.config();

const checkDB = async () => {
  try {
    // Note: This won't work with Memory Server unless we are in the same process.
    // But I can check if there's any other DB.
    console.log('This script only works if connected to a real DB or the same memory process.');
  } catch (err) {
    console.error(err);
  }
};

checkDB();
