import React, { Component } from "react";
import './App.css';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import Services from './Components/Services';

function App(){

  const userData = {
        name:"Pratik",
        email:"Pratik@gmail.com",
        role:"Mern Developer"
    };

    const serviceData = {
      service1 : "Web Development",
      service2 :  "App Development",
      service3 : "UI/UX Design",
    };
  return(
    <>
      <Navbar/>
      <Home/>
      <About
        name={userData.name}
        email={userData.email}
        role={userData.role}
      />
      <Contact/>
      <Services

        service1={serviceData.service1}
        service2={serviceData.service2}
        service3={serviceData.service3}
      
      />
    
    </>
  )

}
export default App;