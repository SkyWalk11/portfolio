<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/**
 * Demo only: every visitor is signed in as the seeded demo admin. Safe here because the whole
 * app and its database run inside the visitor's own browser; never ship this to a real server.
 */
class AutoLoginDemoUser
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! Auth::check() && ($user = User::where('email', 'demo@example.com')->first())) {
            Auth::login($user);
        }

        return $next($request);
    }
}
