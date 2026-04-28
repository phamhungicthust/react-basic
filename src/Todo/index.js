import { useReducer, useRef } from 'react'
import reducer, { initState } from './reducer'
import { setJob, addJob, removeJob } from './actions'
import logger from './logger'


function TodoApp() {
  const [state, dispatch] = useReducer(logger(reducer), initState)
  const { job, jobs } = state

  const inputRef = useRef()

  const handleSubmit = () => {
    dispatch(addJob(job))
    dispatch(setJob(''))
    inputRef.current.focus()
  }

  const handleRemove = () => {
    dispatch(removeJob(job))
  }

  return (
    <div style={{ padding: "0 20px" }}>
      <div>
        <h3>Todo</h3>
        <input
          ref={inputRef}
          placeholder="Enter todo..."
          value={job}
          onChange={e => dispatch(setJob(e.target.value))}
        />
        <button 
          onClick={handleSubmit}
        >
          Add
        </button>
        <ul>
          {
           jobs.map((job, index) => (
            <li
              key={index}
            >
              {job} 
              <span
                onClick={handleRemove}
              >
              &times;
              </span>
            </li>
          ))
          }
        </ul>
      </div>
    </div>

    
  );
}

export default TodoApp