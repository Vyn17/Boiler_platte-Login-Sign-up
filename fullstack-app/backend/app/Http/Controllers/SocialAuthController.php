<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class SocialAuthController extends Controller
{
    public function redirect($provider)
    {
        $validProviders = ['google', 'facebook', 'linkedin'];
        
        if (!in_array($provider, $validProviders)) {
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
            
            switch ($user->role) {
                case 'admin':
                    return redirect('/admin/dashboard');
                case 'vendor':
                    return redirect('/vendor/dashboard');
                case 'user':
                default:
                    return redirect('/user/dashboard');
            }
            
        } catch (\Exception $e) {
            return redirect('/login')->with('error', 'Social login failed');
        }
    }
}