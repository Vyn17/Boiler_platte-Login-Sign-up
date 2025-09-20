<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>{{ config('app.name', 'Laravel') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

        <!-- Styles / Scripts -->
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>
    <body class="bg-gray-100 font-sans antialiased">
        <div class="min-h-screen flex items-center justify-center">
            <div class="max-w-md w-full bg-white rounded-lg shadow-md p-8">
                <div class="text-center mb-8">
                    <h1 class="text-3xl font-bold text-gray-800 mb-2">Welcome to BoilerPlate</h1>
                    <p class="text-gray-600">Aplikasi Is Comming!</p>
                </div>

                <div class="space-y-4">
                    <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-blue-800 mb-2">BoilerPlate</h3>
                        <p class="text-blue-700 text-sm">Boilerplate adalah kode dasar atau template yang sudah siap pakai untuk memulai project baru.</p>
                    </div>



                    @if (Route::has('login'))
                        <div class="border-t pt-4 mt-6">
                            <div class="flex justify-center space-x-4">
                                @auth
                                    <a href="{{ url('/dashboard') }}" class="text-blue-600 hover:text-blue-800 font-medium">
                                        Dashboard
                                    </a>
                                @else
                                    <a href="{{ route('login') }}" class="text-blue-600 hover:text-blue-800 font-medium">
                                        Login
                                    </a>
                                    @if (Route::has('register'))
                                        <a href="{{ route('register') }}" class="text-green-600 hover:text-green-800 font-medium">
                                            Register
                                        </a>
                                    @endif
                                @endauth
                            </div>
                        </div>
                    @endif
                </div>

                <div class="mt-8 text-center text-sm text-gray-500">
                    Laravel v{{ Illuminate\Foundation\Application::VERSION }} • PHP v{{ PHP_VERSION }}
                </div>
            </div>
        </div>
    </body>
</html>
