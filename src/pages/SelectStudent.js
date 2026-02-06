import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function SelectStudent() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then(res => {
                setStudents(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to load students.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="page-loader">
                <div className="spinner"></div>
                <p>Loading Students...</p>
            </div>
        );
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    return (
        <div className="container">
            <h2>Select a Student</h2>
            <div className="features">
                {students.map(student => (
                    <Link
                        key={student.id}
                        to={`/student/${student.id}`}
                        className="feature-card link-card"
                    >
                        <h3>{student.name}</h3>
                        <p>{student.email}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default SelectStudent;
