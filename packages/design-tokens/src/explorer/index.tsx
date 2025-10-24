import React from 'react';
import { PrimitivesExplorer, ThemeVariablesExplorer } from './Explorer';

export default function ExplorerApp() {
  const [page, setPage] = React.useState('primitives');
  return (
    <div style={{ padding: 32, fontFamily: 'Inter, sans-serif' }}>
      <h1>Design Tokens Explorer</h1>
      <div style={{ margin: '16px 0' }}>
        <button onClick={() => setPage('primitives')} style={{ marginRight: 8 }}>Primitives</button>
        <button onClick={() => setPage('theme')}>Theme Variables</button>
      </div>
      {page === 'primitives' ? <PrimitivesExplorer /> : <ThemeVariablesExplorer />}
    </div>
  );
}
