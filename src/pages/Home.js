import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("Welcome to the Student Info App!");

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="page-loader">
                <div className="spinner"></div>
                <p>Loading Home Page...</p>
            </div>
        );
    }

    return (
        <div className="container">
            <h2>Welcome to the Student Info App</h2>
            <p>
                This application allows you to view and manage student information easily.
            </p>

            <div className="features">
                <Link to="/students" className="feature-card link-card">
                    <h3>View Students</h3>
                    <p>Browse the list of all registered students with their basic information at a glance.</p>
                </Link>

                <Link to="/select-student" className="feature-card link-card">
                    <h3>Student Details</h3>
                    <p>Choose a student and see detailed information, including contact, address, and company info.</p>
                </Link>

                <div className="feature-card">
                    <h3>Interactive & Modern</h3>
                    <p>Experience a smooth interface with interactive buttons, dynamic state updates, and client-side routing.</p>
                </div>
            </div>

            <button onClick={() => setMessage("Button clicked! State updated.")}>
                Click Me
            </button>

            <p className="updated-message">{message}</p>
        </div>
    );
}

export default Home;
