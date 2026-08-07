// src/components/studio/panels/ToolRegistryPanel.jsx
import React, { useState } from 'react';
import TOOL_REGISTRY, { removeToolFromRegistry } from '../../../config/toolRegistry';

export default function ToolRegistryPanel({ onClose }) {
  const [tools, setTools] = useState(Object.values(TOOL_REGISTRY));

  const handleDelete = (toolId) => {
    if (window.confirm(`"${toolId}" kimlikli aracı registry'den kaldırmak istediğinize emin misiniz?`)) {
      removeToolFromRegistry(toolId);
      setTools(Object.values(TOOL_REGISTRY));
    }
  };

  return (
    <div className="panel-container" style={{ padding: '20px', background: '#fff', borderRadius: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>🛠️ H5P Araç & Şema Kayıt Yöneticisi</h3>
        {onClose && (
          <button 
            onClick={onClose} 
            style={{ cursor: 'pointer', padding: '4px 12px', borderRadius: '6px', border: '1px solid #ccc', background: '#f5f5f5' }}
          >
            ✕ Kapat
          </button>
        )}
      </div>
      <p style={{ color: '#666', fontSize: '13px', marginBottom: '20px' }}>
        Sistemde tanımlı H5P araçlarını inceleyebilir ve listeden kaldırmak istediğiniz yardımcı/gereksiz bileşenleri silebilirsiniz.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px' }}>
        {tools.map((tool) => (
          <div key={tool.id} style={{ border: '1px solid #e2e8f0', padding: '12px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
            <div>
              <span style={{ fontSize: '20px', marginRight: '8px' }}>{tool.icon}</span>
              <strong style={{ fontSize: '14px', color: '#1e293b' }}>{tool.titleTR}</strong>
              <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px', fontFamily: 'monospace' }}>ID: {tool.id}</div>
            </div>
            <button 
              onClick={() => handleDelete(tool.id)}
              style={{ backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
            >
              Sil
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}