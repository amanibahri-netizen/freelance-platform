const express = require('express');
const router = express.Router();

// Example route
router.get('/', (req, res) => {
    res.send('Welcome to the Express app with MySQL integration!');
});





// Additional routes can be defined here

module.exports = (app) => {
    app.use('/api', router);
};