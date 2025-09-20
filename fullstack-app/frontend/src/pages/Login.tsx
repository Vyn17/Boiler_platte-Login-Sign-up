import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import React from 'react';
import { FaGoogle, FaFacebook, FaLinkedin, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import api from '../lib/axios';

const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

type LoginForm = z.infer<typeof loginSchema>;

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      const response = await api.post('/login', data);
      login(response.data.token);
      navigate('/dashboard');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Login gagal');
    }
  };

  const handleSocialLogin = (provider: string) => {
    window.location.href = `/api/auth/redirect/${provider}`;
  };

  // Handle callback token from URL
  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      login(token);
      navigate('/dashboard');
    }
  }, [login, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <span className="text-white text-2xl font-bold">A</span>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Selamat Datang
          </h2>
          <p className="mt-2 text-gray-600">Masuk ke akun Anda</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <input
                {...register('email')}
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-gray-50 focus:bg-white"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <input
                {...register('password')}
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-gray-50 focus:bg-white"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>
          </div>
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
            >
              {isSubmitting ? 'Loading...' : 'Masuk'}
            </button>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Atau masuk dengan</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleSocialLogin('google')}
              className="w-full py-3 px-4 border-2 border-gray-100 rounded-xl text-gray-700 bg-white hover:bg-red-50 hover:border-red-200 flex items-center justify-center gap-3 transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
            >
              <FaGoogle className="text-red-500 text-lg" />
              <span className="font-medium">Google</span>
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin('facebook')}
              className="w-full py-3 px-4 border-2 border-gray-100 rounded-xl text-gray-700 bg-white hover:bg-blue-50 hover:border-blue-200 flex items-center justify-center gap-3 transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
            >
              <FaFacebook className="text-blue-600 text-lg" />
              <span className="font-medium">Facebook</span>
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin('linkedin')}
              className="w-full py-3 px-4 border-2 border-gray-100 rounded-xl text-gray-700 bg-white hover:bg-blue-50 hover:border-blue-200 flex items-center justify-center gap-3 transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
            >
              <FaLinkedin className="text-blue-700 text-lg" />
              <span className="font-medium">LinkedIn</span>
            </button>
          </div>
          <div className="text-center space-y-2">
            <Link to="/signup" className="text-blue-600 hover:text-purple-600 font-medium transition-colors duration-200">
              Belum punya akun? <span className="underline">Daftar</span>
            </Link>
            <br />
            <Link to="/forgot-password" className="text-gray-500 hover:text-blue-600 text-sm transition-colors duration-200">
              Lupa password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;