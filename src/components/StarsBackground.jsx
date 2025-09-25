import { useEffect } from 'react';

const StarsBackground = () => {
  useEffect(() => {
    const createStars = () => {
      const starsContainer = document.getElementById('stars');
      if (!starsContainer) return;
      
      starsContainer.innerHTML = '';
      const starCount = 100;
      
      for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 5}s`;
        
        starsContainer.appendChild(star);
      }
    };

    createStars();
    
    // Recrear estrellas en redimensionamiento
    const handleResize = () => createStars();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <div className="stars" id="stars"></div>;
};

export default StarsBackground;