import { useState, useEffect } from 'react';

// 1. useEffect(callback)
//    - gọi callback mỗi khi component re-render
//    - gọi callback sau khi component thêm element vào DOM


// 2. useEffect(callback, [])
//    - chỉ gọi callback 1 lần khi component mounted.


// 3. useEffect(callback, [deps])
//    - Callback sẽ được gọi lại mỗi khi dependency thay đổi

// ------------------------------------------------------------

// 1. Callback luôn được gọi sau khi component mounted
// 2. Cleanup function luôn được gọi trước khi component unmounted 
// 3. Cleanup function luôn được gọi trước khi callback được gọi (trừ lần mounted)

const tabs = ['posts', 'comments', 'albums']

const lessons = [
  {
    id: 1,
    name: 'ReactJS là gì? Tại sao nên học ReactJS'
  },
  {
    id: 2,
    name: 'SPA/MPA là gì?'
  },
  {
    id: 3,
    name: 'Arrow function'
  }
]

function Content() {
  const [title, setTitle] = useState('')
  const [posts, setPosts] = useState([])
  const [type, setType] = useState('posts')
  const [showGoToTop, setShowGoToTop] = useState(true)
  const [width, setWidth] = useState(window.innerWidth)
  const [countdown, setCountdown] = useState(180)
  const [avatar, setAvatar] = useState()
  const [lessonId, setLessonId] = useState(1)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/${type}`)
      .then(res => res.json())
      .then(posts => {
        setPosts(posts)
      })
  }, [type])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 200) {
        setShowGoToTop(true)
      } else {
        setShowGoToTop(false)
      }
    }
    window.addEventListener('scroll', handleScroll)

    // Clean up function
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth)
    }
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])
  
  useEffect(() => {
    const timeId = setInterval(() => {
      setCountdown(prevState => prevState - 1)
    }, 1000)

    return () => clearInterval(timeId)
  }, [])

  useEffect(() => {
    return () => {
      avatar && URL.revokeObjectURL(avatar.preview)
    }
  }, [avatar])

  useEffect(() => {
    const handleComment = ({ detail }) => {
      console.log(detail)
    }

    window.addEventListener(`lesson-${lessonId}`, handleComment)

    return () => {
      window.removeEventListener(`lesson-${lessonId}`, handleComment)
    }
  },[lessonId])

  const handlePreviewAvatar = (e) => {
    const file = e.target.files[0]

    file.preview = URL.createObjectURL(file)

    setAvatar(file)
  }

  return (
    <div>
      <div>
        <ul>
          {
            lessons.map(lesson => (
              <li
                key={lesson.id}
                style={{
                  color: lessonId === lesson.id ? 'red' : '#333'
                }}
                onClick={() => setLessonId(lesson.id)}
              >
                {lesson.name}
              </li>
            ))
          }
        </ul>
      </div>
      <input
        type="file"
        onChange={handlePreviewAvatar}
      />
      {
        avatar && (
          <img
            src={avatar.preview}
            alt=""
            width="80%"
          />
        )
      }
      <h1>{countdown}</h1>
      <h1>Width: {width}</h1>
      {
        tabs.map(tab => (
          <button 
            key={tab}
            style={type === tab ? {
              color: '#fff',
              backgroundColor: '#333'
            }: {}}
            onClick={() => setType(tab)}
          >
            {tab}
          </button>
        ))
      }

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <ul>
         {
         posts.map(post => (
           <li key={post.id}>{post.title || post.name}</li>
         ))
         }
      </ul>
      {
        showGoToTop && (
          <button
            style={{
              position: 'fixed',
              right: 20,
              bottom: 20
            }}
          >
            Go to Top
          </button>
        )
      }



    </div>
  )
}

export default Content