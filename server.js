const express = require("express");
const main = require("./database");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const User = require("./schema");
const { PassThrough } = require("node:stream");


const app = express();
app.use(express.json());
//get method


main().then(() => {
    console.log("Database connected successfully");

    app.listen(9000, () => {
        console.log("Server is running on port 9000");
    });


    //post
    app.post("/userData",async (req,res)=>{
        const {name,email,messages,password} = req.body;
        const hashPassword = await bcrypt.hash(password, 10);

        await User.create({name : name , email : email , messages : messages , password : hashPassword})
        .then((data)=>{
            res.send("data gya");

        }).catch((err)=>{
            res.send("data nahi gya"  + err.message);
        })
    })


    //get
    app.get("/getData",async (req,res)=>{
        await User.find({}).then((data)=>{
            res.send(data);
        }).catch((err)=>{
            res.send("data nahi aaya" + err.message);
        })
    })


}).catch((err) => {
    console.log("Database connection failed", err);
});


// app.get("/user", (req, res) => {
//     res.send("user info")
// })


// //post method 
// app.post("/user", (req, res) => {
//     res.send(req.body);
// })

//detlete method



// app.get("/home",(req,res)=>{
//     res.send("this is my home page");
// })

