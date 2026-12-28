const express = require('express')
const fs=require('node:fs')
const app=express()


PORT=3000
app.get('/',(req,res)=>{
res.send('express server is running')
})

app.listen(PORT,()=>{
    console.log('server running')
})