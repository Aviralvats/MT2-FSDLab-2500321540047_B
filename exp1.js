const express = require('express')
const fs=require('node:fs')
const app=express()


PORT=3000
app.get('/',(req,res)=>{
res.send('hello')
})

app.listen(PORT,()=>{
    console.log('server running')
})