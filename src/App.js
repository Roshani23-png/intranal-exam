import React, { useState } from 'react';

const LibrarySystem = () => {
  // Pehle se ek do data dikhane ke liye initial state
  const [members, setMembers] = useState([
    { id: 1, name: 'Roshani Mahla', email: 'roshni@example.com', plan: 'Premium' },
    { id: 2, name: 'Jay Patel', email: 'jay.p@example.com', plan: 'Basic' }
  ]);

  const [formData, setFormData] = useState({ name: '', email: '', plan: 'Basic' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMember = {
      id: members.length + 1,
      ...formData
    };
    // Naya data table mein add karne ke liye
    setMembers([...members, newMember]);
    // Form clear karne ke liye
    setFormData({ name: '', email: '', plan: 'Basic' });
  };

  return (
    <div> 
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Library Subscription Form</h2>
      
      {/* Registration Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
        <input 
          type="text" name="name" placeholder="Full Name" 
          value={formData.name} onChange={handleChange} required 
          style={{ marginRight: '10px', padding: '8px' }} 
        />
        <input 
          type="email" name="email" placeholder="Email" 
          value={formData.email} onChange={handleChange} required 
          style={{ marginRight: '10px', padding: '8px' }} 
        />
        <select name="plan" value={formData.plan} onChange={handleChange} style={{ marginRight: '10px', padding: '8px' }}>
          <option value="Basic">Basic</option>
          <option value="Premium">Premium</option>
        </select>
        <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none' }}>
          Add Member
        </button>
      </form>

      {/* Data Table */}
      <h3>Subscription List (Data Set)</h3>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Plan</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
              <td>{member.plan}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
};

export default LibrarySystem;