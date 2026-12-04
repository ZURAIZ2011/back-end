import express from "express"
const app = express()
const port = 3000




// obj is treated as data base 
let obj = {
  name : "hamza" ,
  age : 30  ,
  course : "web development"  ,
   year : 2026
}




// response methods : 
app.get("/student" , (req , res)=>{
    // let std_name = req.params.name
    // res.send(`student name is   ${std_name}`) 

    res.json(obj)
})



















// params 
app.get('git ', (req, res) => {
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

