import React, { useCallback, useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Loader from './utils/Loader';
import Tooltip from './utils/Tooltip';

const Tasks = () => {

  const authState = useSelector(state => state.authReducer);
  const [tasks, setTasks] = useState([]);
  const [fetchData, { loading }] = useFetch();

  const fetchTasks = useCallback(() => {
    const config = { url: "/tasks", method: "get", headers: { Authorization: authState.token } };
    fetchData(config, { showSuccessToast: false }).then(data => setTasks(data.tasks));
  }, [authState.token, fetchData]);

  useEffect(() => {
    if (!authState.isLoggedIn) return;
    fetchTasks();
  }, [authState.isLoggedIn, fetchTasks]);

  const handleDelete = (id) => {
    const config = { url: `/tasks/${id}`, method: "delete", headers: { Authorization: authState.token } };
    fetchData(config).then(() => fetchTasks());
  }

  return (
    <>
      <div className="mx-auto max-w-3xl py-6 px-2">

        {/* Heading */}
        {tasks.length !== 0 && (
          <h2 className='mb-6 text-2xl font-semibold text-gray-700'>
            Your Tasks <span className='text-purple-600'>({tasks.length})</span>
          </h2>
        )}

        {loading ? (
          <Loader />
        ) : (
          <div>

            {/* EMPTY STATE */}
            {tasks.length === 0 ? (
              <div className='flex flex-col items-center justify-center text-center 
              h-[300px] bg-white rounded-2xl shadow-md'>

                <i className="fa-solid fa-clipboard-list text-4xl text-gray-400 mb-4"></i>

                <p className='text-gray-500 mb-4'>No tasks found</p>

                <Link 
                  to="/tasks/add" 
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 
                  text-white font-medium px-6 py-2 rounded-full shadow-md 
                  hover:scale-105 transition"
                >
                  + Add New Task
                </Link>

              </div>
            ) : (

              /* TASK LIST */
              <div className='flex flex-col gap-5'>
                {tasks.map((task, index) => (
                  <div 
                    key={task._id} 
                    className='relative p-[2px] rounded-2xl 
                    bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500
                    hover:scale-[1.02] transition duration-300'
                  >

                    {/* INNER CARD */}
                    <div className='bg-white rounded-2xl p-5 shadow-md 
                    hover:shadow-xl transition'>

                      {/* TOP BAR */}
                      <div className='flex items-center mb-3'>

                        {/* TASK BADGE */}
                        <span className='bg-purple-100 text-purple-600 
                        px-3 py-1 rounded-full text-sm font-medium'>
                          Task #{index + 1}
                        </span>

                        {/* ACTIONS */}
                        <div className='ml-auto flex gap-4 text-lg'>

                          <Tooltip text={"Edit task"} position={"top"}>
                            <Link 
                              to={`/tasks/${task._id}`} 
                              className='text-green-500 hover:text-green-700 transition'
                            >
                              <i className="fa-solid fa-pen"></i>
                            </Link>
                          </Tooltip>

                          <Tooltip text={"Delete task"} position={"top"}>
                            <span 
                              className='text-red-500 hover:text-red-700 cursor-pointer transition'
                              onClick={() => handleDelete(task._id)}
                            >
                              <i className="fa-solid fa-trash"></i>
                            </span>
                          </Tooltip>

                        </div>
                      </div>

                      {/* DESCRIPTION */}
                      <div className='text-gray-700 whitespace-pre-line leading-relaxed text-[15px]'>
                        {task.description}
                      </div>

                    </div>
                  </div>
                ))}
              </div>

            )}

          </div>
        )}
      </div>
    </>
  )
}

export default Tasks