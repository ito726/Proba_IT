import "./input.css"
import lockImage from "../../../assets/lock.png"
import mailImage from "../../../assets/mail.png"
export default function InputSign(props){

    const {text, image, setThing} = props

    const handleChange = (e) => {
        setThing(e.target.value);
    }

    const text_type = (image == lockImage ? ('password') : ((image == mailImage) ? ('email') : ('text')))

    return(
        <div className="input-wrapper">
            <img src={image}></img>
            <input type={text_type} placeholder={text} onChange={handleChange}></input>
        </div>
    )
}