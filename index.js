const express = require('express');
const mongoose = require("mongoose");
require('dotenv').config();
const app = express();

// Middleware
app.use(express.json());  // VERY IMPORTANT ✔
//Connection
mongoose.connect(process.env.url)
    .then(() => console.log("DB connected"))
    .catch((err) => console.log(err))

//Schema -Define the structure
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    jobTitle: {
        type: String,
    }
})

const User = mongoose.model("user", userSchema);
//Routes
app.get('/', (req, res) => {
    res.send('Hello, MongoDB Setup!');
})
app.get("/users",async (req,res)=>{
    let users=await User.find()
    return res.send(users)
})
app.get("/users/:id",async (req,res)=>{
    let user=await User.findById(req.params.id);
    return res.send(user)
})
app.post("/users", async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).send(user);
    } catch (err) {
        res.status(400).send(err);
    }
});

app.patch("/users/:id",async(req,res)=>{
    await User.findByIdAndUpdate(req.params.id,{firstName:"changed"});
    res.status(201).send({status:"Success"})
})

app.put("/users/:id",async(req,res)=>{
    let user=await User.findByIdAndUpdate(req.params.id,
        req.body,
        {new :true}
    )
    return res.json(user)
})
app.delete("/users/:id",async (req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    return res.send({message:"User Deleted"})
})
// async function connectDB() {
//     try {
//         await mongoose.connect(
//             "mongodb+srv://rishirajbhowmik5:P2IJzqtztgLLhvjP@cluster0.darue.mongodb.net/?appName=Cluster0"
//         );
//         console.log("Connected to MongoDB Atlas");
//     } catch (err) {
//         console.error("Mongo connection error", err);
//     }
// }

//connectDB();

app.listen(process.env.PORT, () => {
    console.log('Server is running on port 3000');
})


//npm install mongodb
//mongodb+srv://rishirajbhowmik5:P2IJzqtztgLLhvjP@cluster0.darue.mongodb.net/?appName=Cluster0
// PORT=3000
// DB_URL=mongodb+srv://rishirajbhowmik5:P2IJzqtztgLLhvjP@cluster0.darue.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
