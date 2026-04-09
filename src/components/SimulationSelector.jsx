import { FILM_SIMULATIONS } from '../utils/simulations';

export default function SimulationSelector({ activeSimulationId, setActiveSimulationId, recommendedId, imageSource }) {
  return (
    <div style={{
      width: '300px',
      minWidth: '300px',
      backgroundColor: 'var(--color-surface)',
      borderLeft: '1px solid var(--color-surface-alt)',
      height: '100vh',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ padding: '20px', borderBottom: '1px solid var(--color-surface-alt)', position: 'sticky', top: 0, backgroundColor: 'var(--color-surface)', zIndex: 10 }}>
        <h3 style={{ margin: 0, color: 'var(--color-text-primary)' }}>FILM RECIPES</h3>
        <p style={{ margin: '4px 0 0 0', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Select a simulation to preview</p>
      </div>

      <div style={{ padding: '10px' }}>
        {FILM_SIMULATIONS.map(sim => {
          const isActive = activeSimulationId === sim.id;
          const isRecommended = recommendedId === sim.id;
          
          return (
            <div 
              key={sim.id}
              onClick={() => setActiveSimulationId(sim.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px',
                marginBottom: '8px',
                backgroundColor: isActive ? 'var(--color-surface-alt)' : 'transparent',
                border: `1px solid ${isActive ? 'var(--color-brand-red)' : 'transparent'}`,
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
            >
              {isRecommended && (
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '10px',
                  backgroundColor: 'var(--color-brand-red)',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 'bold',
                  padding: '2px 6px',
                  borderRadius: '10px',
                  zIndex: 2
                }}>
                  AI PICK
                </div>
              )}
              
              <div style={{
                width: '60px',
                height: '45px',
                backgroundColor: '#222',
                borderRadius: '4px',
                marginRight: '12px',
                overflow: 'hidden',
                flexShrink: 0,
                border: '1px solid #333'
              }}>
                {imageSource ? (
                  <img 
                    src={imageSource} 
                    alt={sim.name} 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: sim.filter
                    }}
                  />
                ) : (
                  <div style={{
                     width: '100%',
                     height: '100%',
                     background: 'linear-gradient(45deg, #111, #333)',
                  }}></div>
                )}
              </div>
              
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ 
                  color: isActive ? 'var(--color-brand-red)' : 'var(--color-text-primary)',
                  fontWeight: 'bold',
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden'
                }}>
                  {sim.name}
                </div>
                <div style={{ 
                  color: 'var(--color-text-secondary)',
                  fontSize: '0.75rem',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden'
                }}>
                  {sim.bestFor}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
