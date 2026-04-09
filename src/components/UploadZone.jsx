import { useState, useRef } from 'react';

export default function UploadZone({ onImageSelected }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const processFile = (file) => {
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert("Please upload a valid image (JPG, PNG, WEBP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onImageSelected(e.target.result, file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div 
      className="upload-zone"
      style={{
        border: `2px dashed ${isDragOver ? 'var(--color-brand-red)' : '#2e2e2e'}`,
        backgroundColor: isDragOver ? 'var(--color-surface-alt)' : 'transparent',
        padding: '4rem',
        textAlign: 'center',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '300px'
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current.click()}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/jpeg, image/png, image/webp"
        style={{ display: 'none' }}
      />
      <div style={{ fontSize: '3rem', marginBottom: '1rem', color: isDragOver ? 'var(--color-brand-red)' : 'var(--color-text-secondary)' }}>
        📷
      </div>
      <h2 style={{ color: 'var(--color-text-primary)' }}>Drop your photo here</h2>
      <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
        JPEG, PNG, or WEBP. Max 10MB recommended.
      </p>
      <button 
        style={{
          marginTop: '1.5rem',
          padding: '0.75rem 1.5rem',
          backgroundColor: 'transparent',
          color: 'var(--color-text-primary)',
          border: '1px solid var(--color-brand-red)',
          borderRadius: '4px',
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontSize: '1rem',
        }}
      >
        Browse Files
      </button>
    </div>
  );
}
