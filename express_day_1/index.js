const express = require('express')
const app = express()

app.get('/',(req,res) => {
    res.send('Welcome to express Day 1')
})

const PORT = 3000
const HOST = "127.0.0.1"


app.listen(PORT, HOST,()=>{
    console.log(`server running on http://${PORT}`);
});