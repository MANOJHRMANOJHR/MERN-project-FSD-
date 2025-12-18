const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';

let client;
let db;

async function connectMongoDB() {
  if (!db) {
    client = new MongoClient(uri);
    await client.connect();
    db = client.db('student_db');
    console.log('MongoDB connected');
  }
  return db;
}

module.exports = connectMongoDB;
