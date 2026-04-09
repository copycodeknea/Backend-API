<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CatalogController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\ArchiveController;
use App\Http\Controllers\ExportController;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect()->route('login');
});

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/analytics', [AnalyticsController::class, 'index'])
    ->middleware(['auth', 'verified'])->name('analytics');

Route::get('/archive', [ArchiveController::class, 'index'])
    ->middleware(['auth', 'verified'])->name('archive');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Laptops
    Route::get('/laptop', [CatalogController::class, 'Laptop'])->name('laptop');
    Route::post('/laptop', [CatalogController::class, 'storeLaptop'])->name('laptop.store');
    Route::put('/laptop/{laptop}', [CatalogController::class, 'updateLaptop'])->name('laptop.update');
    Route::post('/laptop/{laptop}/checkout', [CatalogController::class, 'checkoutLaptop'])->name('laptop.checkout');
    Route::delete('/laptop/{laptop}', [CatalogController::class, 'destroyLaptop'])->name('laptop.destroy');

    // Mobile Accessories
    Route::get('/mobileaccessories', [CatalogController::class, 'MobileAccessories'])->name('mobileaccessories');
    Route::post('/mobileaccessories', [CatalogController::class, 'storeAccessory'])->name('accessory.store');
    Route::put('/mobileaccessories/{accessory}', [CatalogController::class, 'updateAccessory'])->name('accessory.update');
    Route::post('/mobileaccessories/{accessory}/checkout', [CatalogController::class, 'checkoutAccessory'])->name('accessory.checkout');
    Route::delete('/mobileaccessories/{accessory}', [CatalogController::class, 'destroyAccessory'])->name('accessory.destroy');

    // Archive actions
    Route::post('/laptop/{laptop}/archive', [ArchiveController::class, 'archiveLaptop'])->name('archive.laptop');
    Route::post('/accessory/{accessory}/archive', [ArchiveController::class, 'archiveAccessory'])->name('archive.accessory');
    Route::post('/archive/laptop/{laptop}/restore', [ArchiveController::class, 'restoreLaptop'])->name('archive.laptop.restore');
    Route::post('/archive/accessory/{accessory}/restore', [ArchiveController::class, 'restoreAccessory'])->name('archive.accessory.restore');
    Route::delete('/archive/laptop/{laptop}', [ArchiveController::class, 'destroyLaptop'])->name('archive.laptop.destroy');
    Route::delete('/archive/accessory/{accessory}', [ArchiveController::class, 'destroyAccessory'])->name('archive.accessory.destroy');

    // Exports
    Route::get('/export/laptops', [ExportController::class, 'laptops'])->name('export.laptops');
    Route::get('/export/accessories', [ExportController::class, 'accessories'])->name('export.accessories');
});


require __DIR__.'/auth.php';
