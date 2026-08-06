const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const app = express();


app.use(cors());
app.use(express.json());


// Routes

const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);

const boardRoutes=require("./routes/boardRoutes");


app.use("/api/boards",boardRoutes);



mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected Successfully");
})
.catch((err)=>{
    console.log(err.message);
});


app.get("/",(req,res)=>{
    res.send("CollabBoard API Running");
});


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});