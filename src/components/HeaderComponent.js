import { Link } from "react-router-dom";

function HeaderComponent() {
    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/students">Students</Link>
        </nav>
    );
}

export default HeaderComponent;
