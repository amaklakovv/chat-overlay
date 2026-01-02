import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [ isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = document.getElementById('overlay-root');

    const setIgnore = (shouldIgnore) => {
      if (window.electronAPI) {
        window.electronAPI.setIgnoreMouseEvents(shouldIgnore, { forward: true });
      }
    };

    setIgnore(true);

    const handleMouseOver = () => {
      setIgnore(false);
      setIsHovered(true);
    };

    const handleMouseOut = (e) => {
      if (e.relatedTarget && el.contains(e.relatedTarget)) {
        return;
      }
      setIgnore(true);
      setIsHovered(false);
    };

    el.addEventListener('mouseover', handleMouseOver);
    el.addEventListener('mouseout', handleMouseOut);

    return () => {
      el.removeEventListener('mouseover', handleMouseOver);
      el.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

    return (
    <div 
      id="overlay-root"
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        padding: '10px',
        borderLeft: isHovered ? '2px solid #ffffffff' : '2px solid transparent',
        transition: 'background 0.3s',
        pointerEvents: 'none'
      }}
    >
      {/* Mock channel*/}
      <div style={{
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '10px',
        borderRadius: '8px',
        marginBottom: '10px',
        cursor: 'pointer',
        width: isHovered ? '200px' : '50px',
        transition: 'width 0.2s',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        pointerEvents: 'auto'
      }}>
        {isHovered ? "# general-updates" : "#"}
      </div>

      <div style={{
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '10px',
        borderRadius: '8px',
        cursor: 'pointer',
        width: isHovered ? '200px' : '50px',
        transition: 'width 0.2s',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        pointerEvents: 'auto'
      }}>
        {isHovered ? "Direct Message" : "DM"}
      </div>
    </div>
  );
}

export default App;