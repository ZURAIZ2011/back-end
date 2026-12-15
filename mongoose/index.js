import express from "express"
import mongoose from "mongoose"
const app = express()
const port = 3000
app.use(express.json())





mongoose.connect("mongodb+srv://muhammadzuraiz3579_db_user:muhammad3570@zuraiz.lbduwge.mongodb.net/")
.then(() =>
     console.log("MongoDB Connected"))
.catch(() =>
     console.log("MongoDB not connected"));



app.get('/student', (req, res) => {
  res.send('Hello World!')
})


app.post('/createStudent', (req, res) => {
  res.send('Hello World!')
})

app.put('/updateStudent', (req, res) => {
  res.send('Hello World!')
})

app.delete('/deleteStudent', (req, res) => {
  res.send('Hello World!')
})









app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})