import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Tasks from '../components/Tasks';
import MainLayout from '../layouts/MainLayout';

const Home = () => {

  const authState = useSelector(state => state.authReducer);
  const { isLoggedIn } = authState;

  useEffect(() => {
  document.title = isLoggedIn
    ? `Task Manager | ${authState.user.name}`
    : "Task Manager";
}, [isLoggedIn, authState]);

  return (
    <>
      <MainLayout>

        {!isLoggedIn ? (

          // 🔥 HERO SECTION (FULL SCREEN + DARK THEME)
          <div className='min-h-[calc(100vh-70px)] flex flex-col justify-center items-center 
          bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white text-center px-6'>

            <h1 className='text-4xl md:text-5xl font-bold mb-6 leading-tight'>
              Organize Your Life <br /> Like a Pro 🚀
            </h1>

            <p className='text-lg md:text-xl mb-8 max-w-xl text-gray-300'>
              Manage your daily tasks efficiently and boost your productivity with our smart task manager.
            </p>

            {/* 🔘 Attractive Button */}
            <Link 
              to="/signup"
              className='bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold 
              px-8 py-3 rounded-full shadow-lg hover:scale-105 hover:shadow-xl 
              transition-all duration-300 flex items-center gap-2'
            >
              Get Started
              <i className="fa-solid fa-arrow-right"></i>
            </Link>

          </div>

        ) : (

          // ✅ LOGGED IN UI
          <div className='min-h-[calc(100vh-70px)] bg-gray-50 px-4 md:px-10 py-6'>

            <h1 className='text-2xl font-semibold mb-6 border-b pb-2 text-gray-700'>
              Welcome, <span className='text-purple-600'>{authState.user.name}</span> 👋
            </h1>

            {/* Tasks Container */}
            <div className='bg-white rounded-2xl shadow-md p-4'>
              <Tasks />
            </div>

          </div>

        )}

      </MainLayout>
    </>
  )
}

export default Home