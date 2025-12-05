// src/config/db/index.js
const mongoose = require('mongoose');

async function connect() {
    try {
        await mongoose.connect(process.env.MONGO_URI); 

        console.log('connect successful!');
    } catch (error) {
        console.log('connect fail!');
        console.log(error); 
    }
}

module.exports = { connect };
