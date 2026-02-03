const express = require('express')
const Router = express.Router()
const userModel = require('../model/user')
const postModel = require('../model/post')
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')

Router.use(express.json());
Router.use(express.urlencoded({extended: true}));

Router.get('/',isLoggedIn ,async(req,res)=>{
    let post = await postModel.find().populate("user")  
    let user = await userModel.findOne({email: req.user.email})
    res.render("allpost.ejs",{post,user})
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
module.exports=Router