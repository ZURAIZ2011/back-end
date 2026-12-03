import express from "express"
const app = express()
const port = 3000




// params 
app.get('/student/:id', (req, res) => {
       console.log(req.params.id);
       
  
})



// method 
app.get('/about', (req, res) => {
  console.log(req.method);
 
})


// url   : file name     /contact
app.get('/contact', (req, res) => {
  console.log( req.url);
})


app.listen(port, () => {
  console.log(`server starts on port ${port}`)
})
