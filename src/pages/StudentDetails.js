import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function StudentDetails() {
    const { id } = useParams();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(response => {
                setStudent(response.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to load student details.");
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="page-loader">
                <div className="spinner"></div>
                <p>Loading Student Details...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <p className="error">{error}</p>
                <Link to="/students" className="back-link">⬅ Back to Students</Link>
            </div>
        );
    }

    return (
        <div className="details-card">
            <div className="details-header">
                <h2>{student.name}</h2>
                <p>{student.email}</p>
            </div>

            <div className="details-section">
                <h3>Personal Information</h3>
                <div className="details-row">
                    <span>Username:</span>
                    <span>{student.username}</span>
                </div>
                <div className="details-row">
                    <span>Phone:</span>
                    <span>{student.phone}</span>
                </div>
                <div className="details-row">
                    <span>Website:</span>
                    <span>{student.website}</span>
                </div>
            </div>

            <div className="details-section">
                <h3>Address</h3>
                <div className="details-row">
                    <span>Street:</span>
                    <span>{student.address.street}</span>
                </div>
                <div className="details-row">
                    <span>City:</span>
                    <span>{student.address.city}</span>
                </div>
                <div className="details-row">
                    <span>Zip Code:</span>
                    <span>{student.address.zipcode}</span>
                </div>
            </div>

            <div className="details-section">
                <h3>Company</h3>
                <div className="details-row">
                    <span>Name:</span>
                    <span>{student.company.name}</span>
                </div>
                <div className="details-row">
                    <span>Catch Phrase:</span>
                    <span>{student.company.catchPhrase}</span>
                </div>
            </div>

            <Link to="/students" className="back-link">
                ⬅ Back to Students
            </Link>
        </div>
    );
}

export default StudentDetails;
