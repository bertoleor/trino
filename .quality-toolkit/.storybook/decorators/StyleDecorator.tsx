import type { Decorator } from '@storybook/react';
import React from 'react';


export const StyleDecorator: Decorator = (Story) => (
  <div style={{
    fontFamily: 'var(--font-body), system-ui, sans-serif',
    backgroundColor: 'var(--cream, #FFF8E8)',
    color: 'var(--ink, #17141B)',
    minHeight: '100vh',
    padding: '1rem',
  }}>
    <StyleInjector />
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <Story />
    </div>
  </div>
);

function StyleInjector() {
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      :root {
        --ink: #17141B;
        --cream: #FFF8E8;
        --pink: #FF75AE;
        --orange: #FF5A36;
        --lilac: #A98AF5;
        --aqua: #21BFA6;
        --lemon: #FFD84A;
        --cobalt: #3155F5;
        --font-display: "Fredoka", sans-serif;
        --font-body: "DM Sans", sans-serif;
      }
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fredoka:wght@400;500;600;700&display=swap');
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  
  return null;
}