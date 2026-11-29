import React from 'react';
import { Studio } from 'sanity';
import sanityConfig from '../../sanity.config';
import { isSanityConfigured, isValidSanityProjectId } from '../cms/sanityClient';
import { ShieldCheck, ExternalLink, Key, CheckCircle2, ArrowRight } from 'lucide-react';

export default function StudioPage() {
  // If a real, non-placeholder Sanity project ID is configured, render the full Sanity Studio.
  // Avoid fixed positioning or high z-index here so Sanity UI body portals (popovers, dialogs) stay visible above Studio.
  if (isSanityConfigured && isValidSanityProjectId(sanityConfig?.projectId)) {
    return (
      <div id="sanity" style={{ height: '100vh', width: '100vw', overflow: 'hidden' }}>
        <Studio config={sanityConfig} />
      </div>
    );
  }

  // If project ID is pending configuration, show the exact guided connection screen
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#070c18', color: '#ffffff', padding: '60px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ maxWidth: '820px', width: '100%', backgroundColor: '#0c121e', border: '1px solid #1e293b', borderRadius: '18px', padding: '40px', boxShadow: '0 25px 60px rgba(0,0,0,0.6)' }}>
        
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '9999px', backgroundColor: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontSize: '0.8125rem', fontWeight: 700, marginBottom: '20px' }}>
          <ShieldCheck size={16} />
          <span>SANITY STUDIO v3 READY & INSTALLED</span>
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginBottom: '14px', lineHeight: 1.25 }}>
          Sanity Studio Connection Setup
        </h1>

        <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.6, marginBottom: '28px' }}>
          Sanity Studio, schema definitions, and client dependencies have been installed and registered. 
          To connect this Studio to your Sanity Content Lake, provide your free Sanity Project ID.
        </p>

        {/* Step-by-Step Instructions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
          
          <div style={{ display: 'flex', gap: '16px', padding: '16px 20px', backgroundColor: '#070a12', borderRadius: '12px', border: '1px solid #1e293b' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
              1
            </div>
            <div>
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#ffffff', margin: '0 0 4px 0' }}>
                Create or Log into your Free Sanity Account
              </h3>
              <p style={{ fontSize: '0.84375rem', color: '#94a3b8', margin: '0 0 8px 0', lineHeight: 1.5 }}>
                Visit Sanity's official portal. The Free plan includes unlimited users, 100,000 monthly API requests, and 10GB asset storage.
              </p>
              <a 
                href="https://www.sanity.io" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: '#38bdf8', textDecoration: 'none', fontWeight: 600 }}
              >
                <span>Open sanity.io</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', padding: '16px 20px', backgroundColor: '#070a12', borderRadius: '12px', border: '1px solid #1e293b' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
              2
            </div>
            <div>
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#ffffff', margin: '0 0 4px 0' }}>
                Create Project & Obtain Project ID
              </h3>
              <p style={{ fontSize: '0.84375rem', color: '#94a3b8', margin: '0 0 6px 0', lineHeight: 1.5 }}>
                Create a project (e.g. <code>MB Automotives India</code>) with dataset <code>production</code>. Copy the 8-character Project ID.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', padding: '16px 20px', backgroundColor: '#070a12', borderRadius: '12px', border: '1px solid #1e293b' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
              3
            </div>
            <div>
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#ffffff', margin: '0 0 4px 0' }}>
                Add CORS Origin in Sanity Dashboard
              </h3>
              <p style={{ fontSize: '0.84375rem', color: '#94a3b8', margin: '0 0 6px 0', lineHeight: 1.5 }}>
                In Sanity Management (<code>Settings &gt; API &gt; CORS Origins</code>), add <code>http://localhost:5174</code> with "Allow credentials" checked.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', padding: '16px 20px', backgroundColor: '#070a12', borderRadius: '12px', border: '1px solid #1e293b' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
              4
            </div>
            <div>
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#ffffff', margin: '0 0 4px 0' }}>
                Add to .env.local File
              </h3>
              <p style={{ fontSize: '0.84375rem', color: '#94a3b8', margin: '0 0 6px 0', lineHeight: 1.5 }}>
                Set your Project ID in <code>Main website/.env.local</code>:
              </p>
              <pre style={{ backgroundColor: '#040711', padding: '10px 14px', borderRadius: '6px', fontSize: '0.8125rem', color: '#38bdf8', fontFamily: 'monospace', margin: 0 }}>
                VITE_SANITY_PROJECT_ID="your_project_id_here"
              </pre>
            </div>
          </div>

        </div>

        {/* Current State Summary */}
        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ fontSize: '0.8125rem', color: '#64748b' }}>
            Public website fallback: <span style={{ color: '#34d399', fontWeight: 700 }}>Active (Zero Downtime)</span>
          </div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn btn-primary"
            style={{ fontSize: '0.84375rem', padding: '10px 20px' }}
          >
            <span>Check Connection & Reload</span>
            <ArrowRight size={15} />
          </button>
        </div>

      </div>
    </div>
  );
}
