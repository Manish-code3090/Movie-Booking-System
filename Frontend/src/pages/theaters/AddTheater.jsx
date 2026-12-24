import React, { useState } from 'react';
import {createTheater} from "../../api/theater.api.js";
import '../../styles/Theater.css';

function AddTheater() {
  const [form, setForm] = useState({
    name: '',
    address: '',
    city: '',
    latitude: '',
    longitude: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const theaterData = {
      name: form.name,
      address: form.address,
      city: form.city,
      location: {
        type: 'Point',
        coordinates: [
          Number(form.longitude),
          Number(form.latitude)
        ]
      }
    };

    try {
      setStatus('Submitting...');
      await createTheater(theaterData);
      console.log(theaterData);
      setStatus('Theater submitted successfully!');

      setForm({
        name: '',
        address: '',
        city: '',
        latitude: '',
        longitude: ''
      });

    } catch (error) {
      setStatus(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="add-theater-container">
      <div className="add-theater-card">
        <div className="theater-header">
          <h2>Add New Theater</h2>
          <p>Enter the details to register a new theater.</p>
        </div>

        <form onSubmit={handleSubmit} className="theater-form">

          <div className="form-group">
            <label htmlFor="name">Theater Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter theater name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="Enter complete theater address"
              value={form.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              id="city"
              name="city"
              type="text"
              placeholder="Enter city name"
              value={form.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="location-heading">
            <h3>Location Coordinates</h3>
            <p>Provide the geographical coordinates of the theater.</p>
          </div>

          <div className="coordinates-grid">
            <div className="form-group">
              <label htmlFor="latitude">Latitude</label>
              <input
                id="latitude"
                name="latitude"
                type="number"
                step="any"
                placeholder="e.g. 25.5941"
                value={form.latitude}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="longitude">Longitude</label>
              <input
                id="longitude"
                name="longitude"
                type="number"
                step="any"
                placeholder="e.g. 85.1376"
                value={form.longitude}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="theater-submit-btn">
            Add Theater
          </button>

          {status && (
            <p className="theater-status">{status}</p>
          )}

        </form>
      </div>
    </div>
  );
}

export default AddTheater;
