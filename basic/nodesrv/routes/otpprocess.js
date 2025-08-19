/*
 * Code for Lab Exercises under SSDLC Project 
 * Developed by CDAC-Hyderabad and IIT Bhilai
 * Copyright 2024
 * 
 */
const express = require('express');
const http = require('http');
const url = require('url');
const path = require('path');
const router = express.Router();
const { authenticator } = require('otplib');
const QRCode = require('qrcode');
const html = require('./createHTMLTable');
var userSecrets={};

/* Process register or login requests */
router.post('/', function(req, res) {
	let refererUrlPath = new URL(req.headers.referer).pathname;
	let urlpathname =  url.parse( req.url,true).pathname;
        let body='';
	console.log('Referer url path name is ', refererUrlPath);
	console.log('url path name is ', urlpathname);

	if (refererUrlPath === '/register') {
		console.log('Request has come to process page from register.html ');
		let options = {
				    host: 'localhost',
				    port: 8000,
				    path: '/register',
				    method: 'POST',
				    headers: {
					'Content-Type': 'application/json',
					'Content-Length': Buffer.byteLength(JSON.stringify(req.body)),
					'referer': '/otpprocess'
				    }
  			      };

  		let httpreq = http.request(options, function (response) {
		    response.setEncoding('utf8');
		    response.on('data', function (chunk) {
		      body = body + chunk;
		    });
		    response.on('end', function() {
			res.send(body);
		    })
  		});
		httpreq.write(JSON.stringify(req.body));
		httpreq.end();
	}

	//Generate a html response for entering otp by the user and send the same to the client when the incoming http request is for login verification
	if (refererUrlPath === '/login') {
		console.log('Request has come to process page from login.html');

		// Generate and save a secret for a user
		const userId = req.body.email;
		const pwd = req.body.password;
		const secret = authenticator.generateSecret();
		const otpauthUrl = authenticator.keyuri(`${userId}`, 'CMS', secret);
		userSecrets[userId] = {sec:secret, otpurl: otpauthUrl};
		console.log('userSecrets:', userSecrets);

		// Generate a QR code for the user to scan
		QRCode.toDataURL(otpauthUrl,(err, imageUrl) => {
			if (err) res.status(500).send("Error while generating QRCode on server side"); else { 
			res.send(
	                       `<!DOCTYPE html> <html lang="en"> <head>   <meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1.0"> <title>Authenticate Myself</title> <style> body { display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: Arial, sans-serif; background-color: #f5f5f5; } #qr-code-container { text-align: center; padding: 20px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); } #qrcode { max-width: 100%; height: auto; } </style> </head> <body>  <div id="qr-code-container"> <h1>Scan QR Code for Authentication</h1><a href="${otpauthUrl}"><img src="${imageUrl}" alt="QR Code"></a> <form id="qrcodeform" action="/otpprocess" method="post"> <input type="hidden" name="email" value="${userId}"> <input type="hidden" name="password" value="${pwd}"> <input type="text" name="otp" id="otp" placehoder="Enter OTP"></form></div> <script> document.getElementById('otp').addEventListener("blur", function(ev){ev.preventDefault(); alert('ok'); document.getElementById("qrcodeform").submit();}); </script> </body>	</html>`); }
		});
		
	}

	//Check whether the user provided otp is valid and if so send the incoming request to the upstream server for fetching available courses and provide the same to the client in html format
	if (refererUrlPath === '/otpprocess') {
	    try {
		const userotp = req.body.otp;
		const usrId = req.body.email;
		const usrIdObj = userSecrets[usrId];
		console.log("usrIdObj  ", userotp, usrIdObj.sec);
		const sec = usrIdObj.sec;
		const isvalidOtp = authenticator.verify({token:userotp, secret:sec});
		console.log('validOtp : ', isvalidOtp);

		//If otp is valid redirect the user to python server for fetching requisite information
		if (isvalidOtp) {
			let options = {
				    host: 'localhost',
				    port: 8000,
				    path: '/login',
				    method: 'POST',
				    headers: {
					'Content-Type': 'application/json',
					'Content-Length': Buffer.byteLength(JSON.stringify({email:req.body.email, password:req.body.password})),
					'referer': '/otpprocess'
				    }
			};

  		       let httpreq = http.request(options, function (response) {
		          response.setEncoding('utf8');
			  response.on('data', function (chunk) {
		            	body = body + chunk;
		          });
		          response.on('end', function() {
				body = JSON.parse(body);
		  	    	if (usrId == 'admin@localhost') res.send(html.generateHTML(body,'admin@localhost'));
				else
		  	    		res.send(html.generateHTML(body));
		          })
  		      });
		     -httpreq.write(JSON.stringify({email:req.body.email, password:req.body.password}));
		      httpreq.end();
		} else {
			//In case otp is not valid display the qr code page to the user once again
			res.send("Otp is not valid");
		}
	    } catch(err) {
		console.log('error ', err);
	    }
	}
});

module.exports = router;
