import { useState, useRef, useEffect } from 'react';
import { FILM_SIMULATIONS } from '../utils/simulations';

export default function PreviewPanel({ imageSource, activeSimulationId }) {
  const activeSimulation = FILM_SIMULATIONS.find(s => s.id === activeSimulationId) || FILM_SIMULATIONS[0];
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const pos = (x / rect.width) * 100;
    setSliderPos(pos);
  };

  const onMouseMove = (e) => handleMove(e.clientX);
  const onTouchMove = (e) => handleMove(e.touches[0].clientX);

  useEffect(() => {
    const stopDrag = () => setIsDragging(false);
    if (isDragging) {
       window.addEventListener('mousemove', onMouseMove);
       window.addEventListener('mouseup', stopDrag);
       window.addEventListener('touchmove', onTouchMove);
       window.addEventListener('touchend', stopDrag);
    }
    return () => {
       window.removeEventListener('mousemove', onMouseMove);
       window.removeEventListener('mouseup', stopDrag);
       window.removeEventListener('touchmove', onTouchMove);
       window.removeEventListener('touchend', stopDrag);
    }
  }, [isDragging]);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      backgroundColor: 'var(--color-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '8px',
      overflow: 'hidden',
      userSelect: 'none'
    }}>
      <div 
        ref={containerRef}
        style={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}
      >
        {/* Base Layer: Filtered Image */}
        <img 
          src={imageSource} 
          alt="Preview Filtered" 
          draggable="false"
          style={{
            display: 'block',
            maxWidth: '100%',
            maxHeight: '600px',
            objectFit: 'contain',
            filter: activeSimulation.filter,
            transition: 'filter 0.4s ease',
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
          }} 
        />

        {/* Top Layer: Original Image Clipped */}
        <img 
          src={imageSource} 
          alt="Preview Original" 
          draggable="false"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain', // Match base layer
            clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`
          }} 
        />

        {/* Slider Handle */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sliderPos}%`,
            width: '2px',
            backgroundColor: '#ffffff',
            cursor: 'ew-resize',
            zIndex: 10,
            boxShadow: '0 0 4px rgba(0,0,0,0.5)'
          }}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '24px',
            height: '24px',
            backgroundColor: 'var(--color-brand-red)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
            border: '2px solid white'
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 18l-6-6 6-6" />
              <path d="M13 18l6-6-6-6" />
            </svg>
          </div>
        </div>

        {/* Dynamic Tag Label */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          backgroundColor: 'rgba(0,0,0,0.7)',
          color: 'var(--color-brand-red)',
          padding: '8px 16px',
          borderRadius: '4px',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          letterSpacing: '2px',
          border: '1px solid var(--color-brand-red)',
          zIndex: 5
        }}>
          {activeSimulation.tag}
        </div>
        
        {/* Original Tag Label */}
        {sliderPos > 15 && (
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            backgroundColor: 'rgba(0,0,0,0.5)',
            color: 'var(--color-text-primary)',
            padding: '5px 10px',
            borderRadius: '4px',
            fontSize: '0.9rem',
            zIndex: 5
          }}>
            ORIGINAL
          </div>
        )}
      </div>
    </div>
  );
}
