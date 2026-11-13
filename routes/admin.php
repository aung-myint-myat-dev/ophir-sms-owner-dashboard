<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::prefix('admin')->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('Admin/Features/Dashboard/Index');
    })->name('admin.dashboard');

    Route::get('companies', function () {
        return Inertia::render('Admin/Features/Companies/Index');
    })->name('admin.companies');

    Route::get('companies/{id}', function (string $id) {
        return Inertia::render('Admin/Features/Companies/View', [
            'id' => $id,
        ]);
    })->name('admin.companies.view');

    Route::get('companies/{id}/add-packages', function (string $id) {
        return Inertia::render('Admin/Features/Companies/AddPackages', [
            'id' => $id,
        ]);
    })->name('admin.companies.addPackages');

    Route::get('users', function () {
        return Inertia::render('Admin/Features/Users/Index');
    })->name('admin.users');

    Route::get('modules', function () {
        return Inertia::render('Admin/Features/Modules/Index');
    })->name('admin.modules');

    Route::get('packages', function () {
        return Inertia::render('Admin/Features/Packages/Index');
    })->name('admin.packages');

    Route::get('plans', function () {
        return Inertia::render('Admin/Features/Plans/Index');
    })->name('admin.plans');
});
