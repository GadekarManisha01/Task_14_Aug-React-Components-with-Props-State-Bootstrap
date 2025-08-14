import React, { Component } from 'react';

class Services extends Component {
  render() {
    const { service1, service2, service3 } = this.props.serviceData;

    return (
      <section id="services" className="mt-5">
        <div className="d-flex align-items-center">
      <img src="service.png" alt="home" className="img-fluid " style={{ maxWidth: "30px" } }/>
      <h2 className='ms-2'>Our Services</h2>
      </div>

        <div className="card p-3">
          <p><strong> 1:</strong> {service1}</p>
          <p><strong> 2:</strong> {service2}</p>
          <p><strong> 3:</strong> {service3}</p>
        </div>
      </section>
    );
  }
}

export default Services;
