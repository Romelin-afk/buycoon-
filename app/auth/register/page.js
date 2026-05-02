'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAuth, useToast } from '@/store/AppStore';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { show } = useToast();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ['', 'Débil', 'Regular', 'Buena', 'Excelente'][strength];
  const strengthColor = ['', '#E01A4F', '#fbbf24', '#716BC9', '#34d399'][strength];

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.length < 3) e.name = 'Nombre demasiado corto';
    if (!form.email.includes('@')) e.email = 'Email inválido';
    if (form.password.length < 6) e.password = 'Mínimo 6 caracteres';
    if (form.password !== form.confirm) e.confirm = 'Las contraseñas no coinciden';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      show('¡Cuenta creada! Bienvenido a BuyCoon! 🦝', 'success', 3000);
      router.push('/');
    } catch (err) {
      show(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{ position: 'relative', zIndex: 1 }}>
      <div className="bg-aura" />

      <div className="auth-card glass-strong anim-scale-in" style={{ maxWidth: 460 }}>
        <button
          className="btn btn-ghost btn-sm"
          style={{ position: 'absolute', top: 20, left: 20, display: 'flex', alignItems: 'center', gap: 5 }}
          onClick={() => router.push('/')}
        >
          <ArrowLeft size={14} /> Inicio
        </button>

        <div className="auth-logo">
          <Image src="/logos/icon-white.png" alt="BuyCoon!" width={48} height={48} style={{ filter: 'drop-shadow(0 0 16px rgba(113,107,201,0.5))', borderRadius: 12 }} />
        </div>

        <h1 className="auth-title">Crear cuenta</h1>
        <p className="auth-subtitle">Únete a BuyCoon! gratis y empieza hoy</p>

        <div className="auth-form">
          {/* Name */}
          <div>
            <label className="input-label">Nombre completo</label>
            <div className="input-wrapper">
              <User size={16} className="input-icon-left" />
              <input
                type="text"
                className={`input-field has-left${errors.name ? ' error' : ''}`}
                placeholder="Tu nombre"
                value={form.name}
                onChange={e => set('name', e.target.value)}
              />
            </div>
            {errors.name && <p className="input-error">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="input-label">Correo electrónico</label>
            <div className="input-wrapper">
              <Mail size={16} className="input-icon-left" />
              <input
                type="email"
                className={`input-field has-left${errors.email ? ' error' : ''}`}
                placeholder="tu@email.com"
                value={form.email}
                onChange={e => set('email', e.target.value)}
              />
            </div>
            {errors.email && <p className="input-error">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="input-label">Contraseña</label>
            <div className="input-wrapper">
              <Lock size={16} className="input-icon-left" />
              <input
                type={showPwd ? 'text' : 'password'}
                className={`input-field has-left has-right${errors.password ? ' error' : ''}`}
                placeholder="Mínimo 6 caracteres"
                value={form.password}
                onChange={e => set('password', e.target.value)}
              />
              <button className="input-icon-right" onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {form.password && (
              <div style={{ marginTop: 8 }}>
                <div style={{ height: 3, background: 'var(--surface-1)', borderRadius: 'var(--r-full)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${strength * 25}%`, background: strengthColor, borderRadius: 'var(--r-full)', transition: 'all 0.3s' }} />
                </div>
                <span style={{ fontSize: 11, color: strengthColor, marginTop: 3, display: 'block' }}>{strengthLabel}</span>
              </div>
            )}
            {errors.password && <p className="input-error">{errors.password}</p>}
          </div>

          {/* Confirm */}
          <div>
            <label className="input-label">Confirmar contraseña</label>
            <div className="input-wrapper">
              <Lock size={16} className="input-icon-left" />
              <input
                type="password"
                className={`input-field has-left${errors.confirm ? ' error' : ''}`}
                placeholder="Repite tu contraseña"
                value={form.confirm}
                onChange={e => set('confirm', e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submit()}
              />
              {form.confirm && form.confirm === form.password && (
                <CheckCircle2 size={15} className="input-icon-right" style={{ color: '#34d399', pointerEvents: 'none' }} />
              )}
            </div>
            {errors.confirm && <p className="input-error">{errors.confirm}</p>}
          </div>

          {/* Terms */}
          <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.5 }}>
            Al registrarte aceptas nuestros <span style={{ color: 'var(--brand-primary)', cursor: 'pointer' }}>Términos de uso</span> y <span style={{ color: 'var(--brand-primary)', cursor: 'pointer' }}>Política de privacidad</span>
          </p>

          <button className="btn btn-primary btn-lg w-full" onClick={submit} disabled={loading}>
            {loading
              ? <span className="loader" style={{ width: 20, height: 20, borderWidth: 2 }} />
              : <><span>Crear cuenta gratis</span> <ArrowRight size={16} /></>
            }
          </button>
        </div>

        <div className="auth-footer">
          ¿Ya tienes cuenta? <a onClick={() => router.push('/auth/login')} style={{ cursor: 'pointer' }}>Ingresar</a>
        </div>
      </div>
    </div>
  );
}
