import { useState, useRef } from 'react'
import UploadZone from './components/UploadZone'
import PreviewPanel from './components/PreviewPanel'
import SimulationSelector from './components/SimulationSelector'
import AiRecommendationCard from './components/AiRecommendationCard'
import { analyzeImageWithClaude } from './utils/anthropicApi'
import { FILM_SIMULATIONS } from './utils/simulations'

function App() {
  const [imageSource, setImageSource] = useState(null)
  const [mimeType, setMimeType] = useState(null)
  const [activeSimulationId, setActiveSimulationId] = useState(FILM_SIMULATIONS[0].id)
  
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [recommendation, setRecommendation] = useState(null)
  const [errorMsg, setErrorMsg] = useState(null)

  const handleImageSelected = (base64, type) => {
    setImageSource(base64)
    setMimeType(type)
    setRecommendation(null)
    setErrorMsg(null)
    setActiveSimulationId(FILM_SIMULATIONS[0].id)
  }

  const handleAnalyze = async () => {
    if (!imageSource) return
    setIsAnalyzing(true)
    setErrorMsg(null)
    
    try {
      const result = await analyzeImageWithClaude(imageSource, mimeType)
      setRecommendation(result)
      if (result.recommended) {
        setActiveSimulationId(result.recommended)
      }
    } catch (err) {
      setErrorMsg(err.message)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleExport = () => {
    if (!imageSource) return;
    setIsExporting(true);

    const activeSim = FILM_SIMULATIONS.find(s => s.id === activeSimulationId);
    if (!activeSim) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");

      // Apply the CSS filter property to the canvas context
      ctx.filter = activeSim.filter;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Convert to blob and download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `chroma-ai-${activeSim.tag.toLowerCase()}-${Date.now()}.png`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
        setIsExporting(false);
      }, "image/png", 1.0);
    };

    img.src = imageSource;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'row', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* Left Panel: Main Workspace */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-bg)', padding: '24px', overflowY: 'auto' }}>
        
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ fontSize: '1.4rem', margin: 0, fontWeight: 'bold', letterSpacing: '1px' }}>
              CHROMA <span style={{ color: 'var(--color-brand-red)' }}>AI</span>
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: 0 }}>Digital Darkroom v2.0</p>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            {imageSource && (
              <button 
                onClick={handleExport}
                disabled={isExporting}
                style={{
                  backgroundColor: 'transparent',
                  color: 'var(--color-text-primary)',
                  border: '1px solid var(--color-surface-alt)',
                  padding: '10px 20px',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  cursor: isExporting ? 'wait' : 'pointer',
                  transition: 'background-color 0.2s ease',
                  fontFamily: 'inherit',
                }}
              >
                {isExporting ? 'EXPORTING...' : '💾 EXPORT PNG'}
              </button>
            )}

            <button 
              onClick={handleAnalyze}
              disabled={!imageSource || isAnalyzing}
              style={{
                backgroundColor: (!imageSource || isAnalyzing) ? 'var(--color-surface-alt)' : 'var(--color-brand-red)',
                color: (!imageSource || isAnalyzing) ? 'var(--color-text-muted)' : '#fff',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: (!imageSource || isAnalyzing) ? 'not-allowed' : 'pointer',
                transition: 'background-color 0.2s ease',
                fontFamily: 'inherit',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              {isAnalyzing ? 'ANALYZING...' : '✨ AI ANALYZE'}
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {!imageSource ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UploadZone onImageSelected={handleImageSelected} />
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '24px', flexDirection: 'column' }}>
              <PreviewPanel 
                imageSource={imageSource} 
                activeSimulationId={activeSimulationId} 
              />
              
              {errorMsg && (
                <div style={{ color: 'var(--color-brand-red)', backgroundColor: 'var(--color-surface)', padding: '16px', borderRadius: '4px', borderLeft: '4px solid var(--color-brand-red)' }}>
                  Error: {errorMsg}
                </div>
              )}

              {isAnalyzing && (
                 <div style={{ padding: '24px', textAlign: 'center', color: 'var(--color-text-secondary)', backgroundColor: 'var(--color-surface-alt)', borderRadius: '8px' }}>
                   <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>✨</div>
                   Claude is analyzing lighting, scene, and mood...
                 </div>
              )}

              <AiRecommendationCard 
                recommendation={recommendation} 
                onSelectAlternative={(id) => setActiveSimulationId(id)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Right Panel: Simulation Selector */}
      <SimulationSelector 
        activeSimulationId={activeSimulationId}
        setActiveSimulationId={setActiveSimulationId}
        recommendedId={recommendation?.recommended}
        imageSource={imageSource}
      />
    </div>
  )
}

export default App
