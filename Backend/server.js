import express from "express"
import mongoose from "mongoose"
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
    email: String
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



app.listen(PORT, () => {
    console.log("Viata like");
})
