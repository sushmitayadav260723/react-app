// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

// import React from "react";
// function App() {
//   return (
//     <div>
//       <h1>Hello, World!</h1>
//     </div>
//   );
// }

// export default App;

// import Greeting from './Greeting';

// function App() {
//   return (
//     <div>
//       <Greeting name="John" />
//       <Greeting name="Jane" />
//     </div>
//   );
// }

// export default App;
    
    import React,{ useState } from "react";
   function Counter(){
    const[count,setCount] = useState(0);

    const handleReset =() =>{
      setCount(0);
    };
    return (
     <div>
       <h2>Count:{count}</h2>
       <button onClick={() => setCount(count +1)}>Increase</button>
       <button onClick={() =>{
        if (count >0){
          setCount(count -1);
        }
      }}>Decrease</button>
  <button onClick= {handleReset}>Reset</button>
  
     </div>
    );
    }
   export default Counter;
  
  
  

