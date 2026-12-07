import "./LogIn.css"
import InputLog from "./input/input.jsx"
import lockImage from "../../assets/lock.png"
import mailImage from "../../assets/mail.png"
import { useState } from "react"

export default function LogInPage(){

	const [remembermail, setRememberMail] = useState()
	const [rememberpassword, setRememberPassword]= useState()


	const server = 'http://localhost:2134'

	async function checkLoggedIn() {
        const userExist = await fetch(server + '/is-logged-in', {
            method: 'POST',
            credentials: 'include',
            headers:{'content-type': 'application/json'}
        })

        const data = await userExist.json();
        console.log(data);
        return data.loggedIn;
    }

    async function verifuser(mail, parola) {
        const requestBody ={
            email: mail,
            parola: parola
        }

        const userExist = await fetch(server + '/login', {
            method: 'POST',
            credentials: 'include',
            headers:{'content-type': 'application/json'},
            body: JSON.stringify(requestBody)
        })
		const data = await userExist.json();
        console.log(userExist);
        return data.loggedIn;
	}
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
				const verif = verifuser(remembermail,rememberpassword);
				if(verif)
					console.log("Gasit. Bravo, ai cont!");
				else
					console.log("Ce cauti aici??!")
				console.log(remembermail, ">>>>", rememberpassword)
			}}>
				Log IN
			</button>
		</div>
	</div>)
}