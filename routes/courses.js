const express=require('express');
const router=express.Router();

const courses = [
{ id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
{ id: 2, name: "Backend", description: "Node.js, Express, MongoDB" }
];

router.get('/',(req,res)=>{
const list = courses.map(c => c.name).join(", ");
  res.send(`Courses: ${list}`);
})
router.get('/:id',(req,res)=>{
   const id=Number(req.params.id);
   console.log(id)
   const courseDetail=courses.find(c => c.id === id);
   if(courseDetail)
   res.send(`Course: ${courseDetail.name},Description: ${courseDetail.description}`);
   else
    res.send('Course not found');
})

module.exports=router;