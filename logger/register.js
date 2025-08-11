const axios = require('axios');

async function register() {
    try {
        const response = await axios.post('http://20.244.56.144/evaluation-service/register', {
            email: "balaji.d_2026@woxsen.edu.in", 
            name: "D Balaji", 
            mobileNo: "7659896559", 
            githubUsername: "Balaji-2127", 
            rollNo: "22WU0101040", 
            accessCode: "UMXVQT" 
        });
        
        console.log('Registration successful!');
        console.log('SAVE THESE CREDENTIALS:');
        console.log('Client ID:', response.data.clientID);
        console.log('Client Secret:', response.data.clientSecret);
        console.log('Email:', response.data.email);
        
        return response.data;
    } catch (error) {
        console.error('Registration failed:', error.response?.data || error.message);
    }
}

// Run registration
register();