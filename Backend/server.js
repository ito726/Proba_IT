import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express();
const PORT = 2134;

app.use(cors())
app.use(express.json())

main().catch(err => console.log(err));

mongoose.connect(/*'mongodb://127.0.0.1:27017/test'*/).then(() =>{
    console.log("Da bine");
}).catch((e) =>{
    console.log(e);
})

const userSchema = new mongoose.Schema({
    name: String,
    parola: String,
})

const userModel = new mongoose.model('users', userSchema);

