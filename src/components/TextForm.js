import React, {useState} from 'react'
export default function TextForm(props) {
    const handleUPClick = ()=> {
        console.log(" Upper case is clicked");
        setText(text.toUpperCase());
        props.showAlert(" Converted to UPPERCASE","primary")
        
      } 
      const handleLowClick = ()=> {
        console.log("lower case is clicked");
        setText(text.toLowerCase());
        props.showAlert(" Converted to lowercase","info")
        
      } 
      const clearClick = ()=> {
        console.log("text cleared");
        setText("");
        props.showAlert(" Text Cleared","danger")
      }  
      const handleCopy = ()=> {
        navigator.clipboard.writeText(text);
        console.log("Copied text:", text);
        props.showAlert(" Text copied","success")
      }   
      const handleExtraSpaces = ()=> {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
        props.showAlert(" Extra Spaces Removed","secondary")
    } 
    const handleOnChange = (event)=> {
        console.log("Onchange");
        setText(event.target.value);
    }
    
    const [text, setText] = useState('');
    return (
        <>
        <div className="container " style={{color:props.mode === 'dark' ? 'white' : 'black'}}>
    <h1>{props.heading} </h1>
         <div className="mb-3">
        <textarea 
          className="form-control" 
          id="mybox" 
          rows="8"
          value= {text}
          placeholder='Enter text here'
          onChange={handleOnChange}
          style={{backgroundColor:props.mode === 'dark' ? '#253041' : 'white',color:props.mode === 'dark' ? 'white' : 'black'}}
        ></textarea>
      </div>
<button type="button" className="btn btn-primary mx-2" onClick={handleUPClick}>Convert UPPERCASE</button>
<button type="button" className="btn btn-info mx-2" onClick={handleLowClick}>Convert lowercase</button>
<button type="button" className="btn btn-danger mx-2" onClick={clearClick}>Clear Text</button>
<button type="button" className="btn btn-success mx-2" onClick={handleCopy}>Copy Text</button>
<button type="button" className="btn btn-secondary mx-2" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
</div>
<div className="container my-3" style={{color:props.mode === 'dark' ? 'white' : 'black'}}>
  <h1>Your text summary</h1>
  <p>{text.split(" ").length} words and {text.length} characters</p>
  <p>{ 0.008* text.split(" ").length} Minutes Read</p>
  <h2>Preview</h2>
  <p>{text.length>0?text:"Enter something to priview it here"}</p>
</div>
      </>
    
  )
}
