const express=require('express');
const app=express();

const studentRoutes=require('./routes/students');
const courseRoutes=require('./routes/courses');

app.use(express.json()); 

app.get("/", (req, res) => {
  res.send("Welcome to the Student & Course Portal API!");
});
app.use('/students',studentRoutes);
app.use('/courses',courseRoutes);
app.use((req, res) => {
  res.status(404).send("Page not found");
});
const PORT=3000;

app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`)
})