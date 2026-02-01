import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/feedback', form);
      toast.success("Message Sent!", { theme: "dark" });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      toast.error("Failed to send message", { theme: "dark" });
    }
  };

  return (
    <div className="pt-24 min-h-screen flex justify-center items-center px-4">
      <ToastContainer />
      <div className="glass-card p-8 w-full max-w-lg">
        <h2 className="text-3xl font-orbitron font-bold mb-6 text-center">Contact Us</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" placeholder="Name" required 
            value={form.name} onChange={e => setForm({...form, name: e.target.value})}
            className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-neonPurple outline-none"
          />
          <input 
            type="email" placeholder="Email" required 
            value={form.email} onChange={e => setForm({...form, email: e.target.value})}
            className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-neonPurple outline-none"
          />
          <textarea 
            rows="5" placeholder="Message" required 
            value={form.message} onChange={e => setForm({...form, message: e.target.value})}
            className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-neonPurple outline-none"
          ></textarea>
          <button type="submit" className="w-full bg-neonBlue text-black font-bold py-3 rounded hover:bg-white transition">Send Feedback</button>
        </form>
      </div>
    </div>
  );
};
export default Contact;