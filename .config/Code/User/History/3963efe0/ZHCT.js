const express = require('express');
const dotenv = require('dotnev');

//Load config
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

//Middleware to parse JSON bodies
app.get('/health', (req, res) => {
    res.status(200).json({status: 'UP', service:
process.env.SERVICE_NAME });
});

app.listen(port, () => {
    console.log(`${process.env.SERVICE_NAME} running on
http://localhost:${port}`);
});