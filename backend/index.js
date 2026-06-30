const express = require('express');
const dotenv = require('dotenv');
const cors = require("cors"); //used for security purpose
const mongoose = require("mongoose");
const bodyParser = require("body-parser"); //use to read request and sending the response
const http = require("http");
const {Server} = require("socket.io");
const mainRouter = require('./routes/main.router.js');

const yargs = require('yargs');
const {hideBin} = require("yargs/helpers"); //to read commands with space

const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo }=require("./controllers/commit");
const { pushRepo } = require("./controllers/push");
const { pullRepo } =require("./controllers/pull");
const { revertRepo } =require("./controllers/revert");

dotenv.config();

yargs(hideBin(process.argv))
.command("start","Starts a new server",{}, startServer)
.command("init","Initialise a new repository",{}, initRepo)
.command("add <file>","Add a file to the repository",
    (yargs)=>
    {
     yargs.positional("file",{
        describe:"File to add to the staging area",
        type:"string"
     });   
    }, 
    (argv)=>{
        addRepo(argv.file);
    })
.command("commit <message>","commit the staged files",
    (yargs)=>{
        yargs.positional("message",{
            describe:"Commit message",
            type:"string"
        });
    }, 
    (argv)=>{
        commitRepo(argv.message);
    })
.command("push","Push commits to S3",{}, pushRepo)
.command("pull","Pull commits from S3",{}, pullRepo)
.command("revert <commitID>","revert to a specific commit",
    (yargs)=>{
        yargs.positional("commitID",{
         describe:"Commit ID to revert to" ,
          type:"string", 
        })
    }, 
     (argv)=>{
        revertRepo(argv.commitID);
    })
.demandCommand(1, "you need atleast one command")
.help().argv;

function startServer(){
 const app = express();
 const port = process.env.PORT || 3000; 
 
 app.use(bodyParser.json());
 app.use(express.json());

 const mongoURI = process.env.MONGODB_URI;

 mongoose
 .connect(mongoURI)
 .then(() => console.log("MongoDB connected!"))
 .catch((err) => console.error("Unable to connect: " ,err));

 app.use(cors({ origin: "*" })); //here * specifies request coming from all origins are valid
 app.use("/",mainRouter);

 

 //Server Creation
 let user ="test";
 const httpServer = http.createServer(app);
 const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET" , "POST"],
    },
 });
//Socket setup
 io.on("connection", (socket)=>{
    socket.on("joinRoom",(userID)=>{
        user = userID;
        console.log("=====");
        console.log(user);
        console.log("=====");
        socket.join(userID);
    });
 });

 //DB setup
 const db = mongoose.connection;
 db.once("open", async()=>{
   console.log("CRUD operations called") ;
   //CRUD operations
 })

 //Creating Server
 httpServer.listen(port, ()=>{
    console.log(`Server is running on PORT ${port}`);
 });
}