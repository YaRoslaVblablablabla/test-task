<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RedirectIfAuthenticated
{
    public function handle(Request $request, Closure $next)
    {
        if (Auth::check()) {

            // не ломаем API и админку
            if ($request->is('api/*') || $request->is('admin/*')) {
                return $next($request);
            }

            return redirect('/admin/products');
        }

        return $next($request);
    }
}
