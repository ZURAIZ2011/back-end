import express from "express"
const app = express()
const port = 3000
app.use(express.json())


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


// // response methods : 
// app.get("/student", (req, res) => {
//   // let std_name = req.params.name
//   // res.send(`student name is   ${std_name}`) 
//   res.json(array)
// })








// app.get("/students/:id" , (req , res) => {
//   let param = req.params.id

//      for(let i = 0 ; i<= array.length - 1 ; i++){
//       let id = array[i].id
//       if(id == param){
//       res.json(array[param]);
    
// }  
// }
// })




// array new method  is find()


// // with id 
// app.get("/worker/:id" , (req , res)   => {

// let params_id = req.params.name

// let std = array.find(function(s){
// return  s.id === params_id
// })
//    return res.json(std)

// })



// // with name 
// app.get("/worker/:name" , (req , res) => {

//   let params_name = req.params.name

//   let std_name = array.find(function(std_name) {

//     return std_name.name === params_name
//   })
//   return res.json(std_name)
// })




app.get("/student" , (req , res) =>{
  res.json(array)
})



// post method 
app.post("/clients" , (req , res) => {
  array.push(req.body)
  res.json(array)
})




// put method 
app.put("/worker/:id" , (req , res) => {
  let params_id = Number(req.params.id)
  let std = array.find(function(s){
    return s.id === params_id
  })
  std.name = req.body.name
  std.age = req.body.age
  std.id = req.body.id

  res.json(array)
})




// PATCH METHOD 
app.patch("/work" , (req , res) => {
  let params_id = Number(req.params.id)
  let std = array.find(function(s){
    return s.id === params_id
  })

})


// delete method 
app.delete("/player/:id" , (req , res) => {
  let param_id = Number(req.params.id)

  array = array.filter(function(s){
    return s.id !== param_id
  })
  res.json(array)
})












// request methods 

// // params 
// app.get('git ', (req, res) => {
//   console.log(req.params.id);


// })



// // method 
// app.get('/about', (req, res) => {
//   console.log(req.method);

// })


// // url   : file name     /contact
// app.get('/contact', (req, res) => {
//   console.log(req.url);
// })


app.listen(port, () => {
  console.log(`server starts on port ${port}`)
})

