/*
 * Code for Lab Exercises under SSDLC Project 
 * Developed by CDAC-Hyderabad and IIT Bhilai
 * Copyright 2024
 * 
 */
module.exports.capitalizeWords = function (sentence) {
  // Split the sentence into words
  const words = sentence.split(' ');

  // Capitalize the first character of each word
  const capitalizedWords = words.map(word => {
    // Ensure the word is not an empty string
    if (word.length > 0) {
      // Split the word if it contains a mix of uppercase and lowercase characters
      const matches = word.match(/[a-z]+|[A-Z][a-z]*/g);
      
      if (matches) {
        // Capitalize the first character of each split word and make the rest lowercase
        const capitalizedMatches = matches.map(match => match.charAt(0).toUpperCase() + match.slice(1).toLowerCase());
        return capitalizedMatches.join(' ');
      } else {
        // Capitalize the first character and make the rest lowercase
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      }
    } else {
      return ''; // If the word is empty, keep it as an empty string
    }
  });

  // Join the words back into a sentence
  const result = capitalizedWords.join(' ');

  return result;
}

function isArray(d) {
	return Object.prototype.toString.call(d) === '[object Array]';
}

module.exports.generateHTML = function (data, user = 'user', page = 1, rowsPerPage = 5) {
  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  console.log('Data object is ', data, ' user is ', user);
  if (data == undefined || data == null) return "<html><body>NO DATA RECEIVED</body></html>";
  if (data.detail === 'Incorrect email') return "<html><body> USER ID DOES NOT EXIST </body></html>";
  if (data.detail === 'Incorrect password') return "<html><body> USER AUTHENTICATION FAILED </body></html>";
  if (data.courses == undefined || data.courses.length < 1) 
	if (user === 'admin@localhost') return "<html><body>USER DID NOT REGISTER FOR ANY COURSE, ADD NEW COURSE HERE <form method='post' action='/process'> <input type='text' name='name' placehoder='Type new course name' /> <input type='hidden' name='email' value='admin@localhost' /> <input type='text' name='desc' /> <input type='hidden' name='token' value='" + data.access_token + "' /> <input type='submit' value='Add Course' /> </form></body></html>";
        else return "<html><body>USER DID NOT REGISTER FOR ANY COURS </body></html>";

  const paginatedData = data.courses.slice(startIndex, endIndex);

  let html = '<html><head><title>Course Management System</title>';
  html += '<style>';
  html += 'body { font-family: Arial, sans-serif; margin: 0; padding: 0; box-sizing: border-box; }';
  html += 'table { border-collapse: collapse; width: 100%; margin: auto; max-width: 800px; }';
  html += 'th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }';
  html += 'th { background-color: darkblue; color: white; }';
  html += 'tr:nth-child(even) { background-color: lightblue; }';
  html += '.pagination { display: flex; justify-content: center; list-style: none; margin-top: 20px; }';
  html += '.pagination li { margin: 0 5px; }';
  html += '</style>';
  html += '</head><body>';
  
  html += '<h1 style="text-align: center;">Available Courses</h1>';
  html += '<table>';
  
  // Header row
  html += '<tr>';
  Object.keys(data.courses[0]).forEach(key => {
    let word = this.capitalizeWords(`${key}`);
    html += `<th>${word}</th>`;
  });
  html += '</tr>';

  // Data rows
  paginatedData.forEach(item => {
    html += '<tr>';
    Object.values(item).forEach(value => {
      html += `<td>${value}</td>`;
    });
    html += '</tr>';
  });
  
  html += '</table>';
  
  if (user === 'admin@localhost') {
     html += '<h3 style="text-align: center;">Add New Course</h3>';
     html += "<form style='display: flex; justify-content: center; align-items=center' method='post' action='/process'> <br/> New Course Name: <input type='text' name='name' placehoder='Type new course name'/><input type='hidden' name='email' value='admin@localhost'/> <br/> Course Description: <input type='text' name='desc' placeholder='Type course description'  /> <input type='hidden' name ='token' value=" + data.access_token + "/> <br> <input type='submit' value='Add Course'/> </form>";
  }

  // Pagination
  const totalPages = Math.ceil(data.length / rowsPerPage);
  html += '<ul class="pagination">';
  for (let i = 1; i <= totalPages; i++) {
    html += `<li><a href="?page=${i}">${i}</a></li>`;
  }
  
  html += '</ul>';
  html += '</body></html>';
  
  return html;
}
