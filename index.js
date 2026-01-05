const express = require("express");
const app=express();

app.get("/",(rep,res)=>{
    res.send("HELLO WORLD");
});
app.listen(3000,()=>{
    console.log("Server running on port 3000");
});