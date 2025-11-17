const http = require('http')

const app = http.createServer((req,res)=>{
    res.end('Hello ...')
})

app.listen(7000,()=>{
    console.log('Server Running')
})