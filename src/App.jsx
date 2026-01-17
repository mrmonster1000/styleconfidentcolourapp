import { useState, useEffect, useRef } from 'react';
import { seasons, seasonsList, seasonCategories, getSeasonById } from './data/colourPalettes';
import './App.css';

// ============ COMPONENTS ============

// Home Screen
function HomeScreen({ onSelectSeason, onOpenCamera, userSeason }) {
  return (
    <div className="home-screen">
      <header className="home-header">
        <div className="logo-container">
          <div className="logo">SC</div>
        </div>
        <h1>My Colours</h1>
        <p className="tagline">by Style Confident</p>
        <p className="subtitle">Your personal colour palette</p>
      </header>

      {userSeason && (
        <div className="my-palette-card" onClick={() => onSelectSeason(userSeason)}>
          <div className="my-palette-label">MY PALETTE</div>
          <h2>{getSeasonById(userSeason)?.name}</h2>
          <div className="my-palette-colors">
            {getSeasonById(userSeason)?.colors.coreColors.slice(0, 6).map((c, i) => (
              <div key={i} className="mini-swatch" style={{ background: c.hex }} />
            ))}
          </div>
          <span className="view-btn">View Palette →</span>
        </div>
      )}

      <div className="action-buttons">
        <button className="action-btn primary" onClick={onOpenCamera}>
          <span className="btn-icon">📸</span>
          <span className="btn-text">
            <strong>Try Colours On Me</strong>
            <small>See how colours look against your skin</small>
          </span>
        </button>
      </div>

      <div className="season-categories">
        <h3>Browse All Palettes</h3>
        <div className="categories-grid">
          {seasonCategories.map(cat => (
            <div key={cat.name} className="category-card" style={{ background: cat.gradient }}>
              <h4>{cat.name}</h4>
              <p>{cat.description}</p>
              <div className="category-seasons">
                {cat.seasons.map(sId => (
                  <button key={sId} onClick={() => onSelectSeason(sId)}>
                    {getSeasonById(sId)?.name.replace(cat.name, '').trim()}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="featured-badge">
        <span className="featured-label">As Featured In</span>
        <a
          href="https://www.thesun.co.uk/fabulous/37928155/marks-and-spencer-jean-guide-ditching-skinnies/"
          target="_blank"
          rel="noopener noreferrer"
          className="featured-link"
        >
          <span className="sun-logo">The Sun</span>
          <span className="featured-title">Fashion</span>
        </a>
        <p className="featured-article">"The ultimate jeans guide" - Jan 2026</p>
      </div>

      <footer className="home-footer">
        <p>Kelly Harvey-Welsh</p>
        <p className="footer-sub">Personal Stylist · Colour Analyst · M&S Battersea</p>
        <p className="footer-link">@iamkellyhw.thestylist</p>
      </footer>
    </div>
  );
}

// Palette Viewer
function PaletteViewer({ seasonId, onBack, onOpenCamera, onDownload }) {
  const [selectedColor, setSelectedColor] = useState(null);
  const [copiedColor, setCopiedColor] = useState(null);
  const season = getSeasonById(seasonId) || getSeasonById('soft-autumn');

  if (!season) {
    return (
      <div className="palette-viewer" style={{ padding: '40px 20px', textAlign: 'center' }}>
        <button className="back-btn" onClick={onBack}>← Back</button>
        <p style={{ marginTop: '40px', color: '#7D756E' }}>Please select a palette from the home screen.</p>
      </div>
    );
  }

  const copyColor = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  const allColors = [
    ...season.colors.neutrals,
    ...season.colors.coreColors,
    ...season.colors.accents,
    ...season.colors.metals,
  ];

  return (
    <div className="palette-viewer">
      <header className="palette-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="header-actions">
          <button className="icon-btn" onClick={() => onOpenCamera(seasonId)} title="Try on me">
            📸
          </button>
          <button className="icon-btn" onClick={() => onDownload(seasonId)} title="Download">
            ⬇️
          </button>
        </div>
      </header>

      <div className="palette-hero" style={{
        background: `linear-gradient(135deg, ${season.colors.coreColors[0]?.hex}, ${season.colors.coreColors[4]?.hex})`
      }}>
        <h1>{season.name}</h1>
        <p>{season.characteristics}</p>
      </div>

      <div className="palette-info">
        <div className="info-item">
          <strong>Best For</strong>
          <p>{season.bestFor}</p>
        </div>
        <div className="info-item">
          <strong>Avoid</strong>
          <p>{season.avoid}</p>
        </div>
        {season.celebs && (
          <div className="info-item">
            <strong>Celebrity Examples</strong>
            <p>{season.celebs}</p>
          </div>
        )}
      </div>

      <div className="color-sections">
        <ColorSection
          title="Neutrals"
          subtitle="Your base wardrobe colours"
          colors={season.colors.neutrals}
          onSelect={setSelectedColor}
          onCopy={copyColor}
          copiedColor={copiedColor}
        />
        <ColorSection
          title="Core Colours"
          subtitle="Your most flattering colours"
          colors={season.colors.coreColors}
          onSelect={setSelectedColor}
          onCopy={copyColor}
          copiedColor={copiedColor}
        />
        <ColorSection
          title="Accent Colours"
          subtitle="For pops of colour and accessories"
          colors={season.colors.accents}
          onSelect={setSelectedColor}
          onCopy={copyColor}
          copiedColor={copiedColor}
        />
        <ColorSection
          title="Metals"
          subtitle="Your best jewellery tones"
          colors={season.colors.metals}
          onSelect={setSelectedColor}
          onCopy={copyColor}
          copiedColor={copiedColor}
        />
      </div>

      {selectedColor && (
        <ColorDetail
          color={selectedColor}
          onClose={() => setSelectedColor(null)}
          onCopy={copyColor}
        />
      )}

      <div className="palette-footer">
        <div className="brand-mark">
          <span>Style Confident</span>
          <span className="divider">·</span>
          <span>Kelly Harvey-Welsh</span>
        </div>
      </div>
    </div>
  );
}

// Color Section
function ColorSection({ title, subtitle, colors, onSelect, onCopy, copiedColor }) {
  return (
    <div className="color-section">
      <div className="section-header">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      <div className="color-grid">
        {colors.map((color, i) => (
          <div
            key={i}
            className={`color-swatch ${copiedColor === color.hex ? 'copied' : ''}`}
            style={{ backgroundColor: color.hex }}
            onClick={() => onSelect(color)}
            onDoubleClick={() => onCopy(color.hex)}
          >
            <span className="color-name">{color.name}</span>
            {copiedColor === color.hex && <span className="copied-badge">Copied!</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// Color Detail Modal
function ColorDetail({ color, onClose, onCopy }) {
  const isLight = isColorLight(color.hex);

  return (
    <div className="color-detail-overlay" onClick={onClose}>
      <div className="color-detail-modal" onClick={e => e.stopPropagation()}>
        <div
          className="color-detail-preview"
          style={{ backgroundColor: color.hex, color: isLight ? '#000' : '#fff' }}
        >
          <span className="color-detail-name">{color.name}</span>
        </div>
        <div className="color-detail-info">
          <div className="hex-value" onClick={() => onCopy(color.hex)}>
            <span>{color.hex}</span>
            <button>Copy</button>
          </div>
          <p className="color-tip">Double-tap any swatch to copy the colour code</p>
        </div>
        <button className="close-detail-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

// Camera / Photo Upload Screen
function CameraScreen({ seasonId, onBack, onSelectSeason }) {
  const [image, setImage] = useState(null);
  const [overlayColor, setOverlayColor] = useState(null);
  const [colorWheelIndex, setColorWheelIndex] = useState(0);
  const [wheelMode, setWheelMode] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const defaultSeason = 'soft-autumn';
  const [currentSeason, setCurrentSeason] = useState(seasonId && seasonId.length > 0 ? seasonId : defaultSeason);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState('user');

  const season = getSeasonById(currentSeason) || getSeasonById(defaultSeason);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error('Camera error:', err);
      alert('Could not access camera. Please try uploading a photo instead.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      setCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
      setImage(canvas.toDataURL('image/jpeg'));
      stopCamera();
    }
  };

  const flipCamera = () => {
    stopCamera();
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    setTimeout(startCamera, 100);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const allColors = season ? [
    ...season.colors.neutrals,
    ...season.colors.coreColors,
    ...season.colors.accents,
  ] : [];

  return (
    <div className="camera-screen">
      <header className="camera-header">
        <button className="back-btn" onClick={() => { stopCamera(); onBack(); }}>← Back</button>
        <h2>Try Colours On Me</h2>
      </header>

      <div className="camera-container">
        {!image && !cameraActive && (
          <div className="camera-placeholder">
            <div className="camera-options">
              <button className="camera-option-btn" onClick={startCamera}>
                <span className="option-icon">📷</span>
                <span>Take a Selfie</span>
              </button>
              <button className="camera-option-btn" onClick={() => fileInputRef.current?.click()}>
                <span className="option-icon">🖼️</span>
                <span>Upload Photo</span>
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
            <p className="camera-tip">Use a photo in natural daylight for best results</p>
          </div>
        )}

        {cameraActive && !image && (
          <div className="camera-live">
            <video ref={videoRef} autoPlay playsInline muted />
            {overlayColor && (
              <div
                className="color-overlay-drape"
                style={{ backgroundColor: overlayColor.hex, opacity: 0.7 }}
              />
            )}
            <div className="camera-controls">
              <button onClick={flipCamera} className="flip-btn">🔄</button>
              <button onClick={capturePhoto} className="capture-btn">📸</button>
              <button onClick={stopCamera} className="cancel-btn">✕</button>
            </div>
          </div>
        )}

        {image && (
          <div
            className="photo-preview"
            onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStart === null) return;
              const diff = e.changedTouches[0].clientX - touchStart;
              if (Math.abs(diff) > 50) {
                const seasonIds = seasonsList.map(s => s.id);
                const currentIndex = seasonIds.indexOf(currentSeason);
                if (diff > 0) {
                  // Swipe right - previous season
                  const newIndex = (currentIndex - 1 + seasonIds.length) % seasonIds.length;
                  setCurrentSeason(seasonIds[newIndex]);
                } else {
                  // Swipe left - next season
                  const newIndex = (currentIndex + 1) % seasonIds.length;
                  setCurrentSeason(seasonIds[newIndex]);
                }
              }
              setTouchStart(null);
            }}
          >
            {/* Season name header */}
            <div className="season-header">
              <button
                className="season-nav-btn"
                onClick={() => {
                  const seasonIds = seasonsList.map(s => s.id);
                  const currentIndex = seasonIds.indexOf(currentSeason);
                  const newIndex = (currentIndex - 1 + seasonIds.length) % seasonIds.length;
                  setCurrentSeason(seasonIds[newIndex]);
                }}
              >
                ‹
              </button>
              <div className="season-name">
                <span className="season-label">SEASON</span>
                <h3>{season?.name}</h3>
              </div>
              <button
                className="season-nav-btn"
                onClick={() => {
                  const seasonIds = seasonsList.map(s => s.id);
                  const currentIndex = seasonIds.indexOf(currentSeason);
                  const newIndex = (currentIndex + 1) % seasonIds.length;
                  setCurrentSeason(seasonIds[newIndex]);
                }}
              >
                ›
              </button>
            </div>

            {/* Photo with colour halo */}
            <div className="colour-halo-container">
              {/* Top row of colours */}
              <div className="halo-row top">
                {allColors.slice(0, 5).map((color, i) => (
                  <div
                    key={i}
                    className="halo-swatch"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>

              {/* Middle section: side colours + photo + side colours */}
              <div className="halo-middle">
                <div className="halo-column left">
                  {allColors.slice(5, 8).map((color, i) => (
                    <div
                      key={i}
                      className="halo-swatch"
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>

                <div className="photo-circle">
                  <img src={image} alt="Your photo" />
                </div>

                <div className="halo-column right">
                  {allColors.slice(8, 11).map((color, i) => (
                    <div
                      key={i}
                      className="halo-swatch"
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom row of colours */}
              <div className="halo-row bottom">
                {allColors.slice(11, 16).map((color, i) => (
                  <div
                    key={i}
                    className="halo-swatch"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <p className="swipe-hint">← Swipe to change seasons →</p>

            <div className="wheel-buttons">
              <button className="retake-btn" onClick={() => { setImage(null); }}>
                New Photo
              </button>
              <button
                className="this-is-me-btn"
                onClick={() => {
                  localStorage.setItem('userSeason', currentSeason);
                  alert(`Saved! ${season?.name} is now your palette.`);
                }}
              >
                This is me!
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="season-selector">
        <label>Palette:</label>
        <select
          value={currentSeason}
          onChange={(e) => { setCurrentSeason(e.target.value); setOverlayColor(null); }}
        >
          {seasonsList.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      {(image || cameraActive) && season && (
        <div className="color-picker-strip">
          <p className="strip-label">Tap a colour to see it against your skin</p>
          <div className="color-strip">
            {allColors.map((color, i) => (
              <button
                key={i}
                className={`strip-swatch ${overlayColor?.hex === color.hex ? 'active' : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={() => setOverlayColor(overlayColor?.hex === color.hex ? null : color)}
                title={color.name}
              />
            ))}
          </div>
        </div>
      )}

      {overlayColor && (
        <div className="selected-color-info">
          <div className="color-badge" style={{ backgroundColor: overlayColor.hex }} />
          <div className="color-details">
            <strong>{overlayColor.name}</strong>
            <span>{overlayColor.hex}</span>
          </div>
          <button onClick={() => setOverlayColor(null)}>Clear</button>
        </div>
      )}

      <div className="camera-footer">
        <p>See how {season?.name} colours look on you</p>
        <button
          className="view-full-palette-btn"
          onClick={() => { stopCamera(); onSelectSeason(currentSeason); }}
        >
          View Full {season?.name} Palette
        </button>
      </div>
    </div>
  );
}

// Download Canvas Generator
function DownloadPalette({ seasonId, onClose }) {
  const canvasRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const season = getSeasonById(seasonId);

  useEffect(() => {
    if (!season || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Set canvas size (Instagram story size)
    canvas.width = 1080;
    canvas.height = 1920;

    // Background
    ctx.fillStyle = '#FAF7F4';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header
    ctx.fillStyle = '#2D2926';
    ctx.fillRect(0, 0, canvas.width, 320);

    // Logo circle
    ctx.beginPath();
    ctx.arc(540, 100, 40, 0, 2 * Math.PI);
    ctx.fillStyle = '#FAF7F4';
    ctx.fill();

    ctx.font = 'bold 24px Georgia';
    ctx.fillStyle = '#2D2926';
    ctx.textAlign = 'center';
    ctx.fillText('SC', 540, 108);

    // Title
    ctx.font = '48px Georgia';
    ctx.fillStyle = '#FAF7F4';
    ctx.fillText(season.name, 540, 200);

    // Subtitle
    ctx.font = '20px Georgia';
    ctx.fillStyle = '#B8B2AA';
    ctx.fillText('Your Personal Colour Palette', 540, 250);
    ctx.fillText('by Kelly Harvey-Welsh', 540, 280);

    // Draw color sections
    let y = 380;
    const sections = [
      { title: 'NEUTRALS', colors: season.colors.neutrals },
      { title: 'CORE COLOURS', colors: season.colors.coreColors },
      { title: 'ACCENTS', colors: season.colors.accents },
      { title: 'METALS', colors: season.colors.metals },
    ];

    sections.forEach(section => {
      // Section title
      ctx.font = 'bold 16px Arial';
      ctx.fillStyle = '#E8614D';
      ctx.textAlign = 'left';
      ctx.fillText(section.title, 60, y);
      y += 30;

      // Color swatches
      const swatchSize = 110;
      const gap = 15;
      const cols = 8;

      section.colors.forEach((color, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = 60 + col * (swatchSize + gap);
        const swatchY = y + row * (swatchSize + gap + 20);

        // Swatch
        ctx.fillStyle = color.hex;
        ctx.beginPath();
        ctx.roundRect(x, swatchY, swatchSize, swatchSize, 8);
        ctx.fill();

        // Color name
        ctx.font = '11px Arial';
        ctx.fillStyle = '#7D756E';
        ctx.textAlign = 'center';
        ctx.fillText(color.name, x + swatchSize/2, swatchY + swatchSize + 15);
      });

      const rows = Math.ceil(section.colors.length / cols);
      y += rows * (swatchSize + gap + 20) + 40;
    });

    // Footer
    ctx.fillStyle = '#2D2926';
    ctx.fillRect(0, canvas.height - 100, canvas.width, 100);

    ctx.font = '16px Georgia';
    ctx.fillStyle = '#FAF7F4';
    ctx.textAlign = 'center';
    ctx.fillText('Style Confident  ·  @iamkellyhw.thestylist', 540, canvas.height - 55);
    ctx.font = '12px Arial';
    ctx.fillStyle = '#7D756E';
    ctx.fillText('styleconfident.com', 540, canvas.height - 30);

  }, [season]);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      const link = document.createElement('a');
      link.download = `${season.name.replace(/\s+/g, '-').toLowerCase()}-palette.png`;
      link.href = canvasRef.current.toDataURL('image/png');
      link.click();
      setDownloading(false);
    }, 100);
  };

  if (!season) return null;

  return (
    <div className="download-overlay" onClick={onClose}>
      <div className="download-modal" onClick={e => e.stopPropagation()}>
        <h3>Download Palette</h3>
        <p>Save your {season.name} palette as an image</p>

        <div className="canvas-preview">
          <canvas ref={canvasRef} />
        </div>

        <div className="download-actions">
          <button
            className="download-btn primary"
            onClick={handleDownload}
            disabled={downloading}
          >
            {downloading ? 'Generating...' : 'Download Image'}
          </button>
          <button className="download-btn secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// Install Prompt
function InstallPrompt({ onDismiss }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        onDismiss();
      }
    }
  };

  if (!deferredPrompt) return null;

  return (
    <div className="install-prompt">
      <div className="install-content">
        <span className="install-icon">📲</span>
        <div className="install-text">
          <strong>Add to Home Screen</strong>
          <span>Quick access to your colours while shopping</span>
        </div>
        <button onClick={handleInstall}>Install</button>
        <button className="dismiss" onClick={onDismiss}>✕</button>
      </div>
    </div>
  );
}

// Utility: Check if color is light
function isColorLight(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128;
}

// ============ MAIN APP ============
function App() {
  const [view, setView] = useState('home'); // home, palette, camera
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [userSeason, setUserSeason] = useState(() => {
    return localStorage.getItem('userSeason') || null;
  });
  const [showDownload, setShowDownload] = useState(false);
  const [showInstall, setShowInstall] = useState(true);

  const handleSelectSeason = (seasonId) => {
    setSelectedSeason(seasonId);
    setView('palette');
  };

  const handleSetMySeason = (seasonId) => {
    setUserSeason(seasonId);
    localStorage.setItem('userSeason', seasonId);
  };

  const handleOpenCamera = (seasonId = null) => {
    setSelectedSeason(seasonId);
    setView('camera');
  };

  const handleBack = () => {
    setView('home');
    setSelectedSeason(null);
  };

  const handleDownload = (seasonId) => {
    setSelectedSeason(seasonId);
    setShowDownload(true);
  };

  return (
    <div className="app">
      {view === 'home' && (
        <HomeScreen
          onSelectSeason={handleSelectSeason}
          onOpenCamera={handleOpenCamera}
          userSeason={userSeason}
        />
      )}

      {view === 'palette' && selectedSeason && (
        <PaletteViewer
          seasonId={selectedSeason}
          onBack={handleBack}
          onOpenCamera={handleOpenCamera}
          onDownload={handleDownload}
        />
      )}

      {view === 'camera' && (
        <CameraScreen
          seasonId={selectedSeason}
          onBack={handleBack}
          onSelectSeason={handleSelectSeason}
        />
      )}

      {showDownload && selectedSeason && (
        <DownloadPalette
          seasonId={selectedSeason}
          onClose={() => setShowDownload(false)}
        />
      )}

      {showInstall && (
        <InstallPrompt onDismiss={() => setShowInstall(false)} />
      )}
    </div>
  );
}

export default App;
