import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';
import { useNotification } from '../hooks/useNotification';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [view, setView] = useState<'login' | 'forgot'>('login');
  const [resetEmail, setResetEmail] = useState('');
  const [resetEmailSent, setResetEmailSent] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();
  const { addNotification } = useNotification();

  const from = location.state?.from?.pathname || "/";

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const user = await auth.login(email, password);
      if (user) {
        addNotification('Login successful!', 'success');
        navigate(from, { replace: true });
      } else {
        addNotification('Invalid email or password.', 'error');
      }
    } catch (err) {
      addNotification('Failed to log in. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call to send reset link
    await new Promise(resolve => setTimeout(resolve, 1000));
    setResetEmailSent(true);
    setIsLoading(false);
    addNotification(`If an account exists for ${resetEmail}, reset instructions have been sent.`, 'success');
  }

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="bg-surface p-8 rounded-lg shadow-lg">
        {view === 'login' ? (
          <>
            <h2 className="text-2xl font-bold text-center text-on-surface mb-6">Login to MarketAI</h2>
            <form onSubmit={handleLoginSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-on-surface-secondary">
                  Email Address
                </label>
                <div className="mt-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-on-surface-secondary">
                  Password
                </label>
                <div className="mt-1">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  />
                  <p className="mt-1 text-xs text-on-surface-secondary">Note: For this demo, any password will work.</p>
                </div>
              </div>
              
              <div className="text-sm text-right">
                <button 
                  type="button" 
                  onClick={() => setView('forgot')} 
                  className="font-medium text-primary hover:text-primary-hover">
                  Forgot your password?
                </button>
              </div>

              <div>
                <Button type="submit" className="w-full" isLoading={isLoading} disabled={isLoading}>
                  Sign in
                </Button>
              </div>
            </form>
            <p className="mt-6 text-center text-sm text-on-surface-secondary">
              Not a member?{' '}
              <Link to="/register" className="font-medium text-primary hover:text-primary-hover">
                Create an account
              </Link>
            </p>
          </>
        ) : (
           <>
            <h2 className="text-2xl font-bold text-center text-on-surface mb-6">Reset Password</h2>
            {resetEmailSent ? (
               <div className="text-center">
                 <p className="text-on-surface-secondary">Password reset instructions have been sent to <strong>{resetEmail}</strong>. Please check your inbox.</p>
               </div>
            ) : (
                <form onSubmit={handleResetSubmit} className="space-y-6">
                <p className="text-sm text-on-surface-secondary">Enter your email address and we will send you a link to reset your password.</p>
                <div>
                    <label htmlFor="reset-email" className="block text-sm font-medium text-on-surface-secondary">
                    Email Address
                    </label>
                    <div className="mt-1">
                    <input
                        id="reset-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                    />
                    </div>
                </div>
                <div>
                    <Button type="submit" className="w-full" isLoading={isLoading} disabled={isLoading}>
                    Send Reset Link
                    </Button>
                </div>
                </form>
            )}
            <p className="mt-6 text-center text-sm text-on-surface-secondary">
              Remember your password?{' '}
              <button onClick={() => { setView('login'); setResetEmailSent(false); }} className="font-medium text-primary hover:text-primary-hover">
                Back to Login
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginPage;