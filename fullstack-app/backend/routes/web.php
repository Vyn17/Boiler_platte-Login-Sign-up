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

// User Dashboard
Route::get('/user/dashboard', function () {
    return view('user.dashboard');
})->middleware(['auth', 'role:user'])->name('user.dashboard');

// Vendor Routes
Route::get('/vendor/login', [App\Http\Controllers\VendorController::class, 'showLoginForm'])->name('vendor.login');
Route::post('/vendor/login', [App\Http\Controllers\VendorController::class, 'login'])->name('vendor.login.post');
Route::get('/vendor/dashboard', [App\Http\Controllers\VendorController::class, 'dashboard'])
    ->middleware(['auth', 'role:vendor'])->name('vendor.dashboard');

// Admin Routes (hidden URL)
Route::get('/admin/login', [App\Http\Controllers\AdminController::class, 'showLoginForm'])->name('admin.login');
Route::post('/admin/login', [App\Http\Controllers\AdminController::class, 'login'])->name('admin.login.post');
Route::get('/admin/dashboard', [App\Http\Controllers\AdminController::class, 'dashboard'])
    ->middleware(['auth', 'role:admin'])->name('admin.dashboard');

// Redirect old dashboard to user dashboard
Route::get('/dashboard', function () {
    return redirect('/user/dashboard');
})->middleware('auth');

// Web form handlers
Route::post('/login', [App\Http\Controllers\AuthController::class, 'webLogin'])->name('login.post');
Route::post('/register', [App\Http\Controllers\AuthController::class, 'webRegister'])->name('register.post');
Route::post('/forgot-password', [App\Http\Controllers\AuthController::class, 'webForgotPassword'])->name('password.email');
Route::post('/reset-password', [App\Http\Controllers\AuthController::class, 'webResetPassword'])->name('password.update');
Route::post('/logout', [App\Http\Controllers\AuthController::class, 'webLogout'])->name('logout');

// Social auth routes
Route::middleware('web')->group(function () {
    Route::get('/auth/{provider}', [App\Http\Controllers\SocialAuthController::class, 'redirect'])->name('social.redirect');
    Route::get('/auth/{provider}/callback', [App\Http\Controllers\SocialAuthController::class, 'callback'])->name('social.callback');
});

// Email verification routes (Legacy)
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

// New Email verification with code
Route::get('/email/verify-code', [App\Http\Controllers\EmailVerificationController::class, 'showVerificationForm'])->name('email.verify.form');
Route::post('/email/send-code', [App\Http\Controllers\EmailVerificationController::class, 'sendCode'])->name('email.send.code');
Route::post('/email/verify-code', [App\Http\Controllers\EmailVerificationController::class, 'verifyCode'])->name('email.verify.code');

Route::get('/', function () {
    return view('auth.multiuser-login');
});
