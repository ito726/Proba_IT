import "./SignUp.css"
import InputSign from "./input/input.jsx"
import nameImage from "../../assets/fullnameIcon.png"
import phoneImage from "../../assets/phone.png"
import lockImage from "../../assets/lock.png"
import mailImage from "../../assets/mail.png"

export default function SignUpPage(){
	return(
	<div className="signup-container">
		<div className="title-wrapper">
			<p>Pregatit sa devii influencer IT?</p>
		</div>
		<div className="inputs-wrapper">
			<InputSign text={'Full name'} image={nameImage}></InputSign>
			<InputSign text={'Phone number'} image={phoneImage}></InputSign>
			<InputSign text={'E-mail'} image={mailImage}></InputSign>
			<InputSign text={'Password'} image={lockImage}></InputSign>
			<InputSign text={'Confirm Password'} image={lockImage}></InputSign>
		</div>
		<div className="button-wrapper">
			<button>
				Sign Up
			</button>
		</div>
	</div>)
}