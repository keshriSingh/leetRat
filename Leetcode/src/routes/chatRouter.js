const express = require('express');
const userMiddleware = require('../middleware/userMiddleware');
const solveDoubt = require('../controllers/chatControllers');

const chatRouter = express.Router();

chatRouter.post('/ai',userMiddleware,solveDoubt);

module.exports = chatRouter