@extends('layouts.app')

@section('title', 'Vendor Dashboard')

@section('content')
<div class="bg-white shadow rounded-lg p-6">
    <h1 class="text-2xl font-bold text-gray-900 mb-4">Vendor Dashboard</h1>
    
    <div class="mb-6">
        <p class="text-gray-600">Welcome, {{ Auth::user()->name }}!</p>
        <p class="text-sm text-gray-500">Role: {{ ucfirst(Auth::user()->role) }}</p>
        <p class="text-sm text-gray-500">Email: {{ Auth::user()->email }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="bg-orange-50 p-4 rounded-lg">
            <h3 class="font-semibold text-orange-800">Products</h3>
            <p class="text-orange-600 text-sm">Manage your products</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-lg">
            <h3 class="font-semibold text-blue-800">Orders</h3>
            <p class="text-blue-600 text-sm">View customer orders</p>
        </div>
        <div class="bg-green-50 p-4 rounded-lg">
            <h3 class="font-semibold text-green-800">Analytics</h3>
            <p class="text-green-600 text-sm">Sales analytics</p>
        </div>
    </div>

    <form method="POST" action="{{ route('logout') }}">
        @csrf
        <button type="submit" class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
            Logout
        </button>
    </form>
</div>
@endsection