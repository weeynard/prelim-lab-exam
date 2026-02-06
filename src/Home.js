import { useState } from "react";

function Home() {
    const [message, setMessage] = useState("Welcome to the Student Info App!");

    return (
        <div className="container">
            <h2>Home Page</h2>
            <p>{message}</p>

            <button onClick={() => setMessage("Button clicked! State updated.")}>
                Click Me
            </button>
        </div>
    );
}

export default Home;
