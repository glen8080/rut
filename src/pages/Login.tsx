import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon, Button, Input } from '../components/ui';
import { useAuth } from '../context/AuthContext';

export function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const success = await login(username, password);
    
    if (success) {
      navigate('/');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="relative flex min-h-screen w-full bg-white dark:bg-dark-bg">
      <div className="flex flex-1">
        {/* Brand Side */}
        <div className="hidden lg:flex flex-1 flex-col items-center justify-center bg-primary text-white relative overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop')" }}
          />
          <div className="z-10 text-center px-10">
            <div className="mb-6 inline-flex p-4 bg-white/10 rounded-full backdrop-blur-sm border border-white/20">
              <Icon name="grid_view" className="text-6xl" />
            </div>
            <h1 className="text-4xl font-bold mb-2">RUTMIS</h1>
            <p className="text-xl opacity-90">Reaching the Unreached Tanzania</p>
            <p className="mt-4 text-sm opacity-75 max-w-md mx-auto">
              Streamlining operations, enhancing accountability, and driving impact through digital transformation.
            </p>
          </div>
        </div>

        {/* Form Side */}
        <div className="flex flex-1 flex-col justify-center px-8 sm:px-12 lg:px-24 dark:bg-dark-surface">
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">
              Welcome Back
            </h2>
            <p className="text-slate-500 mb-8">Please enter your details to sign in.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Username or Email"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <div>
                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="flex justify-end mt-1">
                  <a href="#" className="text-xs text-primary font-semibold hover:underline">
                    Forgot Password?
                  </a>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full h-12"
                disabled={isLoading}
              >
                <span>{isLoading ? 'Signing In...' : 'Sign In'}</span>
                <Icon name="arrow_forward" className="text-sm" />
              </Button>
            </form>

            <p className="mt-8 text-center text-xs text-slate-400">
              © 2025 RUT Tanzania. Internal System.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

