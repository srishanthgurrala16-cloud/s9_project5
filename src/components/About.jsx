import { Link , useLocation } from "react-router-dom"
import { useState , useEffect} from "react"

import "../components/styles.css"


function About() {
   
    const location = useLocation();
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (location.state?.course) {
            setMessage(location.state.course);
        }
    }, [location.state]);
    return (
        <>
            <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home" state={{ course: message }}>Home</Link>
                <Link to="/about" state={{ course: message }}>About</Link>
                <Link to="/Contact" state={{ course: message }}>Contact</Link>
                <br></br></div>
                <h1>This is the about page u know!!!!</h1> 
                <p>I'm belongs to --- {location.state?.course}</p>
                
            
        </>
    )
}

export default About