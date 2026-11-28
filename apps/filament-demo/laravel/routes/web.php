<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

// The PoC pages stay reachable from the host's "How it's built" view; the demo itself is /admin.
Route::get('/', fn () => view('welcome'));

// Runtime proof: read live from the PHP that is running this request (php-wasm in the browser).
Route::get('/version', fn () => response()->json([
    'laravel' => app()->version(),
    'filament' => Composer\InstalledVersions::getPrettyVersion('filament/filament'),
    'livewire' => Composer\InstalledVersions::getPrettyVersion('livewire/livewire'),
    'php' => phpversion(),
    'sqlite' => DB::selectOne('select sqlite_version() as v')->v,
    'url' => url('/'),
]));

// Proves cookies + sessions + CSRF survive between requests through the service worker.
Route::get('/csrf', fn (Request $request) => view('csrf', ['count' => $request->session()->get('count', 0)]));
Route::post('/csrf', function (Request $request) {
    $request->validate(['note' => ['required', 'string', 'max:80']]);
    $request->session()->increment('count');
    return redirect('/csrf')->with('saved', $request->input('note'));
});
