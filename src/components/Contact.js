import React, { Component } from 'react';

class Contact extends Component {
  state = {
    phone: "123-456-7890",
    address: "Pune, Maharashtra"
  };

  render() {
    return (
      <section id="contact" className="mt-5">

  <div className="d-flex align-items-center">
      <img src="telephone.png" alt="home" className="img-fluid " style={{ maxWidth: "30px" } }/>
      <h2 className='ms-2'>Contact Us</h2>
      </div>

        <div className="card p-3">
          <p><strong>Phone:</strong> {this.state.phone}</p>
          <p><strong>Address:</strong> {this.state.address}</p>
        </div>
      </section>
    );
  }
}

export default Contact;
