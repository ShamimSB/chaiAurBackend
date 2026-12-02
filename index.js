require("dotenv").config();
const express = require("express");
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/about", (req,res)=>{
  res.send("This is about page")
})

app.get("/contact", (req,res)=>{
  res.send("<h1>This is contact page</h1>")
})

app.get("/youtube", (req,res)=>{
  res.send("https://gemini.google.com/app/1c52922e06d7b41d")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
}) 