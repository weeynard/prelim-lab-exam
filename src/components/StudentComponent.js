import { Link } from "react-router-dom";

function StudentComponent({ id, name, course, year }) {
    return (
        <div className="student-card">
            <h3>
                <Link
                    to={`/students/${id}`}
                    className="student-link"
                >
                    {name}
                </Link>
            </h3>
            <p>Course: {course}</p>
            <p>Year: {year}</p>
        </div>
    );
}

export default StudentComponent;
