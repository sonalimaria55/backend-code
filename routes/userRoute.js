const express=require("express")
const router=express.Router()
const User=require("../models/User.js")

router.post("/create",async(req,res)=>{
    const {name,email,password,mobilenum,address,branch,fathername,fathermobileno,totalmarks}=req.body
    const newUser=new User({
        name,email,password,mobilenum,address,branch,fathername,fathermobileno,totalmarks
    })

    await newUser.save()

    return res.status(201).json({message:"user created"})

})


router.get("/get-users",async(req,res)=>{
    const users=await User.find()
    return res.status(200).json(users)
})



router.put("/update-user/:id",async(req,res)=>{
    const { name,email,password,mobilenum,address,branch,fathername,fathermobileno,totalmarks}=req.body
    console.log(req.params.id)
    const updateUser=await User.findByIdAndUpdate(
        req.params.id,
        {
             name,email,password,mobilenum,address,branch,fathername,fathermobileno,totalmarks
        },
        {
            new:true,runValidators
        }
    )
    if(!updateUser){
        return res.status(400).json({message:"user id not found"})
    }
    return res.status(200).json({message:"user updated successfully"})
    
})

module.exports=router