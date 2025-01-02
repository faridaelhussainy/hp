
/*const users = fetch("http://localhost:3000/users")
  .then(response => response.json()) // Parse the response as JSON
  .then(data => {
  return data 
  })
  .catch(error => {
    console.error('Error fetching data:', error);
  });
  console.log(users)
  */
  /*const requestData = {
    Username: "farida",
    PasswordHash: "1234"
  };
  
  fetch("http://localhost:3000/users", {
    method: 'POST', // HTTP method
    headers: {
      'Content-Type': 'application/json', // Tell the server you're sending JSON
    },
    body: JSON.stringify(requestData), // Convert data to JSON string
  })
    .then(response => response.json()) // Parse the JSON response
    .then(data => {
      console.log('Response:', data); // Handle the server response
    })
    .catch(error => {
      console.error('Error:', error);
    }); */
 
    /*const requestData = {
      Name: "farida",
        gender: "female",
        diseases: "flu",
        Height: 165,
        Weight: 60,
        Age: 22,
        bloodtype: "A",
        id: 1
    };
    
    fetch("http://localhost:3000/patient", {
      method: 'POST', // HTTP method
      headers: {
        'Content-Type': 'application/json', // Tell the server you're sending JSON
      },
      body: JSON.stringify(requestData), // Convert data to JSON string
    })
      .then(response => response.json()) // Parse the JSON response
      .then(data => {
        console.log('Response:', data); // Handle the server response
      })
      .catch(error => {
        console.error('Error:', error);
      }); 
   */
      /*const requestData = {
        Patientid: "1",
        doctorid: "1",
        
      };
      
      fetch("http://localhost:3000/appointment", {
        method: 'POST', // HTTP method
        headers: {
          'Content-Type': 'application/json', // Tell the server you're sending JSON
        },
        body: JSON.stringify(requestData), // Convert data to JSON string
      })
        .then(response => response.json()) // Parse the JSON response
        .then(data => {
          console.log('Response:', data); // Handle the server response
        })
        .catch(error => {
          console.error('Error:', error);
        });
        */ 
        fetch("http://localhost:3000/patient")
        .then(response => response.json()) // Parse the response as JSON
        .then(data => {
        console.log (data)
        })
        .catch(error => {
          console.error('Error fetching data:', error);
        });
