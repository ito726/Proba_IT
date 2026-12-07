import "./Home.css"
import imgLogo from '../../assets/logo.svg'
import VlogsImg from '../../assets/VLOGS.png'
export default function HomePage(){

    return (
    <div className="homePage-container">
        <div className='logo-wrapper'>
            <img src={imgLogo} className='logo-image'></img>
            <img src={VlogsImg} className='vlogs-image'></img>
        </div>
        <div className="title-container">
            <div className="title-main">
                <h3>Bine ai venit la platforma de vloguri a departamentului de IT!</h3>
            </div>
        </div>
    </div>
    )
}