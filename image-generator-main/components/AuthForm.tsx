import React, 'react';

interface AuthFormProps {
  mode: 'signIn' | 'signUp';
  setMode: (mode: 'signIn' | 'signUp') => void;
  onSubmit: (email: string, password: string) => void;
  isLoading: boolean;
}

const AuthForm: React.FC<AuthFormProps> = ({ mode, setMode, onSubmit, isLoading }) => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      onSubmit(email, password);
    }
  };

  const isSigningIn = mode === 'signIn';
  const title = isSigningIn ? 'Welcome Back!' : 'Create Your Account';
  const subtitle = isSigningIn ? 'Sign in to continue to StellarAI.' : 'Get started with your own image gallery.';
  const buttonText = isSigningIn ? 'Sign In' : 'Sign Up';
  const toggleText = isSigningIn ? "Don't have an account?" : 'Already have an account?';
  const toggleActionText = isSigningIn ? 'Sign Up' : 'Sign In';

  return (
    <div className="w-full max-w-md text-center bg-slate-800/50 p-8 rounded-2xl shadow-2xl border border-slate-700/50">
      <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
      <p className="text-slate-400 mb-6">{subtitle}</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 text-slate-200 bg-slate-800 border-2 border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-slate-500"
          disabled={isLoading}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full px-4 py-3 text-slate-200 bg-slate-800 border-2 border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-slate-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !email.trim() || !password.trim()}
          className="w-full px-8 py-3 font-semibold text-white bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            buttonText
          )}
        </button>
      </form>
      <p className="mt-6 text-sm text-slate-400">
        {toggleText}{' '}
        <button
          onClick={() => setMode(isSigningIn ? 'signUp' : 'signIn')}
          className="font-medium text-indigo-400 hover:text-indigo-300"
          disabled={isLoading}
        >
          {toggleActionText}
        </button>
      </p>
    </div>
  );
};

export default AuthForm;
