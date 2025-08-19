/*
 * Code for Lab Exercises under SSDLC Project 
 * Developed by CDAC-Hyderabad and IIT Bhilai
 * Copyright 2024
 * 
 */
const express = require('express');
const http = require('http');
const path = require('path');
const router = express.Router();
const html = require('./createHTMLTable');

/* Process register or login requests */
router.post('/', function(req, res) {
	let urlPath = new URL(req.headers.referer).pathname;
        let body='';

	console.log('req.headers.referer : ', urlPath);

	if (urlPath === '/register') {
		console.log('Request has come to process page from register.html ');
		
		//Create options object to send http request to the upstream server on port 8000
		let options = {
				    host: '127.0.0.1',
				    port: 8000,
				    path: '/register',
				    method: 'POST',
				    headers: {
					'Content-Type': 'application/json',
					'Content-Length': Buffer.byteLength(JSON.stringify(req.body)),
					'referer': '/process'
				    }
  			      };

		//Create http request object using the above options object
  		let httpreq = http.request(options, function (response) {
		   try { 
		       //Process the response received from the upstream server
		       response.setEncoding('utf8');
		       response.on('data', function (chunk) {
		           body = body + chunk;
		       });
		    
		       //Upon receiving the response from the upstream server send the same in html format to the client
		       response.on('end', function() {
			   res.send(body);
		       })
		   } catch (err) {console.log(err);}
  		});
		
		//Listen for errors while trying to connect to the upstream server
		try { 
		    httpreq.on('error', function (err){
		        console.log('error in httpreq.on of error section ', err);
		    });
		
		    httpreq.write(JSON.stringify(req.body));
		    httpreq.end();
		} catch (err) { console.log(err); }
	}
	
	if (urlPath === '/login') {
		console.log('Request has come to process page from login.html', req.body.email);

		//Create options object to send http request to the upstream server on port 8000
		let path = '';
		let options = {
				    host: '127.0.0.1',
				    port: 8000,
				    path: '/login',
				    method: 'POST',
				    headers: {
					'Content-Type': 'application/json',
					'Content-Length': Buffer.byteLength(JSON.stringify(req.body)),
					'referer': '/process'
				    }
  			      };
		
		console.log('options information is ', options);

		//Create http request object using the above options object and listen for response from the upstream server
  		let httpreq = http.request(options, function (response) {
		    try {
			//Process the response received from the upstream server
			response.setEncoding('utf8');
			response.on('data', function (chunk) {
			    body = body + chunk;
			});

			//You will receive list of course available upon successful verification of user credentials at upstream server
		    	//Upon receiving the response from the upstream server send the same in html format to the client
		    	response.on('end', function() {
				body = JSON.parse(body);
				if (req.body.email === 'admin@localhost') res.send(html.generateHTML(body,'admin@localhost'));
				else
					res.send(html.generateHTML(body));
		        })
		    } catch (err) {console.log('error in end section ', err);}
  		});
	
		//Listen for errors while trying to connect to the upstream server
		try {
		      httpreq.on('error', function (err){
		            console.log('error in httpreq.on of error section ', err);
		      });

		      //Forward the incoming request object {{req.body}} to this process to the upstream server using the httpreq object created above
		      httpreq.write(JSON.stringify(req.body));
		      httpreq.end();
		} catch (err) { console.log('error : ', err); };
	}

	//Create a request object to the upstream server when the incoming http request is for adding new course details
	if (urlPath === '/process') {
			
	    console.log('Request has come to process page for creatCourse', req.body);

	    if (req.body.email === 'admin@localhost') {

		//Create options object to send http request to the upstream server on port 8000
		let path = '';
		let options = {
				    host: '127.0.0.1',
				    port: 8000,
				    path: '/creatCourse',
				    method: 'POST',
				    headers: {
					'Content-Type': 'application/json',
					'Content-Length': Buffer.byteLength(JSON.stringify(req.body)),
					'referer': '/process',
					'Authorization': "Bearer " + req.body.token.replace(/\/?$/, '')
				    }
  			      };
		
		console.log('options information is ', options);

		//Create http request object using the above options object
  		let httpreq = http.request(options, function (response) {
		    try {
			//Process the response received from the upstream server
			response.setEncoding('utf8');
			response.on('data', function (chunk) {
			    body = body + chunk;
			});

		    	//Upon receiving the response from the upstream server send the same in html format to the client
		    	response.on('end', function() {
				body = JSON.parse(body);
				res.send(body);
		        })
		    } catch (err) {console.log('error in end section ', err);}
  		});
	
		//Listen for errors while trying to connect to the upstream server
		try {
		      httpreq.on('error', function (err){
		            console.log('error in httpreq.on of error section ', err);
		      });

		      //Forward the incoming request object {{req.body}} to this process to the upstream server using the httpreq object created above
		      httpreq.write(JSON.stringify(req.body));
		      httpreq.end();
		} catch (err) { console.log('error : ', err); };
	    }
	}
});

module.exports = router;
