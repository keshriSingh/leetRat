const express = require('express');
const {register,login,logout,getProfile,adminRegister,deleteUser,submitedResult, checkAuth, getAllUser, getAllSubmission, editProfile} = require('../controllers/userControllers');
const userMiddleware = require('../middleware/userMiddleware')

const userAuth = express.Router();

userAuth.post('/register',register);
userAuth.post('/login',login);
userAuth.post('/logout',userMiddleware,logout);
userAuth.get('/getProfile',userMiddleware,getProfile);
userAuth.post('/admin/register',userMiddleware,adminRegister);
userAuth.post('/deleteProfile',userMiddleware,deleteUser);
userAuth.get('/submited/:id',userMiddleware,submitedResult);
userAuth.get('/checkAuth',userMiddleware,checkAuth);
userAuth.get('/allUser',userMiddleware,getAllUser);
userAuth.get('/allSubmission',userMiddleware,getAllSubmission);
userAuth.post('/edit',userMiddleware,editProfile)


module.exports = userAuth;