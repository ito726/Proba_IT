import "./SignUp.css"
import InputSign from "./input/input.jsx"
import nameImage from "../../assets/fullnameIcon.png"
import phoneImage from "../../assets/phone.png"
import lockImage from "../../assets/lock.png"
import mailImage from "../../assets/mail.png"
import { useState } from "react"

export default function SignUpPage(){

	const [remembername, setRememberName] = useState()
	const [rememberphone, setRememberPhone]= useState()
	const [remembermail, setRememberMail] = useState()
	const [rememberpassword, setRememberPassword]= useState()
	const [remembercpassword, setRememberCPassword]= useState()


	const server = 'http://localhost:2134'

	/*async function verifsignup(nume, tele, mail) {
		const requestBody ={
			name: nume,			
			phone: tele,
			email: mail
		}

		const userExist = await fetch(server + '/user-check', {
			method: 'POST',
			headers:{'content-type': 'application/json'},
			body: JSON.stringify(requestBody)
		})

		const data = await userExist.json();
		console.log(userExist);
		return data.exists;
	}
	*/
	async function handlessignup(nume, parola, tele, mail) {
		const requestBody ={
			name: nume,
			parola: parola,				
			phone: tele,
			email: mail
		}

		//const respons = await verifsignup(nume, tele, mail);

		//if(!respons){
			const userInfo = await fetch(server + '/user-post', {
				method: 'POST',
				headers:{'content-type': 'application/json'},
				body: JSON.stringify(requestBody)
			})
		//}

		console.log(userInfo);
	}

	return(
	<div className="signup-container">
		<div className="title-wrapper">
			<p>Pregatit sa devii influencer IT?</p>
		</div>
		<div className="inputs-wrapper">
			<InputSign text={'Full name'} image={nameImage} setThing={setRememberName}></InputSign>
			<InputSign text={'Phone number'} image={phoneImage} setThing={setRememberPhone}></InputSign>
			<InputSign text={'E-mail'} image={mailImage} setThing={setRememberMail}></InputSign>
			<InputSign text={'Password'} image={lockImage} setThing={setRememberPassword}></InputSign>
			<InputSign text={'Confirm Password'} image={lockImage} setThing={setRememberCPassword}></InputSign>
		</div>
		<div className="button-wrapper">
			<button
			onClick={()=>{
				if (rememberpassword == remembercpassword) {
					handlessignup(remembername,rememberpassword,rememberphone,remembermail)
					console.log(remembername, ">>>>", rememberphone, ">>>>", remembermail, ">>>>", rememberpassword, ">>>>", remembercpassword)
				}
				//else
					//<p id='error'>Password doesn't match</p>
				
			}}>
				Sign Up
			</button>
		</div>
	</div>)
}