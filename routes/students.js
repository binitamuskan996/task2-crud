const express=require('express');
const router=express.Router();

const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];
router.get('/',(req,res)=>{
const list = students.map(s => s.name).join(", ");
  res.send(`Students: ${list}`);
})
router.get('/:id',(req,res)=>{
   const id=Number(req.params.id);
   console.log(id)
   const studentDetail=students.find(s => s.id === id);
   if(studentDetail)
   res.send(`Student: ${studentDetail.name}`);
   else
    res.send('Student not found');
})
module.exports=router;