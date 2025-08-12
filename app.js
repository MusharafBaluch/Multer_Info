require("dotenv").config();
const express = require("express");
const app = express();
const multer = require("multer");
const path = require("path");


// storage configuration 

const storage = multer.diskStorage({
    destination : (req , file , cb)=>{  // uploaded file storage location 
        // cb with null value means no error
        cb(null , "./uploads");
    },
    filename : (req , file  , cb)=>{
        cb(null , Date.now + "-" + file.originalname) // filename with be in milliseconds time the file is uploaded with its original name so no overwritng different files
    }
})

// upload configuration 

const upload = multer({storage : storage});

// for single file with field name myfile in form 

app.post("/upload-file" , upload.single("myfile") , (req , res)=>{
    res.status(200).json({
        file : req.file ,
        body : req.body 
    })
})

// for multiple files with the fieldname phottos with maxcount of 3 . photos greater than 3 multer will throw an error
app.post("/upload-array" , upload.array(["photos" , 3]) , (req , res)=>{
    res.send({
        file : req.files ,
        body : req.body
    })
})

// for multiple fields 
app.post("/upload-fields" , upload.fields([{
    name : "Photos" , maxcount : 3 ,
    name : "myfile" , maxcount : 3
}]) , (req , res)=>{
    console.log("Files details : " , req.files )
    console.log(req.body);
    res.send("Files uploaded successfully");
})

// for no files uploaded 

app.post("/upload-none" , upload.none() , (req , res)=>{
    console.log("No files are uploaded");
    res.send("No files are uploaded")
})


// for any types of files uploaded  avoid using it accepts any kind of file 

app.post("/upload-any" , upload.any() , (req , res)=>{
    console.log("Any kind of file will be accepted");
    res.send({
        file : req.files ,
        body : req.body
    })
})

// in memory(RAM) storage configuration 

// const storageRam = multer.memoryStorage();

// upload configuration with fileSize limit

// const uploadRam = multer({storage : storageRam , limits :{fileSize : 5*1024*1024} ,
//      fileFilter:(req , file , cb)=>{
//         if(file.mimetype.startsWith("/images")) cb(null , true)
//         else{
//             cb(new Error ('Only Images Allowed') , false)
//         }    
//      }
// })


const port = process.env.PORT || 5000 ;


app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})

