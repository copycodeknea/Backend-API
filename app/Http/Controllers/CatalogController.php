<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class CatalogController extends Controller
{
    public function Laptop()
    {
        return Inertia::render('System/Laptop');
    }
    public function MobileAccessories()
    {
        return Inertia::render('System/MobileAccessories');
    }
}
