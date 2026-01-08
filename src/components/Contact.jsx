import { Link , useLocation } from "react-router-dom";
import { useState , useEffect} from "react"
import "../components/contact.css";
import profile from "../assets/profile.jpg";


function Contact() {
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
                <nav className="nav">
                    <Link to="/">Main</Link>
                    <Link to="/home" state={{ course: message }}>Home</Link>
                    <Link to="/about" state={{ course: message }}>About</Link>
                    <Link to="/contact" state={{ course: message }}>Contact</Link>
                </nav>

                <h1>This is Contact Page</h1>
            </div>

            <div className="contact-container">
                <div className="contact-card">

                    <div className="photo-section">
                        
                        <img src={profile} alt="profile.jpg" />

                    </div>

                    <div className="info-section">
                         <p>I'm belongs to --- {location.state?.course}</p>
                        <p><span>ID Number:</span> 2500030135</p>
                        <p><span>Name:</span> srishanth</p>
                        <p><span>Phone:</span> 9347457540</p>
                        <p><span>Email:</span> srishanth@gmail.com</p>
                        <p><span>Address:</span> Vijayawada , Andhra Pradesh</p>
                        <p><span>Department:</span> CSE</p>
                        <p><span>College:</span>KL UNIVERSITY</p>
                    </div>
                    {/* Message Box */}
        <div className="contact-card message-card">
          <h2>Send a Message</h2>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
                </div>
            </div>
        </>
    );
}

export default Contact;
