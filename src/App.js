import { useState } from "react";

const courses = [
  {
    id: 1,
    name: 'HTML, CSS'
  },
  {
    id: 2,
    name: 'Javascript'
  },
  {
    id: 3,
    name: 'ReactJS'
  }
]


function App() {
  const [checked, setChecked] = useState([])
  const [job, setJob] = useState('')
  const [jobs, setJobs] = useState(() => {
    const storageJobs = JSON.parse(localStorage.getItem('jobs'))
    return storageJobs ?? []
  })

  const handleCheck = (id) => {
    setChecked(prev => {
      const isChecked = checked.includes(id)
      if (isChecked) {
        // Uncheck
        return checked.filter(item => item !== id)
      } else {
        return [...prev, id]
      }
    })
  }

  const handleSubmit = () => {
    console.log({id: checked})
    
  }

  const handleAdd = () => {
    console.log({ job, jobs })
    setJobs(prev => {
      const newJobs = [...prev, job]

      // Save to local storage
      const jsonJobs = JSON.stringify(newJobs)
      localStorage.setItem('jobs', jsonJobs)
      
      return newJobs
    })
    setJob('')
  }


  return (
    <div className="App">
      {
        courses.map(course => (
          <div key={course.id}>
            <input 
              type="checkbox"
              checked={checked.includes(course.id)}
              onChange={() => handleCheck(course.id)}
            />
            {course.name}
          </div>
        )) 
      }
      <button onClick={handleSubmit}>Register</button>

      <div>
        <input
          value={job}
          onChange={e => setJob(e.target.value)}
        />

        <button onClick={handleAdd}>Add</button>
        <ul>
          {
            jobs.map((job, index) => (
              <li key={index}>{job}</li>
            ))
          }
        </ul>
      </div>
    </div>
  );

}

export default App;
