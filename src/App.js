import { useState } from 'react';
// import About from './About';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";


function App() {
  const [mode, setmode] = useState('light');
  const [alert, setAlert] = useState(null);
  
  const showAlert = (message,type) =>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout( ()=>{
      setAlert(null);
    },1500);

  }
  
  const toggleMode = () =>{
    if (mode === "light"){
      setmode("dark");
      document.body.style.backgroundColor = "#042743";
      showAlert("  Darkmode Has been enabled","dark")
    }
    else{
      setmode("light");
      document.body.style.backgroundColor = "white";
      showAlert("  LightMode Has been enabled","secondary")

    }
  }
  return (
    <> 


{/* <Router> */}
<Navbar title = 'Textutils' homeText = 'Home' mode={mode} toggleMode={toggleMode}/>
 <Alert alert = {alert}/>
 <TextForm
              showAlert={showAlert}
              heading="Enter the text You want to analyze"
              mode={mode}
            />
 <div className="container my-3"> 
 
      {/* <Routes> */}

        {/* <Route exact path="/about" element={<About />} />
        <Route
          exact path="/"
          element={
            
          }
        />
      </Routes> */}
</div>
    {/* </Router> */}

    </>
 
  );
  
}

export default App;
