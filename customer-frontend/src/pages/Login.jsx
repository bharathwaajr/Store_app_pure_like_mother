import { useState } from 'react';
import { login, saveUser } from '../services/authService';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(formData);
      saveUser(res.data);
      navigate('/');
    } catch (error) {
      alert('Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4">
      <h2 className="text-2xl mb-4">Login</h2>
      <input type="email" name="email" placeholder="Email" required onChange={handleChange} className="w-full p-2 mb-3 border" />
      <input type="password" name="password" placeholder="Password" required onChange={handleChange} className="w-full p-2 mb-3 border" />
      <button type="submit" className="bg-green-700 text-white p-2 rounded">Login</button>
    </form>
  );
}
