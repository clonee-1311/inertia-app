<?php

use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'dbCount' => DB::table('migrations')->count(),
    ]);
});
