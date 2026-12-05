import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import imgLogo from './assets/logo.svg'
import turtleImg from './assets/turtle_glasses.png'
import VlogsImg from './assets/VLOGS.png'
import HomePage from './pages/home_page/Home.jsx'
import talking from './assets/Layer_1.png'
import eating from './assets/distractie.png'
import selfie from './assets/Group.png'
import imgLogoNav from './assets/logo-w.png'
import VlogsImgNav from './assets/vlog.png'
import restanta from './assets/Algaed.png'
import LogInPage from './pages/log_in/LogIn.jsx'
import ProfilePage from './pages/profile/Profile.jsx'

/*<div className='navbar-container'>
				<button>A</button>
				<button>B</button>
				<button>C</button>
			</div>*/

function App() {
	const [count, setCount] = useState(0)

	return (
		<div className='page'>
			<div className='navbar-container'>
				<div className='nav-left'>
					<img src={imgLogoNav} className='logo-nav'></img>
					<img src={VlogsImgNav} className='logo-nav'></img>
				</div>
				<div className='nav-right'>
					<button className='button-nav'>Search</button>
					<button className='button-nav'>Sign Up</button>
					<button className='button-nav'>Register</button>
				</div>
			</div>
			<div className='container'>
				<div className='logo-wrapper'>
					<img src={imgLogo} className='logo-image'></img>
					<img src={VlogsImg} className='vlogs-image'></img>
				</div>
				<img src={turtleImg} id='turtle1'></img>
				<img src={eating} id='mancare'></img>
				<img src={restanta} id='restanta'></img>
				<img src={selfie} id='poza'></img>
				<img src={talking} id='people'></img>
				<ProfilePage></ProfilePage>
			</div>
		</div>
	)
}

export default App
