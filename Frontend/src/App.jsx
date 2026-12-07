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
import VlogUploadPage from './pages/vlog_upload/VlogUpload.jsx'
import VlogWatchPage from './pages/vlog_watch/vlogWatch.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Work_In_Progress_Page from './pages/WorkInProgress/Work_In_Progress.jsx';
/*<div className='navbar-container'>
				<button>A</button>
				<button>B</button>
				<button>C</button>
			</div>*/

function App() {
	const [count, setCount] = useState(0)


	return (
	<div className='page'>
		<Routes>
		<Route path="/" element={<HomePage />} />
        <Route path="/SignUp" element={<SignUpPage />} />
        <Route path="/Register" element={<LogInPage />} />
        <Route path="/Search" element={<Work_In_Progress_Page />} />
      	</Routes>
		
			<nav className='navbar-container'>
				<div className='nav-left'>
					<img src={imgLogoNav} className='logo-nav'></img>
					<img src={VlogsImgNav} className='logo-nav'></img>
				</div>
				<div className='nav-right'>
					<Link to="/Search" className='button-nav'>Search</Link>
					<Link to="/SignUp" className='button-nav'>Sign Up</Link>
					<Link to="/Register" className='button-nav'>Register</Link>
				</div>
			</nav>
			<div className='container'>
				<img src={turtleImg} id='turtle1'></img>
				<img src={eating} id='mancare'></img>
				<img src={restanta} id='restanta'></img>
				<img src={selfie} id='poza'></img>
				<img src={talking} id='people'></img>
			</div>
	</div>
	
	)
}

export default App
