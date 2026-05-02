'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Mail, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function RecoverPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async () => {
    if (!email.includes('@')) { setError('Email inválido'); return; }
    setError(''); setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false); setSent(true);
  };

  return (
    <div className="auth-page" style={{ position: 'relative', zIndex: 1 }}>
      <div className="bg-aura" />

      <div className="auth-card glass-strong anim-scale-in">
        <button
          className="btn btn-ghost btn-sm"
          style={{ position: 'absolute', top: 20, left: 20, display: 'flex', alignItems: 'center', gap: 5 }}
          onClick={() => router.push('/auth/login')}
        >
          <ArrowLeft size={14} /> Volver
        </button>

        <div className="auth-logo">
          <Image src="/logos/icon-white.png" alt="BuyCoon!" width={48} height={48} style={{ filter: 'drop-shadow(0 0 16px rgba(113,107,201,0.5))', borderRadius: 12 }} />
        </div>

        {sent ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(52,211,153,0.1)', border: '2px solid rgba(52,211,153,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399', margin: '0 auto 20px', fontSize: 28 }}>
              <CheckCircle2 size={28} />
            </div>
            <h1 className="auth-title">Revisa tu correo</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 8, marginBottom: 24, lineHeight: 1.6 }}>
              Enviamos instrucciones para restablecer tu contraseña a <strong style={{ color: 'var(--text-primary)' }}>{email}</strong>
            </p>
            <button className="btn btn-primary w-full" onClick={() => router.push('/auth/login')}>
              Volver al inicio de sesión
            </button>
            <button
              style={{ marginTop: 14, fontSize: 13, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => { setSent(false); setEmail(''); }}
            >
              Usar otro correo
            </button>
          </div>
        ) : (
          <>
            <h1 className="auth-title">Recuperar acceso</h1>
            <p className="auth-subtitle">Te enviaremos un link para restablecer tu contraseña</p>

            <div className="auth-form">
              <div>
                <label className="input-label">Correo electrónico</label>
                <div className="input-wrapper">
                  <Mail size={16} className="input-icon-left" />
                  <input
                    type="email"
                    className={`input-field has-left${error ? ' error' : ''}`}
                    placeholder="tu@email.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError(''); }}
                    onKeyDown={e => e.key === 'Enter' && submit()}
                  />
                </div>
                {error && <p className="input-error">{error}</p>}
              </div>

              <button className="btn btn-primary btn-lg w-full" onClick={submit} disabled={loading}>
                {loading
                  ? <span className="loader" style={{ width: 20, height: 20, borderWidth: 2 }} />
                  : <><span>Enviar instrucciones</span> <ArrowRight size={16} /></>
                }
              </button>
            </div>

            <div className="auth-footer">
              <a onClick={() => router.push('/auth/login')} style={{ cursor: 'pointer' }}>← Volver al inicio de sesión</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
