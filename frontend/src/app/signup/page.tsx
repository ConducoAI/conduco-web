'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Brain, Eye, EyeOff, AlertCircle, Building, User, Mail, Lock, CheckCircle } from 'lucide-react';

interface SignUpData {
  organisationName: string;
  organisationSlug: string;
  adminName: string;
  adminEmail: string;
  adminPassword: string;
  confirmPassword: string;
}

export default function SignUpPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<SignUpData>({
    organisationName: '',
    organisationSlug: '',
    adminName: '',
    adminEmail: '',
    adminPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1); // Multi-step form
  const [isSuccess, setIsSuccess] = useState(false);

  // Auto-generate slug from organisation name
  useEffect(() => {
    if (formData.organisationName && !formData.organisationSlug) {
      const slug = formData.organisationName
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim('-');
      setFormData(prev => ({ ...prev, organisationSlug: slug }));
    }
  }, [formData.organisationName, formData.organisationSlug]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(''); // Clear error on input
  };

  const validateStep1 = () => {
    if (!formData.organisationName || formData.organisationName.length < 2) {
      setError('Organisation name must be at least 2 characters');
      return false;
    }
    if (!formData.organisationSlug || formData.organisationSlug.length < 2) {
      setError('Organisation slug must be at least 2 characters');
      return false;
    }
    if (!/^[a-z0-9-]+$/.test(formData.organisationSlug)) {
      setError('Organisation slug can only contain lowercase letters, numbers, and hyphens');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.adminName || formData.adminName.length < 2) {
      setError('Your name must be at least 2 characters');
      return false;
    }
    if (!formData.adminEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.adminEmail)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!formData.adminPassword || formData.adminPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return false;
    }
    if (formData.adminPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handlePreviousStep = () => {
    setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep2()) return;

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/v1/organisations/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          organisation: {
            name: formData.organisationName,
            slug: formData.organisationSlug,
          },
          admin: {
            name: formData.adminName,
            email: formData.adminEmail,
            password: formData.adminPassword,
          }
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        // Redirect to login after 3 seconds
        setTimeout(() => {
          router.push('/login?message=signup-success');
        }, 3000);
      } else {
        const errorData = await response.json().catch(() => ({}));
        setError(errorData.message || 'Failed to create organisation. Please try again.');
      }
    } catch (error) {
      console.error('Sign up error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <CheckCircle className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Organisation Created!</h2>
          <p className="text-gray-300 mb-8">
            Your organisation <span className="text-yellow-400 font-semibold">{formData.organisationName}</span> has been created successfully.
          </p>
          <p className="text-gray-400 text-sm">
            Redirecting to login page...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <img
            src="/conducoai-logo.png"
            alt="ConducoAI Logo"
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '12px'
            }}
            className="mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-white mb-2">Create Your Organisation</h1>
          <p className="text-gray-400">
            {step === 1 ? 'Enter your organisation details' : 'Create your admin account'}
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            step >= 1 ? 'bg-yellow-400 text-black' : 'bg-gray-700 text-gray-400'
          }`}>
            <Building className="h-4 w-4" />
          </div>
          <div className={`w-16 h-1 mx-2 ${
            step >= 2 ? 'bg-yellow-400' : 'bg-gray-700'
          }`} />
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            step >= 2 ? 'bg-yellow-400 text-black' : 'bg-gray-700 text-gray-400'
          }`}>
            <User className="h-4 w-4" />
          </div>
        </div>

        {/* Form */}
        <form onSubmit={step === 1 ? handleNextStep : handleSubmit} className="space-y-6">
          {step === 1 ? (
            // Step 1: Organisation Details
            <>
              <div>
                <label htmlFor="organisationName" className="block text-sm font-medium text-gray-300 mb-2">
                  Organisation Name
                </label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    id="organisationName"
                    name="organisationName"
                    value={formData.organisationName}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="Acme Corporation"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="organisationSlug" className="block text-sm font-medium text-gray-300 mb-2">
                  Organisation URL Slug
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                    conducoai.com/
                  </div>
                  <input
                    type="text"
                    id="organisationSlug"
                    name="organisationSlug"
                    value={formData.organisationSlug}
                    onChange={handleInputChange}
                    className="w-full pl-32 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="acme-corporation"
                    required
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  This will be your unique organisation identifier
                </p>
              </div>
            </>
          ) : (
            // Step 2: Admin Account Details
            <>
              <div>
                <label htmlFor="adminName" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    id="adminName"
                    name="adminName"
                    value={formData.adminName}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adminEmail" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    id="adminEmail"
                    name="adminEmail"
                    value={formData.adminEmail}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="admin@acme.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adminPassword" className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="adminPassword"
                    name="adminPassword"
                    value={formData.adminPassword}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-12 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Must be at least 8 characters
                </p>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-12 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Error Message */}
          {error && (
            <div className="flex items-center space-x-2 p-3 bg-red-500/20 border border-red-500 rounded-lg">
              <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
              <span className="text-red-400 text-sm">{error}</span>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex space-x-4">
            {step === 2 && (
              <button
                type="button"
                onClick={handlePreviousStep}
                className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                disabled={isLoading}
              >
                Back
              </button>
            )}
            <button
              type={step === 1 ? "button" : "submit"}
              onClick={step === 1 ? handleNextStep : undefined}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 shadow-lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <Brain className="h-5 w-5 mr-2 animate-pulse" />
                  {step === 1 ? 'Processing...' : 'Creating Organisation...'}
                </span>
              ) : (
                step === 1 ? 'Next' : 'Create Organisation'
              )}
            </button>
          </div>
        </form>

        {/* Login Link */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Already have an organisation?{' '}
            <a href="/login" className="text-yellow-400 hover:text-yellow-300 transition-colors">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
