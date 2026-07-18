import React, { useState, useContext } from 'react';
import { KeyRound, ShieldCheck, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { AuthContext } from '../Providers/AuthProvider';
import { ToastContainer, toast } from 'react-toastify';
import GoogleSignIn from '../ShareComponent/GoogleSignIn/GoogleSignIn';

interface LoginPageProps {
  onLoginSuccess: (username: string, email: string) => void;
  onNavigate: (page: string) => void;
}

export default function LoginPage({ onLoginSuccess, onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn } = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Authenticate with Firebase
      const result = await signIn(email, password);
      const user = result.user;
      
      const displayName = user.displayName || email.split('@')[0];
      
      setSuccess(true);
      toast.success(`Welcome back, ${displayName}!`, {
        position: 'top-right',
        autoClose: 1500,
        theme: 'colored'
      });

      setTimeout(() => {
        setLoading(false);
        onLoginSuccess(displayName, email);
        onNavigate('home');
      }, 1500);

    } catch (error: any) {
      console.error("Login failed:", error);
      toast.error(error.message || "Invalid credentials. Please try again.", {
        position: 'top-right',
        autoClose: 3000,
        theme: 'colored'
      });
      setLoading(false);
    }
  };


  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('A password reset code has been sent to your simulated mail inbox successfully.');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 font-sans text-left animate-fade-in">
      <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col gap-6">
        
        {/* Header */}
        <div className="text-center">
          <div className="w-12 h-12 bg-green-50 text-[#2fae4e] rounded-full flex items-center justify-center mx-auto text-xl mb-3 shadow-inner">
            <KeyRound className="w-5 h-5 stroke-[2.5]" />
          </div>
          <h2 className="heading-display text-xl font-black text-gray-900 uppercase">SIGN IN TO YOUR ACCOUNT</h2>
          <p className="text-xs text-gray-400 mt-1 font-semibold leading-relaxed">
            Welcome back tech partner! Enter your credentials to manage orders and access the exclusive Swoo Members club.
          </p>
        </div>

        {/* Success animation */}
        {success && (
          <div className="bg-green-50 border border-green-100 text-[#2fae4e] text-xs font-bold p-4 rounded-lg flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 animate-bounce" />
            Signature authenticated! Opening dashboard...
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Email */}
          <div>
            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Email Address *</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. administrator@gmail.com"
                className="w-full text-xs border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <label className="block text-[11px] font-bold text-gray-500 uppercase">Password *</label>
              <button
                onClick={handleForgotPassword}
                className="text-[11px] font-bold text-[#e02020] hover:underline uppercase cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full text-xs border border-gray-200 rounded-lg pl-9 pr-10 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <label className="flex items-center gap-2 cursor-pointer py-1 text-xs text-gray-500 font-bold leading-normal">
            <input type="checkbox" className="w-4 h-4 text-[#2fae4e] focus:ring-[#2fae4e] rounded" defaultChecked />
            <span>Keep me signed in on this workstation.</span>
          </label>

          {/* Log in button */}
          <button
            id="login-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-extrabold uppercase py-3 rounded-xl shadow transition-colors cursor-pointer text-center mt-2 disabled:opacity-50"
          >
            {loading ? "AUTHENTICATING..." : "LOG IN"}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="flex-shrink mx-3 text-gray-400 text-[10px] font-bold uppercase tracking-wider">or</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        {/* Google Sign In */}
        <GoogleSignIn onSuccess={(user) => {
          onLoginSuccess(user.displayName || user.email.split('@')[0], user.email);
          onNavigate('home');
        }} />

        {/* Link back to signup */}
        <div className="border-t border-gray-100 pt-4 text-center">
          <p className="text-xs text-gray-500 font-bold">
            Don't have an account?{' '}
            <button
              onClick={() => onNavigate('register')}
              className="text-[#2fae4e] hover:underline uppercase font-extrabold cursor-pointer"
            >
              Sign Up
            </button>
          </p>
        </div>

        <ToastContainer aria-label="Notifications" />
      </div>
    </div>
  );
}
