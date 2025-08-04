import React, { useState } from 'react';

import './App.css'; // Optional for extra styling

const BMICalculator = () => {
  const [weight, setWeight] = useState(78);
  const [height, setHeight] = useState(166);
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {
    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);
  };

  return (
    <div className="card bmi-card shadow mx-auto mt-5 p-4" style={{ maxWidth: '350px', borderRadius: '12px' }}>
      <h4 className="text-center fw-bold mb-4">Calculate your BMI</h4>

      <label className="form-label">WEIGHT:</label>
      <div className="d-flex align-items-center mb-3">
        <input type="range" min="30" max="150" value={weight} onChange={(e) => setWeight(e.target.value)} className="form-range me-3" />
        <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="form-control text-center" style={{ width: '70px' }} />
        <span className="ms-2">kg</span>
      </div>

      <label className="form-label">HEIGHT:</label>
      <div className="d-flex align-items-center mb-4">
        <input type="range" min="100" max="220" value={height} onChange={(e) => setHeight(e.target.value)} className="form-range me-3" />
        <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="form-control text-center" style={{ width: '70px' }} />
        <span className="ms-2">cm</span>
      </div>

      <button className="btn w-100 mb-3 text-white" style={{ backgroundColor: '#c800c8' }} onClick={calculateBMI}>
        CALCULATE
      </button>

      {bmi && (
        <div className="text-center fw-semibold">
          Your BMI: <span className="text-dark">{bmi}</span>
        </div>
      )}
      
    </div>
  );
};

export default BMICalculator;
