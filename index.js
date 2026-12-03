import express from "express"
const app = express()
const port = 3000


app.get('/student', (req, res) => {
   
  
})


app.get('/about', (req, res) => {
  console.log(req.method);
 
})


app.get('/contact', (req, res) => {
   
  console.log( req.url);
  
})


app.listen(port, () => {
  console.log(`server starts on port ${port}`)
})
