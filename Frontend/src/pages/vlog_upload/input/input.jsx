import "./input.css"
export default function InputUpload(props){

    const {text, setThing} = props

    const handleChange = (e) => {
        setThing(e.target.value);
    }

    return(
        <div className="inputUpload-wrapper">
            <input className="inputUpload" type={"text"} placeholder={text} onChange={handleChange}></input>
        </div>
    )
}