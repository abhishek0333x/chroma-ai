import { FILM_SIMULATIONS } from '../utils/simulations';

export default function AiRecommendationCard({ recommendation, onSelectAlternative }) {
  if (!recommendation) return null;

  const simInfo = FILM_SIMULATIONS.find(s => s.id === recommendation.recommended) || {};

  return (
    <div style={{
      backgroundColor: 'var(--color-surface-alt)',
      borderRadius: '8px',
      padding: '24px',
      marginTop: '20px',
      borderLeft: '4px solid var(--color-brand-red)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, color: 'var(--color-brand-red)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>AI PICK:</span> 
            <span style={{ color: 'var(--color-text-primary)' }}>{simInfo.name || recommendation.recommended}</span>
          </h2>
          <div style={{ marginTop: '4px', display: 'flex', gap: '8px', fontSize: '0.85rem' }}>
             <span style={{ backgroundColor: '#222', padding: '2px 8px', borderRadius: '4px' }}>
               Confidence: {recommendation.confidence}%
             </span>
             <span style={{ backgroundColor: '#222', padding: '2px 8px', borderRadius: '4px' }}>
               {recommendation.scene_type}
             </span>
             <span style={{ backgroundColor: '#222', padding: '2px 8px', borderRadius: '4px' }}>
               {recommendation.lighting}
             </span>
             <span style={{ backgroundColor: '#222', padding: '2px 8px', borderRadius: '4px' }}>
               {recommendation.mood}
             </span>
          </div>
        </div>
      </div>
      
      <p style={{
        marginTop: '16px',
        color: 'var(--color-text-primary)',
        lineHeight: 1.6,
        fontSize: '1rem',
        backgroundColor: 'var(--color-bg)',
        padding: '16px',
        borderRadius: '6px'
      }}>
        "{recommendation.reason}"
      </p>

      {recommendation.alternatives && recommendation.alternatives.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4 style={{ margin: '0 0 8px 0', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>ALSO TRY</h4>
          <div style={{ display: 'flex', gap: '10px' }}>
            {recommendation.alternatives.map((altId, idx) => {
              const altInfo = FILM_SIMULATIONS.find(s => s.id === altId);
              if (!altInfo) return null;
              return (
                <button
                  key={idx}
                  onClick={() => onSelectAlternative(altId)}
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid var(--color-text-muted)',
                    color: 'var(--color-text-primary)',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    transition: 'all 0.2s ease',
                    fontFamily: 'inherit'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-text-primary)';
                    e.currentTarget.style.backgroundColor = 'var(--color-bg)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-text-muted)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  {altInfo.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
