import { useState, useCallback } from 'react'
import Content from './Content';

// 1. Memo() => Higher Order Component (HOC)
// 2. useCallback()

// issue
// Content không sử dụng lại, nhưng khi count thay đổi Content vẫn bị re-render
// => không cần thiết => cần sử dụng memo
// memo sẽ nhận vào một component và nó check các props của component đó có thay đổi hay không
// nếu không có props nào thay đổi thì nó sẽ không cho re-render

// *** useCallback 
//     - tránh tạo hàm mới không cần thiết
//     - Reference types
//     - React memo()

function App() {
  const [count, setCount] = useState(0)

  const hanleIncrease = useCallback(() => {
    setCount(prevCount => prevCount + 1)
  }, [])

  return (
    <div className="App">
      <Content onIncrease={hanleIncrease}/>
      <h1>{count}</h1>
    </div>
  );
}

export default App;
