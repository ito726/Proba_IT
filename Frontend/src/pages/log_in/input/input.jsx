import "./input.css"
import lockImage from "../../../assets/lock.png"
import mailImage from "../../../assets/mail.png"
export default function InputLog(props){

    const {text, image, setThing} = props

    const handleChange = (e) => {
        setThing(e.target.value);
    }

    let text_type = (image == lockImage ? 'password' : 'text') 
    text_type = (image == mailImage ? 'email' : text_type)

    return(
        <div className="input-wrapper">
            <img src={image}></img>
            <input type={text_type} placeholder={text} onChange={handleChange}></input>
        </div>
    )
}