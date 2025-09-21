<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

// Auth views
Route::get('/login', function () {
    return view('auth.login');
})->name('login');

Route::get('/register', function () {
    return view('auth.register');
})->name('register');

Route::get('/forgot-password', function () {
    return view('auth.forgot-password');
})->name('password.request');

Route::get('/reset-password/{token}', function (Request $request, string $token) {
    return view('auth.reset-password', ['token' => $token, 'email' => $request->email]);
})->name('password.reset');

Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Web form handlers
Route::post('/login', [App\Http\Controllers\AuthController::class, 'webLogin'])->name('login.post');
Route::post('/register', [App\Http\Controllers\AuthController::class, 'webRegister'])->name('register.post');
Route::post('/forgot-password', [App\Http\Controllers\AuthController::class, 'webForgotPassword'])->name('password.email');
Route::post('/reset-password', [App\Http\Controllers\AuthController::class, 'webResetPassword'])->name('password.update');
Route::post('/logout', [App\Http\Controllers\AuthController::class, 'webLogout'])->name('logout');

// Social auth routes
Route::middleware('web')->group(function () {
    Route::get('/auth/{provider}', [App\Http\Controllers\SocialAuthController::class, 'redirect'])->name('social.redirect');
    Route::get('/auth/callback/{provider}', [App\Http\Controllers\SocialAuthController::class, 'callback'])->name('social.callback');
});

// Email verification routes
Route::get('/email/verify', function () {
    return view('auth.verify-email');
})->middleware('auth')->name('verification.notice');

Route::get('/email/verify/{id}/{hash}', function (\Illuminate\Foundation\Auth\EmailVerificationRequest $request) {
    $request->fulfill();
    return redirect('/dashboard')->with('success', 'Email verified successfully!');
})->middleware(['auth', 'signed'])->name('verification.verify');

Route::post('/email/verification-notification', function (\Illuminate\Http\Request $request) {
    $request->user()->sendEmailVerificationNotification();
    return back()->with('message', 'Verification link sent!');
})->middleware(['auth', 'throttle:6,1'])->name('verification.send');

Route::get('/', function () {
    return view('welcome');
});
