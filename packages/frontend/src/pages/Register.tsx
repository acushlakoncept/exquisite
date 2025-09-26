import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RegisterForm } from '../components/auth/RegisterForm';
import { useUserStore } from '../stores';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useUserStore();

  const handleRegister = (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
  }) => {
    // Mock registration - in a real app, this would call an API
    const newUser = {
      id: Date.now().toString(), // Generate a simple ID
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
    };

    // Simulate API call delay
    setTimeout(() => {
      login(newUser);
      alert('Account created successfully! Welcome to Exquisite Edibles!'); // Will be replaced with toast notifications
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
            Create your account
          </h2>
          <p className="mt-2 text-gray-600">
            Join us to start enjoying healthy, delicious foods
          </p>
        </div>

        {/* Register Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <RegisterForm onSubmit={handleRegister} />

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-lemon-green hover:text-lemon-green-dark font-medium"
              >
                Sign in here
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

        {/* Terms */}
        <div className="text-center text-sm text-gray-500">
          <p>
            By creating an account, you agree to our{' '}
            <a href="#" className="text-lemon-green hover:text-lemon-green-dark">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-lemon-green hover:text-lemon-green-dark">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;