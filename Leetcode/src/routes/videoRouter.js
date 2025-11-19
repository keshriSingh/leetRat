const express = require('express');
const { generateUploadSignature, saveVideoMetadata, deleteVideo, getVideo } = require('../controllers/videoControllers');
const userMiddleware = require('../middleware/userMiddleware');
const videoRouter =  express.Router();


videoRouter.get("/create/:problemId",userMiddleware,generateUploadSignature);
videoRouter.post("/save",userMiddleware,saveVideoMetadata);
videoRouter.delete("/delete/:problemId",userMiddleware,deleteVideo);
videoRouter.get("/get/:problemId",userMiddleware,getVideo);



module.exports = videoRouter;