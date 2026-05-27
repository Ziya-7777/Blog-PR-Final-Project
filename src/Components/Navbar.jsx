import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-transparent px-3">
      <div className="container-fluid">
        <Link 
        className="navbar-brand d-flex align-items-center gap-3" 
        to="/">
          <span className="brand-mark">🎀</span>
          <div>
            <strong className='fs-4'>Fashion Couture</strong>
          </div>
        </Link>
        <button 
        className="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navMenu" 
        aria-controls="navMenu" 
        aria-expanded="false" 
        aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div 
        className="collapse navbar-collapse" 
        id="navMenu">
          <ul 
          className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="btn btn-sm btn-outline-accent" to="/">Home</Link>
            </li>
          </ul>

          <div className="d-flex flex-wrap align-items-center gap-2 justify-content-end">
            {user ? (
              <>
                <Link 
                className="btn btn-sm btn-outline-accent" 
                to="/CreateBlog">
                  Create
                  </Link>

                <Link 
                className="btn btn-sm btn-outline-accent" 
                to="/Dashboard">
                  Dashboard
                  </Link>

                <div 
                className="nav-user me-2">
                  Welcome, {user?.name} 💕
                  </div>

                <button 
                className="btn btn-sm btn-accent" 
                onClick={handleLogout}>
                  Logout
                  </button>
              </>
            ) : (
              <>
                <Link 
                className="btn btn-sm btn-outline-accent" 
                to="/Login">
                  Login
                  </Link>
                <Link 
                className="btn btn-sm btn-accent" 
                to="/Register">
                  Register
                  </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
