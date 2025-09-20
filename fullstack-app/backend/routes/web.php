<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
<<<<<<< HEAD
=======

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
>>>>>>> 4e7edc4 (Menghubungkan ke akun gmail)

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
})->middleware('auth')->name('dashboard');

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

Route::get('/', function () {
    return view('welcome');
});
