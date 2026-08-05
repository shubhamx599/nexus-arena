import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { RiArrowLeftSLine } from '@remixicon/react';
import { useSelector, useDispatch } from 'react-redux';
import { login as loginAction } from '../store/slices/authSlice';

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: ''
  });

  // If user is already logged in, redirect them
  const { isAuthenticated } = useSelector((state) => state.auth);
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEmailSignUp = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.username || !formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      
      if (res.status === 201 && data.success) {
        dispatch(loginAction({ user: data.user, token: data.token }));
        navigate('/');
      } else {
        setError(data.message || 'Registration failed');
        setIsLoading(false);
      }
    } catch (err) {
      console.error('Error during registration:', err);
      setError('Network error. Please try again.');
      setIsLoading(false);
    }
  };

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch('http://localhost:5000/api/auth/google', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ access_token: tokenResponse.access_token }),
        });

        const data = await res.json();
        
        if (data.success) {
          dispatch(loginAction({ user: data.user, token: data.token }));
          navigate('/');
        } else {
          setError(data.message || "Registration failed on server");
          setIsLoading(false);
        }
      } catch (err) {
        console.error("Error during authentication:", err);
        setError("Network error. Please make sure the backend is running.");
        setIsLoading(false);
      }
    },
    onError: () => {
      setError('Google Login Failed. Please try again.');
      setIsLoading(false);
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4 relative overflow-hidden">
      {/* Back Button */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 sm:top-10 sm:left-10 z-50 flex items-center gap-2 text-gray-400 hover:text-primary transition-colors font-orbitron group"
      >
        <div className="w-10 h-10 rounded-full bg-darker/80 border border-primary/20 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all">
          <RiArrowLeftSLine className="w-6 h-6" />
        </div>
        <span className="hidden sm:block text-sm tracking-wider">RETURN TO ARENA</span>
      </Link>

      {/* Background Animated Gradients */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[30rem] h-[30rem] bg-secondary/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="gaming-card p-1">
          <div className="bg-darker/90 backdrop-blur-3xl p-8 sm:p-10 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-50"></div>
            
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <h1 className="text-3xl sm:text-4xl font-bold font-orbitron mb-2">
                  JOIN THE <br/>
                  <span className="text-gradient">ARENA</span>
                </h1>
                <p className="text-gray-400 font-sans mt-3">
                  Create an account to start your journey.
                </p>
              </motion.div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-6 text-sm text-center font-sans"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-6">
              <form onSubmit={handleEmailSignUp} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white font-sans focus:outline-none focus:border-[#00ff88] transition-all"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white font-sans focus:outline-none focus:border-[#00ff88] transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white font-sans focus:outline-none focus:border-[#00ff88] transition-all"
                  />
                </div>
                <div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white font-sans focus:outline-none focus:border-[#00ff88] transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-6 py-3 bg-[#00ff88] text-black font-bold font-orbitron rounded hover:bg-[#00ff88]/80 transition-colors disabled:opacity-50"
                >
                  {isLoading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
                </button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-700/50"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-darker/90 text-gray-500 font-sans">Or sign up with Google</span>
                </div>
              </div>

              <button 
                onClick={() => login()}
                disabled={isLoading}
                type="button"
                className="w-full relative group px-6 py-4 flex items-center justify-center gap-3 bg-dark/50 border border-primary/30 rounded-xl hover:border-primary transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-primary/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <svg className="w-6 h-6 relative z-10" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    <span className="font-bold text-white font-orbitron tracking-wide relative z-10 text-sm sm:text-base">
                      GOOGLE SIGN UP
                    </span>
                  </>
                )}
              </button>

              <div className="text-center mt-4">
                <p className="text-gray-400 font-sans text-sm">
                  Already have an account?{' '}
                  <Link to="/signin" className="text-primary hover:underline font-bold">
                    Sign In
                  </Link>
                </p>
              </div>
            </div>

          </div>
        </div>
        
        <p className="text-center mt-6 text-xs text-gray-500 font-sans">
          By signing up, you agree to our <a href="/terms" className="text-primary hover:underline">Terms of Service</a> and <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>.
        </p>
      </motion.div>
    </div>
  );
};

export default SignUp;
