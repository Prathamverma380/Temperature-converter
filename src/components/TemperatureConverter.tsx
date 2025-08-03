import React, { useState } from 'react';
import './TemperatureConverter.css';

const TemperatureConverter: React.FC = () => {
  const [temperature, setTemperature] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('');
  const [toUnit, setToUnit] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const units = ['Celsius', 'Fahrenheit', 'Kelvin'];

  const convertTemperature = () => {
    const temp = parseFloat(temperature);
    let convertedTemp: number;

    // Convert to Celsius first
    let tempInCelsius: number;
    switch (fromUnit) {
      case 'Fahrenheit':
        tempInCelsius = (temp - 32) * (5/9);
        break;
      case 'Kelvin':
        tempInCelsius = temp - 273.15;
        break;
      default:
        tempInCelsius = temp;
    }

    // Convert from Celsius to target unit
    switch (toUnit) {
      case 'Fahrenheit':
        convertedTemp = (tempInCelsius * 9/5) + 32;
        break;
      case 'Kelvin':
        convertedTemp = tempInCelsius + 273.15;
        break;
      default:
        convertedTemp = tempInCelsius;
    }

    setResult(`${temp} ${fromUnit} = ${convertedTemp.toFixed(2)} ${toUnit}`);
  };

  const isFormValid = temperature && fromUnit && toUnit;

  return (
    <div className="converter-container">
      <div className="input-group">
        <input
          type="number"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          placeholder="Enter temperature"
          className="temperature-input"
        />
      </div>

      <div className="input-group">
        <select
          value={fromUnit}
          onChange={(e) => setFromUnit(e.target.value)}
          className="unit-select"
        >
          <option value="">Convert from</option>
          {units.map(unit => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <select
          value={toUnit}
          onChange={(e) => setToUnit(e.target.value)}
          className="unit-select"
        >
          <option value="">Convert to</option>
          {units.map(unit => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>
      </div>

      <button
        onClick={convertTemperature}
        disabled={!isFormValid}
        className="convert-button"
      >
        Convert
      </button>

      {result && (
        <div className="result">
          {result}
        </div>
      )}
    </div>
  );
};

export default TemperatureConverter; 