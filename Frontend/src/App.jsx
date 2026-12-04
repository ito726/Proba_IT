import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import MainPage from './pages/main_page/MainPage.jsx'
import imgLogo from './assets/logo.svg'
import turtleImg from './assets/turtle_glasses.png'
import VlogsImg from './assets/VLOGS.png'
//import LogInPage from './pages/log_in/LogIn.jsx'

/*<div className='navbar-container'>
				<button>A</button>
				<button>B</button>
				<button>C</button>
			</div>*/

function App() {
	const [count, setCount] = useState(0)

	return (
		<div>
			
			<div className='container'>
				<div className='logo-wrapper'>
					<img src={imgLogo} className='logo-image'></img>
					<img src={VlogsImg}></img>
				</div>
				<SignUpPage></SignUpPage>
				<img src={turtleImg} id='turtle1'></img>
			</div>
		</div>
	)
}

export default App
