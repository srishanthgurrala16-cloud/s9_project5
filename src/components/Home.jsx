import { Link , useLocation } from "react-router-dom"
import { useState , useEffect} from "react"
import "../components/styles.css"

function Home() {
    const location = useLocation();
    const [message, setMessage] = useState(" ");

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
                <Link to="/contact" state={{ course: message }}>Contact</Link>
                <br></br>
                <h1>This is home page</h1>
            </div>
             <p>I'm belongs to --- {location.state?.course}</p>
             <input
                type="text"
                placeholder="Enter Message"
                style={{width:400,height:100,padding:10,color:"blue",backgroundColor:"yellow",fontSize:20}}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />
             
             
            
        </>
    )
}

export default Home