import "./VlogUpload.css"
import InputUpload from "./input/input.jsx"
import { useState } from "react"

export default function VlogUploadPage() {

    const [rememberVideoName, setRememberVideoName] = useState()
    const [rememberDescription, setRememberDescription]= useState()

    async function handlessignup(nume, parola, tele, mail) {
		const requestBody ={
			name: nume,
			parola: parola,				
			phone: tele,
			email: mail
		}
			const userInfo = await fetch(server + '/user-post', {
				method: 'POST',
				headers:{'content-type': 'application/json'},
				body: JSON.stringify(requestBody),
            })
		    console.log(userInfo);
    }

    return (
        <div className="upload-container">
            <div className="vlog-upload-wrapper">
                <div className="vlogUpload-link">

                </div>
            </div>
            <div className="vlogInfo-wrapper">
                <InputUpload text={"Video Name"} setThing={rememberVideoName}></InputUpload>
                <InputUpload text={"Description"} setThing={rememberDescription}></InputUpload>
                <button className="buttonUpload" onClick={()=>{
				if (rememberpassword == remembercpassword) {
					handlessignup(remembername,rememberpassword,rememberphone,remembermail)
					console.log(remembername, ">>>>", rememberphone, ">>>>", remembermail, ">>>>", rememberpassword, ">>>>", remembercpassword)
				}}}>Post Vlog</button>
            </div>
        </div>
    )
}