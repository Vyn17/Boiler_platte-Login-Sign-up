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
                            @auth
                                <div class="text-center">
                                    <a href="{{ url('/dashboard') }}" class="text-blue-600 hover:text-blue-800 font-medium">
                                        Go to Dashboard
                                    </a>
                                </div>
                            @else
                                <div class="space-y-4">
                                    <div class="text-center">
                                        <h3 class="font-semibold text-gray-800 mb-2">Login Options</h3>
                                    </div>
                                    
                                    <div class="grid grid-cols-1 gap-2">
                                        <a href="{{ route('login') }}" class="block text-center py-2 px-4 bg-blue-50 text-blue-700 rounded hover:bg-blue-100">
                                            User Login / Register
                                        </a>
                                        <a href="{{ route('vendor.login') }}" class="block text-center py-2 px-4 bg-orange-50 text-orange-700 rounded hover:bg-orange-100">
                                            Vendor Login
                                        </a>
                                        <a href="{{ route('admin.login') }}" class="block text-center py-2 px-4 bg-red-50 text-red-700 rounded hover:bg-red-100">
                                            Admin Login
                                        </a>
                                    </div>
                                    
                                    <div class="text-center text-xs text-gray-500 mt-4">
                                        <p>Test Accounts:</p>
                                        <p>User: user@example.com | Vendor: vendor@example.com | Admin: admin@example.com</p>
                                        <p>Password: password</p>
                                    </div>
                                </div>
                            @endauth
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
