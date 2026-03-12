import React,{useEffect, useState} from 'react'

const App = () => {
  const [counter, setcounter] = useState(0)
  useEffect(function(){
    console.log('useEffect is running')
  },[])

  
  return (
    <div>
      <h1>{counter}</h1>
      <button onClick={()=>{
        setcounter(counter+1)
      }}> increase</button>
      
    </div>
  )
}

export default App
