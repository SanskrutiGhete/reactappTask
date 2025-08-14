import React from 'react'

const About = (props) => {
    
    return (
        <div className="container">
            <div className="row">
                <div className="text-center col-12 ">
                    <h1>About Me </h1>
                    <p>
                        Hi, I’m a passionate and creative individual with a strong interest in web development and design. I love transforming ideas into visually appealing, user-friendly websites that not only look great but also work smoothly.
                    </p>
                </div>
                <div className="card text-center md-5">
                    <h1>Your Name : {props.name}</h1>
                    <h1>Your Mail : {props.email}</h1>
                    <h1>Your Role : {props.role}</h1>
                </div>
            </div>
        </div>


    )
}

export default About