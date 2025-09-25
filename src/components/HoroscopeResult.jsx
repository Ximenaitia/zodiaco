import { useEffect } from 'react';
import { zodiacData } from '../data/zodiacData';

const HoroscopeResult = ({ userData, zodiacSign, onReset }) => {
  const signData = zodiacData[zodiacSign];

  useEffect(() => {
    // Scroll suave a los resultados
    const resultElement = document.getElementById('result-section');
    if (resultElement) {
      resultElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  if (!signData) {
    return (
      <div className="result-section" id="result-section">
        <div className="result-container">
          <p>No se pudo determinar tu signo zodiacal. Por favor, verifica la fecha.</p>
          <button onClick={onReset}>Intentar de nuevo</button>
        </div>
      </div>
    );
  }

  return (
    <div className="result-section" id="result-section">
      <div className="result-container">
        <div className="result-header">
          <h2 className="sign-title">Tu Signo es: {signData.name}</h2>
          <div className="sign-image">
            <img src={signData.image} alt={signData.name} />
          </div>
        </div>
        
        <div className="user-name">Nombre: {userData.name}</div>
        <div className="sign-dates">Fecha de nacimiento: {new Date(userData.birthdate).toLocaleDateString('es-ES')}</div>
        
        <div className="sign-description">
          <p>{signData.description}</p>
        </div>
        
        <button onClick={onReset} className="reset-button">Consultar otro signo</button>
      </div>
    </div>
  );
};

export default HoroscopeResult;