import { useState } from 'react';

const HoroscopeForm = ({ onCalculate }) => {
  const [name, setName] = useState('');
  const [birthdate, setBirthdate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !birthdate) {
      alert('Por favor, completa todos los campos');
      return;
    }
    onCalculate(name, birthdate);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="form-section">
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nombre:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ingresa tu nombre"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="birthdate">Fecha de Nacimiento:</label>
            <input
              type="date"
              id="birthdate"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              onKeyPress={handleKeyPress}
            />
          </div>
          
          <button type="submit">Descubre tu signo</button>
        </form>
      </div>
    </div>
  );
};

export default HoroscopeForm;