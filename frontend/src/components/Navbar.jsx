import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { logout } from '../redux/actions/authActions';

const Navbar = () => {
  const navigate = useNavigate();

  const authState = useSelector(state => state.authReducer);
  const dispatch = useDispatch();
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  }

  const handleLogoutClick = () => {
    dispatch(logout());
    setIsNavbarOpen(false);
  }

  const handleLogoClick = () => {
    setIsNavbarOpen(false);
    window.scrollTo(0, 0);
    navigate('/');
  }

  return (
    <>
      {/* Navbar */}
      <header className='flex justify-between items-center sticky top-0 p-4 
      bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
      text-white shadow-lg backdrop-blur-md z-50'>

        {/* ✅ Logo (Fixed) */}
        <h2 className='uppercase font-bold text-xl tracking-wide hover:scale-105 transition'>
          <button
            type="button"
            onClick={handleLogoClick}
            className="cursor-pointer block text-left"
          >
            Task Manager
          </button>
        </h2>

        {/* Desktop Menu */}
        <ul className='hidden md:flex gap-6 uppercase font-medium items-center'>
          {authState.isLoggedIn ? (
            <>
              <li>
                <Link 
                  to='/tasks/add' 
                  className='flex items-center gap-2 bg-white text-purple-600 px-4 py-2 rounded-full shadow-md hover:bg-purple-100 transition'
                >
                  <i className="fa-solid fa-plus"></i> Add Task
                </Link>
              </li>

              <li 
                className='cursor-pointer px-4 py-2 rounded-full border border-white hover:bg-white hover:text-purple-600 transition'
                onClick={handleLogoutClick}
              >
                Logout
              </li>
            </>
          ) : (
            <li>
              <Link 
                to="/login" 
                className='px-4 py-2 bg-white text-purple-600 rounded-full shadow-md hover:bg-purple-100 transition'
              >
                Login
              </Link>
            </li>
          )}
        </ul>

        {/* Mobile Menu Icon */}
        <span className='md:hidden cursor-pointer text-2xl' onClick={toggleNavbar}>
          <i className="fa-solid fa-bars"></i>
        </span>

        {/* Mobile Sidebar */}
        <div className={`fixed md:hidden right-0 top-0 h-screen w-full sm:w-2/3 
        bg-gradient-to-b from-purple-600 to-indigo-600 text-white 
        transform transition-transform duration-300 ease-in-out 
        ${isNavbarOpen ? 'translate-x-0' : 'translate-x-full'}`}>

          {/* Close Button */}
          <div className='flex'>
            <span 
              className='m-4 ml-auto text-2xl cursor-pointer hover:rotate-90 transition'
              onClick={toggleNavbar}
            >
              <i className="fa-solid fa-xmark"></i>
            </span>
          </div>

          {/* Mobile Links */}
          <ul className='flex flex-col gap-6 uppercase font-medium text-center mt-10'>
            {authState.isLoggedIn ? (
              <>
                <li>
                  <Link 
                    to='/tasks/add' 
                    onClick={() => setIsNavbarOpen(false)}
                    className='block bg-white text-purple-600 py-3 rounded-full mx-6 shadow-md hover:bg-purple-100 transition'
                  >
                    <i className="fa-solid fa-plus"></i> Add Task
                  </Link>
                </li>

                <li 
                  className='py-3 mx-6 border border-white rounded-full hover:bg-white hover:text-purple-600 transition cursor-pointer'
                  onClick={handleLogoutClick}
                >
                  Logout
                </li>
              </>
            ) : (
              <li>
                <Link 
                  to="/login" 
                  onClick={() => setIsNavbarOpen(false)}
                  className='block bg-white text-purple-600 py-3 rounded-full mx-6 shadow-md hover:bg-purple-100 transition'
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>

      </header>
    </>
  )
}

export default Navbar