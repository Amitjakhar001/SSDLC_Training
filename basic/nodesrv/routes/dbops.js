/*
 * Code for Lab Exercises under SSDLC Project 
 * Developed by CDAC-Hyderabad and IIT Bhilai
 * Copyright 2024
 * 
 */
const { MongoClient } = require('mongodb');
const db_username = 'cmsuser';
const db_password = 'cmsuser123';
const db_port = 27018;
const db_host='10.244.0.216';

// connect to mongodb server
const url = `mongodb://${db_username}:${db_password}@${db_host}:${db_port}/cmsdb?retryWrites=true&w=majority`;
console.log(`Database connect: url : ${url}`);

// Create a new MongoClient
const client = new MongoClient(url);

// Connect to the MongoDB server
module.exports.connectToMongoDB = async function() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');    
  } catch(err) {
    // Close the connection when done
    console.log('Connection closed error ', err);
  }
}

module.exports.mongoclient = client;
