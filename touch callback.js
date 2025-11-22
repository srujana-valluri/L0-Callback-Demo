// Function to display greeting message
function displayMessage(name) {
    console.log(`Hello, ${name}!`);
}

// Function to simulate fetching username
function getUserInput(callback) {
    setTimeout(() => {
        const username = "Alice"; // Simulated fetched username
        callback(username);       // Call the callback function with the name
    }, 1000);
}

// Calling the function
getUserInput(displayMessage);
