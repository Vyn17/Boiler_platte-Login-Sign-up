import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/axios';
import { FaGoogle, FaFacebook, FaLinkedin } from 'react-icons/fa';

const signupSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  password_confirmation: z.string(),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Password tidak cocok",
  path: ["password_confirmation"],
});

type SignupForm = z.infer<typeof signupSchema>;

const Signup = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupForm) => {
    try {
      await api.post('/register', data);
      alert('Registrasi berhasil! Silakan login.');
      navigate('/login');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Registrasi gagal');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mb-4">
            <span className="text-white text-2xl font-bold">+</span>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Bergabung
          </h2>
          <p className="mt-2 text-gray-600">Buat akun baru Anda</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <input
                {...register('name')}
                type="text"
                placeholder="Nama lengkap"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 bg-gray-50 focus:bg-white"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <input
                {...register('email')}
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 bg-gray-50 focus:bg-white"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <input
                {...register('password')}
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 bg-gray-50 focus:bg-white"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <input
                {...register('password_confirmation')}
                type="password"
                placeholder="Konfirmasi password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 bg-gray-50 focus:bg-white"
              />
              {errors.password_confirmation && <p className="text-red-500 text-sm mt-1">{errors.password_confirmation.message}</p>}
            </div>
          </div>
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
            >
              {isSubmitting ? 'Loading...' : 'Daftar'}
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Atau daftar dengan</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => window.location.href = `/api/auth/redirect/google`}
              className="py-3 px-4 border-2 border-gray-100 rounded-xl bg-white hover:bg-red-50 hover:border-red-200 flex items-center justify-center transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
            >
              <FaGoogle className="text-red-500 text-xl" />
            </button>
            <button
              type="button"
              onClick={() => window.location.href = `/api/auth/redirect/facebook`}
              className="py-3 px-4 border-2 border-gray-100 rounded-xl bg-white hover:bg-blue-50 hover:border-blue-200 flex items-center justify-center transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
            >
              <FaFacebook className="text-blue-600 text-xl" />
            </button>
            <button
              type="button"
              onClick={() => window.location.href = `/api/auth/redirect/linkedin`}
              className="py-3 px-4 border-2 border-gray-100 rounded-xl bg-white hover:bg-blue-50 hover:border-blue-200 flex items-center justify-center transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
            >
              <FaLinkedin className="text-blue-700 text-xl" />
            </button>
          </div>
          
          <div className="text-center">
            <Link to="/login" className="text-purple-600 hover:text-blue-600 font-medium transition-colors duration-200">
              Sudah punya akun? <span className="underline">Masuk</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;