import { useState, useEffect } from 'react';
import './styles/App.css';
import './styles/responsive.css';

// Datos de los signos zodiacales
const zodiacData = {
  aries: {
    name: "Aries",
    image: "/images/zodiac/aries.png",
    element: "Fuego",
    planet: "Marte",
    dates: "21 Marzo - 19 Abril",
    description: "🔥 Eres una persona llena de energía y entusiasmo. Pioneer@ y aventurer@, te encantan los desafíos y tienes un espíritu competitivo. Las estrellas te favorecen para iniciar nuevos proyectos. Tu determinación te llevará lejos, pero recuerda ser paciente con los demás."
  },
  tauro: {
    name: "Tauro",
    image: "/images/zodiac/tauro.png",
    element: "Tierra", 
    planet: "Venus",
    dates: "20 Abril - 20 Mayo",
    description: "🌿 Eres práctico@ y confiable, con un gran amor por el comfort y la belleza. Tu paciencia y determinación son admirables. Esta semana es ideal para consolidar proyectos y disfrutar de la estabilidad que tanto valoras. Cuida tus finanzas y disfruta de los placeres simples."
  },
  geminis: {
    name: "Géminis",
    image: "/images/zodiac/geminis.png",
    element: "Aire",
    planet: "Mercurio",
    dates: "21 Mayo - 20 Junio", 
    description: "💨 Eres adaptable, comunicativ@ y llen@ de curiosidad. Tu mente ágil te permite ver todos los lados de una situación. Esta semana te traerá oportunidades para conectar con nuevas personas. Aprovecha tu don de la comunicación para resolver conflictos."
  },
  cancer: {
    name: "Cáncer",
    image: "/images/zodiac/cancer.png",
    element: "Agua",
    planet: "Luna",
    dates: "21 Junio - 22 Julio",
    description: "💧 Eres intuitiv@, emocional y muy protector@ con tus seres queridos. Tu hogar es tu santuario. Presta atención a tus sueños e intuiciones, te guiarán en la dirección correcta. Es un buen momento para fortalecer vínculos familiares."
  },
  leo: {
    name: "Leo",
    image: "/images/zodiac/leo.png",
    element: "Fuego",
    planet: "Sol",
    dates: "23 Julio - 22 Agosto",
    description: "🔥 Eres creativ@, apasionad@ y naturalmente líder. Tu calidez y generosidad atraen a los demás. Esta semana brilla con luz propia - es tu momento para destacar. Tu confianza te abrirá puertas, pero recuerda escuchar las ideas de los demás."
  },
  virgo: {
    name: "Virgo",
    image: "/images/zodiac/virgo.png",
    element: "Tierra",
    planet: "Mercurio",
    dates: "23 Agosto - 22 Septiembre",
    description: "🌿 Eres analític@, práctico@ y siempre buscas la perfección. Tu atención al detalle es admirable. Esta semana es ideal para organizar tu vida y establecer rutinas saludables. Tu método y disciplina te ayudarán a alcanzar tus metas."
  },
  libra: {
    name: "Libra",
    image: "/images/zodiac/libra.png",
    element: "Aire",
    planet: "Venus",
    dates: "23 Septiembre - 22 Octubre", 
    description: "💨 Eres diplomátic@, amable y buscas el equilibrio en todas las cosas. Tu sentido de la justicia es fuerte. Esta semana favorece las relaciones y la colaboración. Encuentra armonía entre tus necesidades y las de los demás."
  },
  escorpio: {
    name: "Escorpio",
    image: "/images/zodiac/escorpio.png",
    element: "Agua",
    planet: "Plutón",
    dates: "23 Octubre - 21 Noviembre",
    description: "💧 Eres passion@, resourceful y tienes una gran fuerza de voluntad. Tu intensidad es tu mayor fortaleza. Esta semana profundiza en tus proyectos más importantes. Tu determinación te ayudará a superar obstáculos."
  },
  sagitario: {
    name: "Sagitario",
    image: "/images/zodiac/sagitario.png",
    element: "Fuego",
    planet: "Júpiter",
    dates: "22 Noviembre - 21 Diciembre",
    description: "🔥 Eres optimista, aventurer@ y amante de la libertad. Tu filosofía de vida inspira a otros. Esta semana es ideal para planificar viajes o explorar nuevas ideas. Tu entusiasmo es contagioso, úsalo para motivar a quienes te rodean."
  },
  capricornio: {
    name: "Capricornio",
    image: "/images/zodiac/capricornio.png",
    element: "Tierra",
    planet: "Saturno",
    dates: "22 Diciembre - 19 Enero", 
    description: "🌿 Eres disciplinad@, responsable y tienes ambición bien dirigida. Tu paciencia rinde frutos a largo plazo. Esta semana concéntrate en tus metas profesionales. Tu ética de trabajo te llevará al éxito."
  },
  acuario: {
    name: "Acuario",
    image: "/images/zodiac/acuario.png",
    element: "Aire",
    planet: "Urano",
    dates: "20 Enero - 18 Febrero",
    description: "💨 Eres original, innovador@ y profundamente humanitario. Tu mente visionaria ve posibilidades donde otros no. Esta semana es perfecta para proyectos grupales y causas sociales. Tu perspectiva única resolverá problemas creativamente."
  },
  piscis: {
    name: "Piscis",
    image: "/images/zodiac/piscis.png",
    element: "Agua",
    planet: "Neptuno",
    dates: "19 Febrero - 20 Marzo",
    description: "💧 Eres compasiv@, intuitiv@ y artistic@. Tu sensibilidad es un don que te permite conectar profundamente con los demás. Esta semana presta atención a tu mundo interior. Tu creatividad fluye - exprésala a través del arte."
  }
};

