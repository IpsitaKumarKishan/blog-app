const express = require('express')
const Router = express.Router()
const userModel = require('../model/user')
const postModel = require('../model/post')
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

Router.use(express.json());
Router.use(express.urlencoded({extended: true}));

Router.get("/register",(req,res)=>{
    res.render("register.ejs")
})

Router.post('/register',
    body('email').trim().isEmail().isLength({ min: 13}),
    body('username').trim().isLength({ min: 3}),
    body('password').trim().isLength({ min: 4}),
    async(req,res)=>{
    const{email,username,password,dob} = req.body;

    let user = await userModel.findOne({email});
    if(user) return res.status(500).send("user already registered")

    const hashPassword = await bcrypt.hash(password, 10)

    const newuser = await userModel.create({
        email,
        username,
        password: hashPassword,
        dob
    })
    const user2 = await userModel.findOne({
        username: username
    })
    const token = jwt.sign({
        userId: user2._id,
        email:user2.email,
        username: user2.username
    },
    process.env.JWT_SECRET)

    res.cookie('token',token)
    res.redirect("/user/profile")
})

Router.get('/login',(req,res)=>{
    res.render("login.ejs")
})
Router.post('/login',
    body('username').trim().isLength({ min:3}),
    body("password").trim().isLength({min:4}),
    async (req,res)=>{

    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            error: errors.array(),
            message: 'Invalid data'
        })
    }
    const{username,password} = req.body;
    const user = await userModel.findOne({
        username: username
    })
    if(!user){
        return res.status(400).json({
            message: 'username or password is incorrect'
        })
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
        return res.status(400).json({
            message: 'username or password is incorrect'
        })
    }
    const token = jwt.sign({
        userId: user._id,
        email:user.email,
        username: user.username
    },
    process.env.JWT_SECRET)

    res.cookie('token',token)
    res.redirect("/user/profile")
})
Router.get('/logout',(req,res)=>{
    res.cookie("token","")
    res.redirect('/user/login') 
})
Router.get('/profile',isLoggedIn ,async(req,res)=>{
    let user = await userModel.findOne({email: req.user.email}).populate("posts")   
    res.render("profile.ejs",{user});
})
Router.get('/edit/:id',isLoggedIn ,async(req,res)=>{
    let post = await postModel.findOne({_id: req.params.id}).populate("user")   
    res.render("edit.ejs",{post});
})
Router.post('/update/:id',isLoggedIn ,async(req,res)=>{
    let post = await postModel.findOneAndUpdate({_id: req.params.id},{content: req.body.content});  
    res.redirect("/user/profile")
})
Router.get('/delete/:id',isLoggedIn ,async(req,res)=>{
    let post = await postModel.findOneAndDelete({_id: req.params.id});  
    res.redirect("/user/profile")
})
// Router.get('/like/:id',isLoggedIn ,async (req,res)=>{
//     let post = await postModel.findOne({_id: req.params.id}).populate("user");
//     if(post,likes.indexOf(req.user.userid) === -1){
//         post.likes.push(req.user.userid)
//     }
//     else{
//         post.likes.splice(post.likes.indexOf(req.user.userid),1)
//     }

//     await post.save();
//     res.render("profile.ejs");
// })

Router.post('/post',isLoggedIn ,async(req,res)=>{
    let user = await userModel.findOne({email: req.user.email});
    let {content} = req.body; 
    let post = await postModel.create({
        user: user._id,
        content: content
    });
    user.posts.push(post._id); 
    await user.save();
    res.redirect('/user/profile')
})
function isLoggedIn(req,res,next){
    if(!req.cookies.token){
        return res.redirect("/user/login");
    }
    try{
        let data = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
        req.user = data;
        next();
    }catch(err){
        // invalid or expired token: clear cookie and redirect to login
        res.clearCookie('token');
        return res.redirect('/user/login');
    }
}
module.exports = Router;
