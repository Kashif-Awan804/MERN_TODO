const mongoose = require('mongoose');
require('dotenv').config();

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.4niyssm.mongodb.net/`;


async function connectDB() {
     mongoose.connect(uri)
}
module.exports = {connectDB};