// Componente del fondo místico
const MysticBackground = () => {
  useEffect(() => {
    const createStars = () => {
      const starsContainer = document.getElementById('stars');
      const nebulaContainer = document.getElementById('nebula');
      if (!starsContainer || !nebulaContainer) return;
      
      // Limpiar contenedores
      starsContainer.innerHTML = '';
      nebulaContainer.innerHTML = '';
      
      // Crear estrellas
      const starCount = 150;
      for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 8}s`;
        star.style.animationDuration = `${Math.random() * 3 + 2}s`;
        
        starsContainer.appendChild(star);
      }
      
      // Crear efectos de nebulosa
      const nebulaCount = 8;
      for (let i = 0; i < nebulaCount; i++) {
        const nebula = document.createElement('div');
        nebula.classList.add('nebula');
        
        const size = Math.random() * 300 + 100;
        nebula.style.width = `${size}px`;
        nebula.style.height = `${size}px`;
        nebula.style.left = `${Math.random() * 100}%`;
        nebula.style.top = `${Math.random() * 100}%`;
        nebula.style.background = `radial-gradient(circle, 
          rgba(${Math.random() * 100 + 100}, ${Math.random() * 50 + 50}, ${Math.random() * 100 + 150}, 0.3), 
          transparent 70%)`;
        nebula.style.animationDelay = `${Math.random() * 20}s`;
        
        nebulaContainer.appendChild(nebula);
      }
    };

    createStars();
    window.addEventListener('resize', createStars);
    
    return () => window.removeEventListener('resize', createStars);
  }, []);

  return (
    <>
      <div className="stars" id="stars"></div>
      <div className="nebula-container" id="nebula"></div>
      <div className="mystic-glow"></div>
    </>
  );
};

// Componente del formulario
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

  return (
    <div className="form-section">
      <div className="form-container">
        <div className="crystal-ball"></div>
        <h2>🔮 Descubre tu Destino</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <div className="label-container">
              <label htmlFor="name">
                <span className="icon">🌙</span>
                Tu Nombre Místico
                <span className="star-decoration star-1">✦</span>
                <span className="star-decoration star-2">✦</span>
              </label>
              <div className="label-particles"></div>
            </div>
            <div className="input-container">
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Escribe tu nombre aquí..."
                className="mystic-input"
              />
              <div className="input-glow"></div>
            </div>
          </div>
          
          <div className="form-group">
            <div className="label-container">
              <label htmlFor="birthdate">
                <span className="icon">⭐</span>
                Fecha de Nacimiento
                <span className="star-decoration star-1">✦</span>
                <span className="star-decoration star-2">✦</span>
              </label>
              <div className="label-particles"></div>
            </div>
            <div className="input-container">
              <input
                type="date"
                id="birthdate"
                value={birthdate}
                onChange={(e) => setBirthdate(e.target.value)}
                className="mystic-input"
              />
              <div className="input-glow"></div>
            </div>
          </div>
          
          <button type="submit" className="mystic-button">
            <span className="button-glow"></span>
            🌟 Revelar Mi Horóscopo
          </button>
        </form>
      </div>
    </div>
  );
};

// Componente de resultados
const HoroscopeResult = ({ userData, zodiacSign, onReset }) => {
  const signData = zodiacData[zodiacSign];

  useEffect(() => {
    const resultElement = document.getElementById('result-section');
    if (resultElement) {
      setTimeout(() => {
        resultElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }, []);

  if (!signData) {
    return (
      <div className="result-section" id="result-section">
        <div className="result-container">
          <div className="error-message">
            <div className="crystal-ball error"></div>
            <p>No se pudo determinar tu signo zodiacal. Por favor, verifica la fecha.</p>
            <button onClick={onReset} className="mystic-button">Intentar de nuevo</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="result-section" id="result-section">
      <div className="result-container">
        <div className="result-header">
          <div className="zodiac-glow"></div>
          <h2 className="sign-title">
            <span className="title-ornament left">✦</span>
            Tu Signo es: <span className="sign-name">{signData.name}</span>
            <span className="title-ornament right">✦</span>
          </h2>
          
          <div className="sign-info">
            <div className="sign-image-container">
              <div className="image-frame">
                <img src={signData.image} alt={signData.name} className="sign-image" />
                <div className="image-glow"></div>
              </div>
            </div>
            
            <div className="sign-details">
              <div className="detail-item">
                <span className="detail-icon">🌌</span>
                <span className="detail-label">Elemento:</span>
                <span className="detail-value">{signData.element}</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🪐</span>
                <span className="detail-label">Planeta:</span>
                <span className="detail-value">{signData.planet}</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">📅</span>
                <span className="detail-label">Fechas:</span>
                <span className="detail-value">{signData.dates}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="user-info">
          <div className="user-name">
            <span className="info-icon">👤</span>
            Nombre: <span>{userData.name}</span>
          </div>
        </div>
        
        <div className="sign-description-container">
          <h3 className="description-title">Tu horóscopo del día:</h3>
          <div className="description-scroll">
            <p className="sign-description">{signData.description}</p>
          </div>
        </div>
        
        <button onClick={onReset} className="mystic-button reset-button">
          <span className="button-glow"></span>
          ✨ Consultar otro signo
        </button>
      </div>
    </div>
  );
};

// Función para determinar el signo
const getZodiacSign = (day, month) => {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'tauro';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'geminis';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'escorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagitario';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricornio';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'acuario';
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'piscis';
  return null;
};

// Componente principal
function App() {
  const [userData, setUserData] = useState(null);
  const [zodiacSign, setZodiacSign] = useState(null);

  const calculateZodiac = (name, birthdate) => {
    const date = new Date(birthdate);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    
    const sign = getZodiacSign(day, month);
    setUserData({ name, birthdate });
    setZodiacSign(sign);
  };

  const resetForm = () => {
    setUserData(null);
    setZodiacSign(null);
  };

  return (
    <div className="App">
      <MysticBackground />
      <div className="container">
        <header>
          <div className="header-glow"></div>
          <h1 className="main-title">
            <span className="title-star">✦</span>
            Tu Horóscopo Místico
            <span className="title-star">✦</span>
          </h1>
          <p className="subtitle">Descubre lo que las estrellas tienen preparado para ti</p>
        </header>
        
        <div className="content">
          {!zodiacSign ? (
            <HoroscopeForm onCalculate={calculateZodiac} />
          ) : (
            <HoroscopeResult 
              userData={userData} 
              zodiacSign={zodiacSign} 
              onReset={resetForm} 
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;