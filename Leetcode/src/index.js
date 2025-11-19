const express = require('express');
const main = require('./.config/database')
require('dotenv').config();
const cookieParser = require('cookie-parser');
const userAuth = require('./routes/userAuth');
const redisClient = require('./.config/redis');
const problemRouter = require('./routes/problemRoute');
const submitRouter = require('./routes/submitRoute');
const cors = require('cors');
const chatRouter = require('./routes/chatRouter');
const videoRouter = require('./routes/videoRouter');


const app = express();

app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,
}))

app.use(express.json());
app.use(cookieParser());


app.use("/user",userAuth)
app.use("/problem",problemRouter)
app.use("/submission",submitRouter)
app.use('/chat',chatRouter)
app.use('/video',videoRouter)


const InitalizeConnection = async(req,res)=>{
    await Promise.all([main(),redisClient.connect()]);
    console.log("DB CONNECTED");
    app.listen(process.env.PORT,()=>{
        console.log("Srever started at "+process.env.PORT);
    })
}

InitalizeConnection();

// main()
// .then(()=>{
//     console.log("DB CONNECTED");
//     app.listen(process.env.PORT,()=>{
//         console.log("Server started at "+process.env.PORT);
//     })
// })
// .catch(err=>{
//     console.log(err);
// })
