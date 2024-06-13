import React from 'react';

function Welcome() {
  const formData = JSON.parse(localStorage.getItem('formData')) || {};

  return (
    <div className='container'>
      <h2>Registration Successful</h2>
      <p>Welcome, {formData.username} {formData.surname}!</p>
    </div>
  );
}

export default Welcome;
