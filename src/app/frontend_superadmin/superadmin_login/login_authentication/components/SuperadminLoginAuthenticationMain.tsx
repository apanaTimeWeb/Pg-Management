'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { superadminLoginAuthenticationCredentialsSchema } from '@/app/frontend_superadmin/superadmin_login/login_authentication/schemas/superadmin_login_authentication_credentials.schemas';
import type { SuperadminLoginAuthenticationCredentials } from '@/app/frontend_superadmin/superadmin_login/login_authentication/schemas/superadmin_login_authentication_credentials.schemas';
import { Shield, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

import type { SuperadminLoginAuthenticationHostInput } from '@/app/frontend_superadmin/superadmin_login/login_authentication/contracts/host-stubs';
export function SuperadminLoginAuthenticationMain({ navigation, signIn, onNavigate, themeToggle }: SuperadminLoginAuthenticationHostInput) {
  const { register, handleSubmit, resetField, formState: { errors, isSubmitting } } = useForm<SuperadminLoginAuthenticationCredentials>({
    resolver: zodResolver(superadminLoginAuthenticationCredentialsSchema),
    defaultValues: { email: '', password: '' },
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const handleLogin = handleSubmit(credentials => {
    setError('');
    try {
      signIn(credentials);
      resetField('password');
      onNavigate(navigation.dashboardHref);
    } catch {
      resetField('password');
      setShowPassword(false);
      setError('Sign-in failed. Verify your demonstration credentials.');
    }
  }, () => setError(''));

  return (
    <div className="home-theme min-h-screen flex bg-[var(--bg-light)] font-sans">
      
      {/* Left side: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative z-10">
        
        <div className="absolute top-8 right-8 lg:hidden">{themeToggle}</div>
        <div className="absolute top-8 left-8 lg:left-16">
          <Link href="/" className="font-bold text-2xl tracking-tight text-[var(--primary-navy)]">
            <span style={{ color: 'var(--primary-teal)' }}>Smart</span>PG
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto mt-16">
          <div className="inline-flex items-center justify-center p-3 bg-red-50 rounded-xl mb-6 border border-red-100 shadow-sm">
            <Shield className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--primary-navy)] tracking-tight mb-2">
            Platform Admin
          </h2>
          <p className="text-sm text-[var(--text-medium)] mb-8">
            Local demonstration sign-in. Production authentication and server authorization are not connected.
          </p>

          <form className="space-y-5" onSubmit={handleLogin} noValidate>
            <div>
              <label htmlFor="superadmin-login-email" className="block text-sm font-semibold text-[var(--text-dark)] mb-1">
                Admin Email
              </label>
              <input
                type="email"
                autoComplete="username"
                aria-label="Admin Email"
                id="superadmin-login-email"
                required
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "superadmin-login-email-error" : undefined}
                {...register("email")}
                className="w-full px-4 py-3 border border-gray-200 rounded-[var(--radius-sm)] shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-teal)] focus:border-transparent text-gray-800 transition-all"
                placeholder="admin@smartpg.com"
              />
              {errors.email && <p id="superadmin-login-email-error" role="alert" className="text-sm text-red-600">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="superadmin-login-password" className="block text-sm font-semibold text-[var(--text-dark)] mb-1">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  aria-label="Admin Password"
                  id="superadmin-login-password"
                  required
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? "superadmin-login-password-error" : undefined}
                  {...register("password")}
                  className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-[var(--radius-sm)] shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-teal)] focus:border-transparent text-gray-800 transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p id="superadmin-login-password-error" role="alert" className="text-sm text-red-600">{errors.password.message}</p>}
            </div>

            {error && (
              <div role="alert" className="text-red-600 text-sm bg-red-50 border border-red-100 p-3 rounded-[var(--radius-sm)] flex items-center gap-2">
                <Shield className="w-4 h-4" /> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-[var(--radius-sm)] shadow-lg text-sm font-bold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-70 transition-all transform hover:-translate-y-0.5 mt-4 flex justify-center items-center gap-2"
            >
              {isSubmitting ? 'Authenticating...' : 'Access Console'}
            </button>
          </form>
          
          <p className="mt-8 text-sm text-text-secondary">Use demonstration credentials only. Do not enter a real password.</p>
        </div>
      </div>

      {/* Right side: Dynamic Gradient / Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[var(--primary-navy)] items-center justify-center">
        {/* Dynamic Abstract Shapes for SuperAdmin */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30" style={{ background: 'linear-gradient(135deg, #7F1D1D 0%, #1A3A5C 100%)' }}></div>
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-red-500 blur-[120px] opacity-40 mix-blend-screen"></div>
        <div className="absolute bottom-[10%] -left-[20%] w-[60%] h-[60%] rounded-full bg-[var(--primary-teal)] blur-[120px] opacity-30 mix-blend-screen"></div>
        
        <div className="absolute top-8 right-8 z-20">{themeToggle}</div>

        <div className="relative z-10 p-12 max-w-lg text-center text-white">
          <h3 className="text-4xl font-bold mb-4 leading-tight">System Control Center</h3>
          <p className="text-lg text-red-100 opacity-90 leading-relaxed">
            Monitor infrastructure, manage enterprise subscriptions, and oversee the entire SmartPG multi-tenant ecosystem.
          </p>
          
          <div className="mt-12 grid grid-cols-2 gap-4 text-left">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="font-bold text-2xl text-red-400 mb-1">Security</div>
              <div className="text-xs text-red-100 uppercase tracking-wider">Production security unverified</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="font-bold text-2xl text-red-400 mb-1">Deployment</div>
              <div className="text-xs text-red-100 uppercase tracking-wider">Deployment scale unverified</div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
