<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;


Route::controller(PageController::class)
    ->group(function () {
        Route::get('/',      'catalog');
        Route::get('/{id}',  'singlePage')->whereNumber('id');
        Route::get('/login', 'login');

        Route::prefix('/admin/products')
            ->middleware('auth')
            ->group(function () {
                Route::get('/',               'adminCatalog');
                Route::get('/create',         'createPage');
                Route::get('/{product}/edit', 'editPage');
            });
    });

Route::prefix('/api')
    ->group(function () {
        Route::post('/login', [AuthController::class, 'login']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/categories', [CategoryController::class, 'index']);

        Route::prefix('/products')
            ->controller(ProductController::class)
            ->group(function () {
                Route::get('/',        'index');
                Route::get('/{product}',    'show');

                Route::middleware('auth:sanctum')
                    ->group(function () {
                        Route::post('/',       'store');
                        Route::put('/{product}',  'edit');
                        Route::delete('/{product}', 'delete');
                    });
            });
    });
