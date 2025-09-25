<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\EmailVerificationCode;
use App\Mail\VerificationCodeMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $user = Auth::user();
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out successfully']);
    }

    public function forgotPassword(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $status = Password::sendResetLink(
            $request->only('email')
        );

        return $status === Password::RESET_LINK_SENT
            ? response()->json(['message' => 'Reset link sent to your email'])
            : response()->json(['error' => 'Unable to send reset link'], 400);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:8|confirmed',
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                $user->forceFill([
                    'password' => Hash::make($password)
                ]);
                $user->save();
            }
        );

        return $status === Password::PASSWORD_RESET
            ? response()->json(['message' => 'Password reset successfully'])
            : response()->json(['error' => 'Invalid token'], 400);
    }

    // ======================
    // Web form handlers
    // ======================

    public function webLogin(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return back()->withErrors([
                'email' => 'Email tidak ditemukan dalam database.',
            ]);
        }

        if (!Hash::check($request->password, $user->password)) {
            return back()->withErrors([
                'email' => 'Password salah untuk email ini.',
            ]);
        }

        // Cek apakah email sudah diverifikasi (kecuali admin)
        if ($user->role !== 'admin' && !$user->hasVerifiedEmail()) {
            Auth::logout();
            return back()->withErrors([
                'email' => 'Email kamu belum diverifikasi. Silakan cek inbox atau klik "Kirim ulang verifikasi" di halaman login.'
            ])->withInput();
        }

        if (Auth::attempt($request->only('email', 'password'))) {
            $request->session()->regenerate();

            $user = Auth::user();
            switch ($user->role) {
                case 'admin':
                    return redirect('/admin/dashboard');
                case 'vendor':
                    return redirect('/vendor/dashboard');
                case 'user':
                default:
                    return redirect('/user/dashboard');
            }
        }

        return back()->withErrors([
            'email' => 'Autentikasi gagal karena alasan yang tidak diketahui.',
        ]);
    }

    public function webRegister(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|in:user,vendor',
        ]);

        $existingUser = User::where('email', $request->email)->first();

        if ($existingUser) {
            if (! $existingUser->hasVerifiedEmail()) {
                // Buat kode verifikasi baru
                $this->sendVerificationCode($existingUser);
                return redirect()->route('email.verify.form', ['email' => $existingUser->email])
                    ->with('info', 'Email sudah terdaftar tapi belum diverifikasi. Kode verifikasi baru sudah dikirim ke email Anda.');
            }

            return redirect('/')->withErrors(['email' => 'Email sudah digunakan. Silakan login dengan akun Anda.']);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
        ]);

        // Kirim kode verifikasi email
        $this->sendVerificationCode($user);

        return redirect()->route('email.verify.form', ['email' => $user->email, 'sent' => 1])
            ->with('success', 'Akun berhasil dibuat. Kode verifikasi sudah dikirim ke email Anda.');
    }

    public function webForgotPassword(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return back()->withErrors(['email' => 'Email tidak ditemukan di database kami.']);
        }

        $status = Password::sendResetLink($request->only('email'));

        return $status === Password::RESET_LINK_SENT
            ? back()->with('status', 'Kami telah mengirimkan link reset password ke email Anda.')
            : back()->withErrors(['email' => 'Tidak bisa mengirim link reset password.']);
    }

    public function webResetPassword(Request $request)
    {
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:8|confirmed',
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                $user->forceFill(['password' => Hash::make($password)]);
                $user->save();
            }
        );

        return $status === Password::PASSWORD_RESET
            ? redirect('/login')->with('status', 'Password berhasil direset.')
            : back()->withErrors(['email' => 'Token tidak valid.']);
    }

    public function webLogout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect('/');
    }

    private function sendVerificationCode(User $user)
    {
        // Hapus kode verifikasi lama yang belum used
        EmailVerificationCode::where('email', $user->email)
            ->where('used', false)
            ->delete();

        // Buat kode verifikasi baru
        $verificationCode = EmailVerificationCode::create([
            'email' => $user->email,
            'code' => EmailVerificationCode::generateCode(),
            'expires_at' => now()->addMinutes(15), // Kode berlaku 15 menit
            'used' => false,
        ]);

        // Kirim email
        try {
            Mail::to($user->email)->send(new VerificationCodeMail($verificationCode));
        } catch (\Exception $e) {
            // Log error jika gagal kirim email
            \Log::error('Failed to send verification email: ' . $e->getMessage());
        }

        return $verificationCode;
    }
}
