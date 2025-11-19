const Submit = require('../models/submitModel');
const Problem = require('../models/problemModel');
const User = require('../models/userModel');
const {getLanguageById,submitBatch,submitToken} = require("../utils/problemUtils")

const submitCode = async(req,res)=>{
   try {
    const userId = req.result._id;
    const problemId = req.params.id;

    let {code,language} = req.body;

    if(language === 'cpp')
        language = 'c++'

    if(!userId||!problemId||!code||!language){
        return res.status(400).send("Some Fields Are Missing");
    }

    const problem = await Problem.findById(problemId);
    const submittedResult = await Submit.create({
        userId,
        problemId,
        code,
        language,
        status:'pending',
        testCaseTotal:problem.hiddenTestCases.length
    })
          const languageId = getLanguageById(language);

            const submissions = problem.hiddenTestCases.map((testcases)=>({
                source_code:code,
                language_id:languageId,
                stdin:testcases.input,
                expected_output:testcases.output
            }))
          
            const submitResult = await submitBatch(submissions);
            const resultToken = submitResult.map((value)=>value.token);
            const testResult = await submitToken(resultToken);


            let testCasePassed = 0;
            let runTime = 0;
            let memory = 0;
            let errorMessage = null;
            let status = 'accepted';

            for(const test of testResult){
                if(test.status_id==3){
                    testCasePassed++;
                    memory = Math.max(memory,test.memory);
                    runTime += parseFloat(test.time);
                }
                else{
                    if(test.status_id==4){
                    status = 'wrong',
                    errorMessage = test.stderr;
                    }
                    else{
                    status = 'error',
                    errorMessage = test.stderr;
                    }
                }
            }
            submittedResult.status = status;
            submittedResult.runTime = runTime;
            submittedResult.memory = memory;
            submittedResult.testCasePassed = testCasePassed;
            submittedResult.errorMessage = errorMessage;


            await submittedResult.save();

            const accepted = (status == 'accepted')

            if(status=='accepted'){
            const alreadySolved = req.result.problemSolved.some((p) => p._id.toString() === problemId.toString()
            );

            if (!alreadySolved) {
            req.result.problemSolved.push(problemId);
            await req.result.save();
        }
    }

            res.status(201).json({
            accepted,
            totalTestCases: submittedResult.testCaseTotal,
            passedTestCases:  testCasePassed, 
            runTime,
            memory
            });
            
   } catch (error) {
    res.status(500).send("Error: "+error)
   }
}

const runCode = async(req,res)=>{
     try {
     const userId = req.result._id;
    const problemId = req.params.id;

    let {code,language} = req.body;

    if(language === 'cpp')
        language = 'c++'

    if(!userId||!problemId||!code||!language){
        return res.status(400).send("Some Fields Are Missing");
    }

    const problem = await Problem.findById(problemId);
          const languageId = getLanguageById(language);

            const submissions = problem.visibleTestCases.map((testcases)=>({
                source_code:code,
                language_id:languageId,
                stdin:testcases.input,
                expected_output:testcases.output
            }))
          
            const submitResult = await submitBatch(submissions);
            const resultToken = submitResult.map((value)=>value.token);
            const testResult = await submitToken(resultToken);

    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = true;
    let errorMessage = null;

        for(const test of testResult){
        if(test.status_id==3){
           testCasesPassed++;
           runtime = runtime+parseFloat(test.time)
           memory = Math.max(memory,test.memory);
        }else{
          if(test.status_id==4){
            status = false
            errorMessage = test.stderr
          }
          else{
            status = false
            errorMessage = test.stderr
          }
        }
    }

   
  
   res.status(201).json({
    success:status,
    testCases: testResult,
    runtime,
    memory
   });
            
   } catch (error) {
    res.status(500).send("Error: "+error)
   }
}
    

module.exports = {submitCode,runCode};