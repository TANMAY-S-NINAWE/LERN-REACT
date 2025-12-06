import React from 'react'

const App = () => {
  return (
    //  1
    // <div>App</div>       //you can't return the multiple element in the one function if you want to return the multiple element you can write in the single div
    // <h1>hello</h1> //it show the error 
    //use this
    // <div>
    //   <h1>hello</h1>
    //   <h2>bolo bhai kya kaam hai</h2>
    // </div>
    

     //you can  use the multiple div in the  function we us the  fregments in the  function
     //use the multiple div
     <>
     <div>
      <h1>bhi bolti pablic</h1>
      <h2>div 1 complete</h2>
     </div>
     <div>
      <h1>div2 start</h1>
     </div>
     </>

  )

}

export default App