/*
 * Code for Lab Exercises under SSDLC Project 
 * Developed by CDAC-Hyderabad and IIT Bhilai
 * Copyright 2024
 * 
 */
var express = require('express');
var path = require('path');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res) {
	console.log('Login Page');
	res.sendFile(path.join(__dirname+"/../public", "register.html"));
});

module.exports = router;
