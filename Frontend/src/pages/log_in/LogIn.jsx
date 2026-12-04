import "./LogIn.css"
import InputLog from "./input/input.jsx"
import lockImage from "../../assets/lock.png"
import mailImage from "../../assets/mail.png"
import { useState } from "react"

export default function LogInPage(){

	const [remembermail, setRememberMail] = useState()
	const [rememberpassword, setRememberPassword]= useState()
	return(
	<div className="login-container">
		<div className="title-wrapper">
			<p>Bine ai revenit influencer IT!</p>
		</div>
		<div className="inputs-wrapper">
			<InputLog text={'E-mail'} image={mailImage} setThing={setRememberMail}></InputLog>
			<InputLog text={'Password'} image={lockImage} setThing={setRememberPassword}></InputLog>
		</div>
		<div className="button-wrapper">
			<button
			onClick={()=>{
				console.log(remembermail, ">>>>", rememberpassword, ">>>>")
			}}>
				Log IN
			</button>
		</div>
	</div>)
}