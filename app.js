const express = require('express')
const app = express();
const userRouter = require("./routes/user.router")
const postRouter = require("./routes/posts.router")
const userModel = require('./model/user');
const postModel = require('./model/post');
const cookieParser = require('cookie-parser');

const dotenv = require('dotenv')
dotenv.config();

const dbconnection = require('./config/db');
dbconnection();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.get("/", (req,res)=>{
    res.redirect("/posts")
})
app.use("/posts", postRouter)

app.get("/user", (req,res)=>{
    res.redirect("/user/register")
})
app.use("/user", userRouter);


app.listen(process.env.PORT);