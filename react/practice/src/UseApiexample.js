import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://92.205.109.210:8116/item';

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: '',
    price: '',
    quantity: '',   
    image: '' 
  });
  const [editingId, setEditingId] = useState(null);


  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/getall`);
      setItems(res.data.data);
    } catch (error) {
      console.error('Error fetching items', error);
    }
  };

  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

 
  const createItem = async () => {
    try {
      const payload = {
        name: form.name,
        price: Number(form.price),
        quantity: Number(form.quantity),
        image: form.image,
      };
      await axios.post(`${API_BASE}/create`, payload);
      fetchItems();
      setForm({ name: '', price: '', quantity: '', image: '' });
    } catch (error) {
      console.error('Error creating item', error);
    }
  };

  
  const deleteItem = async (id) => {
    try {
      await axios.delete(`${API_BASE}/deletebyId/${id}`);
      fetchItems();
    } catch (error) {
      console.error('Error deleting item', error);
    }
  };

  
  const startEdit = (item) => {
    setEditingId(item._id);
    setForm({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    });
  };

  
  const updateItem = async () => {
    try {
      const payload = {
        name: form.name,
        price: Number(form.price),
        quantity: Number(form.quantity),
        image: form.image,
      };
      await axios.put(`${API_BASE}/update/${editingId}`, payload);
      fetchItems();
      setEditingId(null);
      setForm({ name: '', price: '', quantity: '', image: '' });
    } catch (error) {
      console.error('Error updating item', error);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto' }}>
      <h2>{editingId ? 'Edit Item' : 'Create Item'}</h2>
      <input
        placeholder="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        placeholder="Price"
        name="price"
        type="number"       
        value={form.price}
        onChange={handleChange}
      />
      <input
        placeholder="Quantity"
        name="quantity"
        type="number"
        value={form.quantity}
        onChange={handleChange}
      />
      <input
        placeholder="Image URL"
        name="image"
        value={form.image}
        onChange={handleChange}
      />
      {editingId ? (
        <>
          <button onClick={updateItem}>Update</button>
          <button onClick={() => { setEditingId(null); setForm({ name: '', price: '', quantity: '', image: '' }); }}>Cancel</button>
        </>
      ) : (
        <button onClick={createItem}>Create</button>
      )}

      <h2>Items</h2>
      <div>
        {items.map(item => (
          <div key={item._id} style={{ border: '1px solid gray', padding: 10, marginBottom: 10 }}>
            <h3>{item.name}</h3>
            <p>Price: {item.price}</p>
            <p>Quantity: {item.quantity}</p>
            {item.image && <img src={`http://92.205.109.210:8116${item.image}`} alt={item.name} width={100} />}
            <br />
            <button onClick={() => startEdit(item)}>Edit</button>
            <button onClick={() => deleteItem(item._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;


