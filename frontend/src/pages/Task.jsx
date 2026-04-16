import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Textarea } from '../components/utils/Input';
import Loader from '../components/utils/Loader';
import useFetch from '../hooks/useFetch';
import MainLayout from '../layouts/MainLayout';
import validateManyFields from '../validations';

const Task = () => {

  const authState = useSelector(state => state.authReducer);
  const navigate = useNavigate();
  const [fetchData, { loading }] = useFetch();
  const { taskId } = useParams();

  const mode = taskId === undefined ? "add" : "update";
  const [task, setTask] = useState(null);
  const [formData, setFormData] = useState({
    description: ""
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    document.title = mode === "add" ? "Add task" : "Update Task";
  }, [mode]);

  useEffect(() => {
    if (mode === "update") {
      const config = { url: `/tasks/${taskId}`, method: "get", headers: { Authorization: authState.token } };
      fetchData(config, { showSuccessToast: false }).then((data) => {
        setTask(data.task);
        setFormData({ description: data.task.description });
      });
    }
  }, [mode, authState, taskId, fetchData]);

  const handleChange = e => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    });
  }

  const handleReset = e => {
    e.preventDefault();
    setFormData({
      description: task.description
    });
  }

  const handleSubmit = e => {
    e.preventDefault();
    const errors = validateManyFields("task", formData);
    setFormErrors({});

    if (errors.length > 0) {
      setFormErrors(errors.reduce((total, ob) => ({ ...total, [ob.field]: ob.err }), {}));
      return;
    }

    if (mode === "add") {
      const config = { url: "/tasks", method: "post", data: formData, headers: { Authorization: authState.token } };
      fetchData(config).then(() => navigate("/"));
    } else {
      const config = { url: `/tasks/${taskId}`, method: "put", data: formData, headers: { Authorization: authState.token } };
      fetchData(config).then(() => navigate("/"));
    }
  }

  const fieldError = (field) => (
    <p className={`mt-1 text-pink-500 text-sm ${formErrors[field] ? "block" : "hidden"}`}>
      <i className='mr-2 fa-solid fa-circle-exclamation'></i>
      {formErrors[field]}
    </p>
  )

  return (
    <>
      <MainLayout>

        {/* FULL SCREEN BACKGROUND */}
        <div className='min-h-[calc(100vh-70px)] flex items-center justify-center 
        bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4'>

          {/* FORM CARD */}
          <form className='w-full max-w-2xl bg-white/90 backdrop-blur-md 
          p-8 md:p-10 rounded-2xl shadow-xl'>

            {loading ? (
              <Loader />
            ) : (
              <>
                {/* HEADING */}
                <h2 className='text-2xl font-semibold text-center mb-6 text-gray-700'>
                  {mode === "add" ? "Add New Task 📝" : "Edit Task ✏️"}
                </h2>

                {/* TEXTAREA */}
                <div className="mb-6">
                  <label className='block mb-2 font-medium text-gray-600' htmlFor="description">
                    Task Description
                  </label>

                  <Textarea 
                    name="description" 
                    id="description" 
                    value={formData.description} 
                    placeholder="Write your task here..." 
                    onChange={handleChange} 
                    className='w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition'
                  />

                  {fieldError("description")}
                </div>

                {/* BUTTONS */}
                <div className='flex flex-wrap gap-4 justify-center'>

                  {/* SUBMIT */}
                  <button 
                    onClick={handleSubmit}
                    className='bg-gradient-to-r from-purple-500 to-indigo-500 text-white 
                    px-6 py-2 rounded-full font-medium shadow-md 
                    hover:scale-105 hover:shadow-lg transition'
                  >
                    {mode === "add" ? "Add Task" : "Update Task"}
                  </button>

                  {/* CANCEL */}
                  <button 
                    onClick={() => navigate("/")}
                    className='bg-gray-200 text-gray-700 px-6 py-2 rounded-full 
                    hover:bg-gray-300 transition'
                  >
                    Cancel
                  </button>

                  {/* RESET */}
                  {mode === "update" && (
                    <button 
                      onClick={handleReset}
                      className='bg-gradient-to-r from-blue-500 to-cyan-500 text-white 
                      px-6 py-2 rounded-full shadow-md 
                      hover:scale-105 transition'
                    >
                      Reset
                    </button>
                  )}

                </div>
              </>
            )}

          </form>
        </div>

      </MainLayout>
    </>
  )
}

export default Task