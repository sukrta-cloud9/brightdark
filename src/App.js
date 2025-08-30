import React, {useState} from "react";
import './App.css';

function App() {

      const [darkTheme, setdarkTheme] = useState(false);
      const toggleTheme = () =>
         {
           setdarkTheme(!darkTheme);
        }

      
  

  return (

    <div className={darkTheme ? "app dark" :"app bright"}>
    <button className = "btn" onClick ={toggleTheme}>
    switch Theme
    </button>
    <h1>
      {darkTheme ? "Dark Mode":"bright Mode"} 
   </h1>
  </div>
  );
}
export default App;
