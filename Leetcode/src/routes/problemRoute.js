const express = require('express');
const userMiddleware = require('../middleware/userMiddleware');
const {createProblem,updateProblemById,deleteProblemById,getProblemById,getAllProblem,getSolvedProblem} = require('../controllers/problemControllers')

const problemRouter = express.Router();

problemRouter.post('/create',userMiddleware,createProblem);
problemRouter.put('/update/:id',userMiddleware,updateProblemById);
problemRouter.delete('/delete/:id',userMiddleware,deleteProblemById);
problemRouter.get('/:id',userMiddleware,getProblemById);
problemRouter.get('/user/allProblem',userMiddleware,getAllProblem);
problemRouter.get('/user/getSolvedProblem',userMiddleware,getSolvedProblem);


module.exports = problemRouter;