<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class SocialAuthController extends Controller
{
<<<<<<< HEAD


=======
>>>>>>> 4e7edc4 (Menghubungkan ke akun gmail)
    public function redirect($provider)
    {
        $validProviders = ['google', 'facebook', 'linkedin'];
        
        if (!in_array($provider, $validProviders)) {
<<<<<<< HEAD
            return redirect('/login')->with('error', 'Invalid provider');
        }

        // Cek apakah credentials dikonfigurasi
        $clientId = config("services.{$provider}.client_id");
        if (!$clientId || $clientId === 'null' || str_starts_with($clientId, 'demo_')) {
            return $this->simulateOAuth($provider);
        }

        try {
            return Socialite::driver($provider)->redirect();
        } catch (\Exception $e) {
            return redirect('/login')->with('error', ucfirst($provider) . ' login failed: ' . $e->getMessage());
        }
    }

    private function simulateOAuth($provider)
    {
        $user = User::firstOrCreate(
            ['email' => "demo_{$provider}@example.com"],
            [
                'name' => ucfirst($provider) . ' Demo User',
                'provider' => $provider,
                'provider_id' => 'demo_' . $provider . '_123',
                'email_verified_at' => now(),
            ]
        );

        Auth::login($user);
        return redirect('/dashboard')->with('success', 'Successfully logged in with ' . ucfirst($provider) . ' (Demo)');
=======
            return response()->json(['error' => 'Invalid provider'], 400);
        }

        return Socialite::driver($provider)->redirect();
>>>>>>> 4e7edc4 (Menghubungkan ke akun gmail)
    }

    public function callback($provider)
    {
        try {
            $socialUser = Socialite::driver($provider)->user();
            
            $user = User::where('email', $socialUser->getEmail())->first();
            
            if ($user) {
                // Update existing user with provider info
                $user->update([
                    'provider' => $provider,
                    'provider_id' => $socialUser->getId(),
                ]);
            } else {
                // Create new user
                $user = User::create([
                    'name' => $socialUser->getName(),
                    'email' => $socialUser->getEmail(),
                    'provider' => $provider,
                    'provider_id' => $socialUser->getId(),
                    'email_verified_at' => now(),
                ]);
            }

            Auth::login($user);
            
<<<<<<< HEAD
            return redirect('/dashboard');
            
        } catch (\Exception $e) {
            return redirect('/login')->with('error', 'Social login failed');
=======
            $token = $user->createToken('auth_token')->plainTextToken;
            
            return redirect(env('FRONTEND_URL') . '/auth/callback?token=' . $token);
            
        } catch (\Exception $e) {
            return redirect(env('FRONTEND_URL') . '/login?error=social_login_failed');
>>>>>>> 4e7edc4 (Menghubungkan ke akun gmail)
        }
    }
}