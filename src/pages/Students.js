import { useEffect, useState } from "react";
import axios from "axios";
import StudentComponent from "../components/StudentComponent";

function Students() {
    const [pageLoading, setPageLoading] = useState(true);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setPageLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                setStudents(response.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to load student data.");
                setLoading(false);
            });
    }, []);

    if (pageLoading) {
        return (
            <div className="page-loader">
                <div className="spinner"></div>
                <p>Loading Students Page...</p>
            </div>
        );
    }

    return (
        <div className="container">
            <h2>Students Page</h2>

            {loading && <p className="loading">Fetching student data...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && !error &&
                students.map(student => (
                    <StudentComponent
                        key={student.id}
                        id={student.id}
                        name={student.name}
                        course="BS Information Technology"
                        year="3rd Year"
                    />
                ))
            }
        </div>
    );
}

export default Students;
