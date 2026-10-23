<?php

use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', 'login');
Route::get('/login', function () {
    if(Auth::check()){
        return redirect()->route('dashboard');
    }
    else{
        return Inertia::render('Login');
    }
})->name('login');

Route::redirect('/admin','admin_login');
Route::get('/admin_login',function(){
    return Inertia::render('AdminLogin');
})->name('admin_login');

Route::middleware('auth')->group(function(){
    Route::get('/dashboard',function(){
        return inertia('Dashboard');
    })->name('dashboard');
    Route::post('/logout',[UserController::class,'logout'])->name('logout');
});


Route::controller(UserController::class)->group(function(){
    Route::post('/login','login')->name('login');
});
