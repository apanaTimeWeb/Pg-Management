'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { superadminLoginAuthenticationCredentialsSchema } from '@/app/frontend_superadmin/superadmin_login/login_authentication/schemas/superadmin_login_authentication_credentials.schemas';
import type { SuperadminLoginAuthenticationCredentials } from '@/app/frontend_superadmin/superadmin_login/login_authentication/schemas/superadmin_login_authentication_credentials.schemas';
import { Shield, Eye, EyeOff } from 'lucide-react';

import type { SuperadminLoginAuthenticationHostInput } from '@/app/frontend_superadmin/superadmin_login/login_authentication/contracts/host-stubs';
export function SuperadminLoginAuthenticationMain({ navigation, signIn, onNavigate, themeToggle, homeLink }: SuperadminLoginAuthenticationHostInput) {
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
      setShowPassword(false);
      onNavigate(navigation.dashboardHref);
    } catch {
      resetField('password');
      setShowPassword(false);
      setError('Sign-in failed. Verify your demonstration credentials.');
    }
  }, () => setError(''));

  return (
    <div className="min-h-screen flex bg-page text-text-primary font-sans">
      
      {/* Left side: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative z-10">
        
        <div className="absolute top-8 right-8 lg:hidden">{themeToggle}</div>
        <div className="absolute top-8 left-8 lg:left-16">
          {homeLink ?? <a href="/" className="font-bold text-2xl tracking-tight text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><span className="text-text-primary">Smart</span>PG</a>}
        </div>

        <div className="w-full max-w-md mx-auto mt-16">
          <div className="inline-flex items-center justify-center p-3 bg-danger-bg rounded-xl mb-6 border border-danger shadow-sm">
            <Shield className="w-8 h-8 text-danger" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight mb-2">
            Platform Admin
          </h1>
          <p className="text-sm text-text-secondary mb-8">
            Local demonstration sign-in. Production authentication and server authorization are not connected.
          </p>

          <form className="space-y-5" onSubmit={handleLogin} noValidate>
            <div>
              <label htmlFor="superadmin-login-email" className="block text-sm font-semibold text-text-primary mb-1">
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
                className="w-full px-4 py-3 border border-border bg-input rounded-[var(--radius-sm)] shadow-sm placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-border-focus focus:border-transparent text-text-primary motion-safe:transition-all focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                placeholder="admin@smartpg.com"
              />
              {errors.email && <p id="superadmin-login-email-error" role="alert" className="text-sm text-danger">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="superadmin-login-password" className="block text-sm font-semibold text-text-primary mb-1">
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
                  className="w-full px-4 py-3 pr-12 border border-border bg-input rounded-[var(--radius-sm)] shadow-sm placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-border-focus focus:border-transparent text-text-primary motion-safe:transition-all focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 min-w-[44px] px-3 flex items-center justify-center text-text-secondary hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p id="superadmin-login-password-error" role="alert" className="text-sm text-danger">{errors.password.message}</p>}
            </div>

            {error && (
              <div role="alert" className="text-danger text-sm bg-danger-bg border border-danger p-3 rounded-[var(--radius-sm)] flex items-center gap-2">
                <Shield className="w-4 h-4" /> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-[var(--radius-sm)] shadow-lg text-sm font-bold text-text-primary bg-primary-subtle border border-border hover:bg-overlay focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-border-focus disabled:opacity-70 motion-safe:transition-all motion-safe:hover:-translate-y-0.5 mt-4 flex justify-center items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
            >
              {isSubmitting ? 'Authenticating...' : 'Access Console'}
            </button>
          </form>
          
          <p className="mt-8 text-sm text-text-secondary">Use demonstration credentials only. Do not enter a real password.</p>
        </div>
      </div>

      {/* Right side: role context */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-card border-l border-border items-center justify-center">
        
        <div className="absolute top-8 right-8 z-20">{themeToggle}</div>

        <div className="relative z-10 p-12 max-w-lg text-center text-text-primary">
          <h3 className="text-4xl font-bold mb-4 leading-tight">System Control Center</h3>
          <p className="text-lg text-text-secondary opacity-90 leading-relaxed">
            Monitor infrastructure, manage enterprise subscriptions, and oversee the entire SmartPG multi-tenant ecosystem.
          </p>
          
          <div className="mt-12 grid grid-cols-2 gap-4 text-left">
            <div className="bg-overlay backdrop-blur-sm rounded-xl p-4 border border-border">
              <div className="font-bold text-2xl text-danger mb-1">Security</div>
              <div className="text-xs text-text-secondary uppercase tracking-wider">Production security unverified</div>
            </div>
            <div className="bg-overlay backdrop-blur-sm rounded-xl p-4 border border-border">
              <div className="font-bold text-2xl text-danger mb-1">Deployment</div>
              <div className="text-xs text-text-secondary uppercase tracking-wider">Deployment scale unverified</div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
