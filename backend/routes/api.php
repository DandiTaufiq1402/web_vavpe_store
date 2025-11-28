<?php

use Illuminate\Support\Facades\Route;

Route::get('/products', function () {
    return response()->json([
        ['id' => 1, 'name' => 'Laptop', 'price' => 15000000],
        ['id' => 2, 'name' => 'Smartphone', 'price' => 5000000],
        ['id' => 3, 'name' => 'Headset', 'price' => 250000],
    ]);
});
