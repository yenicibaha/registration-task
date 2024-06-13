import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Welcome from './welcome';
import './App.css';  

function Home() {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    username: '',
    surname: '',
    email: '',
    password: '',
    date: '',
    profilepicture: null
  });
  const [isFormSubmitted, setIsFormSubmitted] = React.useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      setFormData({
        ...formData,
        profilepicture: event.target.result,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('formData', JSON.stringify(formData));
    setIsFormSubmitted(true);
    navigate('/welcome');
  };

  const handleClearData = () => {
    localStorage.removeItem('formData');
    setFormData({
      username: '',
      surname: '',
      email: '',
      password: '',
      date: '',
      profilepicture: null
    });
  };

  return (
    <div className='container'>
      {!isFormSubmitted && (
        <div className='form'>
          <form onSubmit={handleSubmit}>
            <h4>UserName</h4>
            <input type='text' id='username' value={formData.username} onChange={handleChange} name='username' required />
            <br />

            <h4>SureName</h4>
            <input type='text' id='surname' value={formData.surname} onChange={handleChange} name='surname' required />
            <br />

            <h4>Email</h4>
            <input type='email' id='email' value={formData.email} onChange={handleChange} name='email' required />
            <br />

            <h4>Password</h4>
            <input type='password' id='password' value={formData.password} onChange={handleChange} name='password' required minLength='8' />
            <br />

            <h4>Birthday</h4>
            <input type='date' id='date' value={formData.date} onChange={handleChange} name='date' required />
            <br />

            <h4>Profile Picture</h4>
            <input type='file' id='profilepicture' onChange={handleFileChange} name='profilepicture' accept="image/*" required />
            {formData.profilepicture && (
              <img src={formData.profilepicture} alt="Profile" />
            )}
            <br />
            <button className='button' type="submit">Send</button>
          </form>

          <button className='clear-button' onClick={handleClearData}>Clear</button>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
