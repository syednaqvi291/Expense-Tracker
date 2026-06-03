import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isSignup ? 'signup' : 'login';
    const payload = isSignup ? { name, email, password } : { email, password };

    try {
      const res = await axios.post(`http://localhost:5000/api/transactions/${url}`, payload);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
      window.location.reload(); // Refresh state for security
    } catch (err) {
      alert(err.response?.data?.error || 'Authentication Failed');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{isSignup ? 'Create New Account' : 'Sign In to Account'}</h2>
        <p>{isSignup ? 'Register to manage your custom wallet' : 'Access your personal wealth and analytical tracker'}</p>
        
        {isSignup && (
          <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
        )}
        
        <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">{isSignup ? 'Register & Start' : 'Login Now'}</button>
        
        <p style={{ marginTop: '15px', textAlign: 'center', cursor: 'pointer', color: '#2563eb' }} onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
        </p>
      </form>
    </div>
  );
}

export default Login;