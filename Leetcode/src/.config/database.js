const mongoose = require('mongoose');

async function main() {
    mongoose.connect(process.env.DATABASE_URL);
}

module.exports = main;