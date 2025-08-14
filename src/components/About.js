import React from 'react';

function About({ userData }) {
  return (
    <section id="about" className="mt-5">


  <div className="d-flex align-items-center">
      <img src="info.png" alt="home" className="img-fluid " style={{ maxWidth: "30px" } }/>
      <h2 className='ms-2'>About Me</h2>
      </div>

      
  
      <div className="card p-3">
        <p><strong>Name:</strong> {userData.name}</p>
        <p><strong>Email:</strong> {userData.email}</p>
        <p><strong>Role:</strong> {userData.role}</p>
      </div>
    </section>
  );
}

export default About;
