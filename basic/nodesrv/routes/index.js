/*
 * Code for Lab Exercises under SSDLC Project 
 * Developed by CDAC-Hyderabad and IIT Bhilai
 * Copyright 2024
 * 
 */
var express = require('express');
var path = require('path');
var router = express.Router();

router.get('/',function(req,res){
	res.sendFile(__dirname+'/../public', index.html);
});

module.exports = router;
