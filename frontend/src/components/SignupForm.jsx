import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import validateManyFields from '../validations';
import Input from './utils/Input';
import Loader from './utils/Loader';

const SignupForm = () => {

  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [fetchData, { loading }] = useFetch();
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    });
  }

  const handleSubmit = e => {
    e.preventDefault();
    const errors = validateManyFields("signup", formData);
    setFormErrors({});

    if (errors.length > 0) {
      setFormErrors(errors.reduce((total, ob) => ({ ...total, [ob.field]: ob.err }), {}));
      return;
    }

    const config = { url: "/auth/signup", method: "post", data: formData };
    fetchData(config).then(() => {
      navigate("/login");
    });
  }

  const fieldError = (field) => (
    <p className={`mt-1 text-pink-500 text-sm ${formErrors[field] ? "block" : "hidden"}`}>
      <i className='mr-2 fa-solid fa-circle-exclamation'></i>
      {formErrors[field]}
    </p>
  )

  return (
    <>
      {/* FULL SCREEN BACKGROUND */}
      <div className='min-h-[calc(100vh-70px)] flex items-center justify-center 
      bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4'>

        {/* GLASS CARD */}
        <form className='w-full max-w-md bg-white/90 backdrop-blur-md 
        p-8 md:p-10 rounded-2xl shadow-xl'>

          {loading ? (
            <Loader />
          ) : (
            <>
              {/* HEADING */}
              <h2 className='text-2xl font-semibold text-center mb-6 text-gray-700'>
                Create Account 🚀
              </h2>

              <p className='text-center text-gray-500 mb-6'>
                Join now and start managing your tasks
              </p>

              {/* NAME */}
              <div className="mb-5">
                <label className="block mb-2 text-gray-600 font-medium">
                  Name
                </label>

                <Input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  placeholder="Your name" 
                  onChange={handleChange}
                  className='w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition'
                />

                {fieldError("name")}
              </div>

              {/* EMAIL */}
              <div className="mb-5">
                <label className="block mb-2 text-gray-600 font-medium">
                  Email
                </label>

                <Input 
                  type="text" 
                  name="email" 
                  value={formData.email} 
                  placeholder="youremail@domain.com" 
                  onChange={handleChange}
                  className='w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition'
                />

                {fieldError("email")}
              </div>

              {/* PASSWORD */}
              <div className="mb-6">
                <label className="block mb-2 text-gray-600 font-medium">
                  Password
                </label>

                <Input 
                  type="password" 
                  name="password" 
                  value={formData.password} 
                  placeholder="Create a strong password" 
                  onChange={handleChange}
                  className='w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition'
                />

                {fieldError("password")}
              </div>

              {/* BUTTON */}
              <button 
                onClick={handleSubmit}
                className='w-full bg-gradient-to-r from-purple-500 to-indigo-500 
                text-white py-3 rounded-full font-medium shadow-md 
                hover:scale-105 hover:shadow-lg transition-all duration-300'
              >
                Sign Up
              </button>

              {/* LOGIN LINK */}
              <div className='mt-6 text-center text-gray-600'>
                Already have an account?{" "}
                <Link 
                  to="/login" 
                  className='text-purple-600 font-medium hover:underline'
                >
                  Login
                </Link>
              </div>

            </>
          )}

        </form>
      </div>
    </>
  )
}

export default SignupForm