const {getLanguageById,submitBatch,submitToken} = require('../utils/problemUtils')
const Problem = require('../models/problemModel');
const User = require('../models/userModel');
const SolutionVideo = require('../models/videoModel');

const createProblem = async(req,res)=>{
    if(req.result.role!='admin'){
        throw new Error("You can not create Problem");
    }
    const{title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolution,problemCreator} = req.body;

    try {
        for(const {language,completeCode} of referenceSolution){

            const languageId = getLanguageById(language);

            const submissions = visibleTestCases?.map((testcases)=>({
                source_code:completeCode,
                language_id:languageId,
                stdin:testcases.input,
                expected_output:testcases.output
            }))
            const submitResult = await submitBatch(submissions);
            const resultToken = submitResult?.map((value)=>value.token);
            const testResult = await submitToken(resultToken);
        
            for(const test of testResult){
                if(test?.status?.id!=3){
                    res.status(400).send(test.status.description);
                }
            }
        }

        const userProblem =  await Problem.create({...req.body,problemCreator:req.result._id});
        res.status(201).send("Problem Created Succesfully");
        

    } catch (error) {
        console.log(error)
       res.status(400).send("Error:"+error)
    }
}

const updateProblemById = async(req,res)=>{
    if(req.result.role!='admin'){
        throw new Error("You can not problem");
    }
    const {id} = req.params;
    const{title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolution,problemCreator} = req.body;
    try {
        if(!id){
            return res.status(400).send("Invalid Token")
        }
        const dsaProblem = Problem.findById(id);
        if(!dsaProblem){
           return res.status(404).send("Id is not present in the server");
        }
        for(const {language,completeCode} of referenceSolution){

            const languageId = getLanguageById(language);

            const submissions = visibleTestCases.map((testcases)=>({
                source_code:completeCode,
                language_id:languageId,
                stdin:testcases.input,
                expected_output:testcases.output
            }))
          
            const submitResult = await submitBatch(submissions);
            const resultToken = submitResult.map((value)=>value.token);
            const testResult = await submitToken(resultToken);
        
            for(const test of testResult){
                if(test.status.id!=3){
                    res.status(400).send(test.status.description);
                }
            }
        }

        const updatedProblem = await Problem.findByIdAndUpdate(id,{...req.body},{runValidators:true,new:true})

        res.status(201).send(updatedProblem);
    } catch (error) {
        res.status(400).send("Error: "+error);
    }

}

const deleteProblemById = async(req,res)=>{
    if(req.result.role!='admin'){
        throw new Error("You can not delete problem");
    }
    const {id} = req.params;

    try {
        const deletedProblem = await Problem.findByIdAndDelete(id);
        if(!deletedProblem){
            return res.status(404).send("Problem is Missing");
        }
        res.status(200).send("Problem Deleted Succesfully");  
    } catch (error) {
        res.send(404).send("Error: "+error);
    }

}

const getProblemById = async(req,res)=>{
    const {id} = req.params;
    if(!id){
        return res.status(404).send("Problem Not Found");
    }
    try {
        const getProblem = await Problem.findById(id).select(`title description difficulty tags visibleTestCases startCode referenceSolution ${req.result.role==='admin'?'hiddenTestCases':''}`); 
        if(!getProblem){
            return res.status(404).send("Problem Not Found");
        }

        
    const videos = await SolutionVideo.findOne({problemId:id});    
    if(videos){    
    const responseData = {
    ...getProblem.toObject(),
    secureUrl:videos.secureUrl,
    thumbnailUrl : videos.thumbnailUrl,
    duration : videos.duration,
   }
   return res.status(200).json({getProblem:responseData});
       }
        
        res.status(200).json({
           getProblem
        });
    } catch (error) {
        res.status(500).send("Error: "+error);
    }
}

const getAllProblem = async(req,res)=>{
    try {
        const allProblem = await Problem.find({}).select('title description difficulty tags');
        if(allProblem.length==0){
           return res.status(404).send("Problems Not Found");
        }
        res.status(200).send(allProblem);
    } catch (error) {
        res.status(500).send("Error: "+error);
    }
}

const getSolvedProblem = async(req,res)=>{
    try {
       const userId = req.result._id;
       const user = await User.findById(userId).populate({
        path:"problemSolved",
        select:"_id title tags difficulty",
       });
       res.status(200).send(user.problemSolved);
    } catch (error) {
        res.status(400).send("Error: "+error);
    }
}

module.exports = {createProblem,updateProblemById,deleteProblemById,getProblemById,getAllProblem,getSolvedProblem};