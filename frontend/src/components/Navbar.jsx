
import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <NavLink className="navbar-brand fw-bold" to="/">
                College Management
            </NavLink>

            <div className="navbar-nav ms-auto">
                <NavLink className="nav-link" to="/">
                    Dashboard
                </NavLink>

                <NavLink className="nav-link" to="/students">
                    Students
                </NavLink>

                <NavLink className="nav-link" to="/faculty">
                    Faculty
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
