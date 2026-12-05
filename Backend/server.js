import express from "express"
import mongoose, { Schema } from "mongoose"
import cors from "cors"

const app = express();
const PORT = 2134;

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://itopetrescu_db_user:ydDGD9ZxK3FY7EUb@clustervlogit-0.il54fr8.mongodb.net/").then(() =>{
    console.log("da ma daa");
})

const userSchema = new mongoose.Schema({
    name: String,
    parola: String,
    phone: String,
    email: String,
    subs: Number,
    vlogs: Number
})

const userModel = new mongoose.model('users', userSchema);

app.post("/user-post", (req,res) => {

    console.log(req.body)
    userModel.create({
        name: req.body.name,
        parola: req.body.parola,
        phone: req.body.phone,
        email: req.body.email
    });

    res.status(200).send()
})


app.post("/user-check", async (req,res) => {

    console.log(req.body)
    const userExist = await userModel.findOne({name: req.body.name}, {phone: req.body.phone}, {email: req.body.email})
    
    if(userExist)
        res.status(200).send({exists:true})
    else
        res.status(200).send({exists:false})
})


const vlogSchema = new mongoose.Schema({
    name: String,
    creator: String, 
    likes: Number
})

const creatorSchema = new mongoose.Schema({
    idUser: {
        type: Schema.Types.ObjectId,
        ref: 'userSchema'
    }
    idVlog: {
        type: Schema.Types.ObjectId,
        ref: 'vlogSchema'
    }
})

app.listen(PORT, () => {
    console.log("Viata like");
})
