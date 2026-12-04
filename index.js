import express from "express"
const app = express()
const port = 3000




// obj is treated as data base 

let obj = {
  name: "hamza",
  age: 30,
  course: "web development",
  year: 2026
}

// response methods : 
app.get("/student", (req, res) => {
  // let std_name = req.params.name
  // res.send(`student name is   ${std_name}`) 
  res.json(obj)
})




let array = [
  {
    name: "hamza",
    age: 30, 
    id : 0
  },
  {
    name: "ali",
    age: 20,
    id : 1
  },
  {
    name: "sara",
    age: 10,
    id : 2
  }
]












app.get("/students/:id" , (req , res) => {
  let param = req.params.id
     for(let i = 0 ; i<= array.length - 1 ; i++){
      let id = array[i].id
      if(id == param){
      res.json(array[i]);
    
}  else{
  res.send("error")
}
}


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
  console.log(req.url);
})


app.listen(port, () => {
  console.log(`server starts on port ${port}`)
})

