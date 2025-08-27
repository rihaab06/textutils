import React, { useState } from 'react'

export default function About() {
    const [myStyle, setmyStyle] = useState({
        color: 'black',
        backgroundColor: 'white'
    });   
    const [btntext, setbtntext] = useState('Enable Dark Mode');
    const [btnClass, setBtnClass] = useState('btn btn-dark my-3'); // initial dark button

    const toggleStyle = () => {
        if (myStyle.color === 'white') {
            // Switch to light mode
            setmyStyle({
                color: 'black',
                backgroundColor: 'white'
            });
            setbtntext("Enable Dark Mode");
            setBtnClass("btn btn-dark my-3");
        } else {
            // Switch to dark mode
            setmyStyle({
                color: 'white',
                backgroundColor: 'black',
                // border: "1px solid white"
            });
            setbtntext("Enable Light Mode");
            setBtnClass("btn btn-light my-3");
        }
    }

    return (
        <div className='container' style={myStyle}>
            <h2 className='my-3'>About Us</h2>
            
            <div className="accordion" id="accordionPanelsStayOpenExample" style={myStyle}>
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button 
                            className="accordion-button" 
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target="#panelsStayOpen-collapseOne" 
                            aria-expanded="true" 
                            aria-controls="panelsStayOpen-collapseOne"
                            style={myStyle}
                        >
                            Accordion Item #1
                        </button>
                    </h2>
                    <div id="panelsStayOpen-collapseOne" className="accordion-collapse collapse show">
                        <div className="accordion-body" style={myStyle}>
                            <strong>This is the first item’s accordion body.</strong> 
                            It is shown by default, until the collapse plugin adds 
                            the appropriate classes that we use to style each element.
                        </div>
                    </div>
                </div>

                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button 
                            className="accordion-button collapsed" 
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target="#panelsStayOpen-collapseTwo" 
                            aria-expanded="false" 
                            aria-controls="panelsStayOpen-collapseTwo"
                            style={myStyle}
                        >
                            Accordion Item #2
                        </button>
                    </h2>
                    <div id="panelsStayOpen-collapseTwo" className="accordion-collapse collapse">
                        <div className="accordion-body" style={myStyle}>
                            <strong>This is the second item’s accordion body.</strong> 
                            It is hidden by default, until the collapse plugin adds 
                            the appropriate classes that we use to style each element.
                        </div>
                    </div>
                </div>

                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button 
                            className="accordion-button collapsed" 
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target="#panelsStayOpen-collapseThree" 
                            aria-expanded="false" 
                            aria-controls="panelsStayOpen-collapseThree"
                            style={myStyle}
                        >
                            Accordion Item #3
                        </button>
                    </h2>
                    <div id="panelsStayOpen-collapseThree" className="accordion-collapse collapse">
                        <div className="accordion-body" style={myStyle}>
                            <strong>This is the third item’s accordion body.</strong> 
                            It is hidden by default, until the collapse plugin adds 
                            the appropriate classes that we use to style each element.
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <button 
                    type="button" 
                    className={btnClass} 
                    onClick={toggleStyle}
                >
                    {btntext}
                </button>
            </div>
        </div>
    )
}
