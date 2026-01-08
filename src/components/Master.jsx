import { Link , useLocation } from "react-router-dom"
import { useState , useEffect} from "react"
import "../components/styles.css"

function Master() {
     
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
                <Link to="/" state={{course:"Message"}}>Main</Link>
                <Link to="/home" state={{course:"Message"}}>Home</Link>
                <Link to="/about" state={{course:"Message"}}>About</Link>
                <Link to="/Contact" state={{course:"Message"}}>Contact</Link>
                <br></br>
                <h1>This is the main page u know!!!!</h1>
            </div>
             <p>I'm belongs to --- {location.state?.course}</p>
               
            
        </>
    )
}
export default Master

