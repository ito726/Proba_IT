import express from "express"
import mongoose, { Schema } from "mongoose"
import cors from "cors"

const app = express();
const PORT = 2134;

app.use(cors())
app.use(express.json())

app.use(cookieSession({
    maxAge: 24 * 60 * 60 * 1000
}));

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
    const userExist = await userModel.findOne({
        name: req.body.name,
        phone: req.body.phone,
        email: req.body.email
    })
    
    if(userExist)
        res.status(200).send({exists:true})
    else
        res.status(200).send({exists:false})
})

const vlogSchema = new mongoose.Schema({
    name: String,
    video: String,
    likes: Number
})

const creatorSchema = new mongoose.Schema({
    idUser: {
        type: Schema.Types.ObjectId,
        ref: 'userSchema',
    },
    idVlog: {
        type: Schema.Types.ObjectId,
        ref: 'vlogSchema',
    }
})


app.post("/creator", (req,res) => {

    console.log(req.body)
    userModel.create({
        id_user: req.body.idUser,
        id_vlog: req.body.idVlog
    });

    res.status(200).send()
})

app.post("/login", async (req, res) => {
    console.log(req.body);
    const user = await userModel.findOne({
        email: req.body.email,
        parola: req.body.parola
    });
    if (user){
        req.session.userId = user._id;
        res.status(200).send({ loggedIn: true, user: user });
    } else{
        res.status(401).send({ loggedIn: false });
    }
})

app.post("/is-logged-in", async (req, res) => {
    if (!req.session || !req.session.userId) {
        res.status(200).send({ loggedIn: false });
        return;
    }

    const user = await userModel.findById(req.session.userId);

    if (user) {
        res.status(200).send({ loggedIn: true, user: user });
    } else {
        req.session = null;
        res.status(200).send({ loggedIn: false });
    }
});


app.listen(PORT, () => {
    console.log("Viata like");
})

