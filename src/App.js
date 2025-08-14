import React from 'react';
import NavbarComponent from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Services from './components/Services';

function App() {
  const userData = {
    name: "Manisha Gadekar",
    email: "Manisha@gmail.com",
    role: "MERN Developer"
  };

  const serviceData = {
    service1: "Web Development",
    service2: "App Development",
    service3: "UI/UX Design"
  };

  return (
    <>
      <NavbarComponent />
      <div className="container mt-4">
        <Home />
        <About userData={userData} />
        <Contact />
        <Services serviceData={serviceData} />
      </div>
    </>
  );
}

export default App;
