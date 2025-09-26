import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LoginForm } from '../components/auth/LoginForm';
import { useUserStore, useToastStore } from '../stores';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useUserStore();
  const { addToast } = useToastStore();

  const handleLogin = (email: string, password: string) => {
    // Mock authentication - in a real app, this would call an API
    const mockUser = {
      id: '1',
      email: email,
      firstName: 'Demo',
      lastName: 'User',
    };

    // Simulate API call delay
    setTimeout(() => {
      login(mockUser);
      addToast({
        type: 'success',
        title: 'Welcome back!',
        message: 'Successfully logged in to your account.',
      });
      navigate('/'); // Redirect to home page
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2 mb-8">
            <div className="w-12 h-12 rounded-full bg-lemon-green flex items-center justify-center text-white font-bold text-xl">
              E
            </div>
            <span className="text-2xl font-bold text-gradient">
              Exquisite Edibles
            </span>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome back!
          </h2>
          <p className="mt-2 text-gray-600">
            Sign in to your account to continue shopping
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <LoginForm onSubmit={handleLogin} />

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-lemon-green hover:text-lemon-green-dark font-medium"
              >
                Sign up here
              </Link>
            </p>
          </div>
        </div>

        {/* Additional Links */}
        <div className="text-center space-y-2">
          <Link
            to="/products"
            className="text-gray-600 hover:text-lemon-green transition-colors"
          >
            Continue shopping as guest
          </Link>
          <br />
          <Link
            to="/"
            className="text-gray-600 hover:text-lemon-green transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;