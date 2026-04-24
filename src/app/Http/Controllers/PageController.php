<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PageController extends Controller
{
    public function login()
    {
        return Inertia::render('Login');
    }

    public function catalog()
    {
        return Inertia::render('CatalogPage');
    }

    public function singlePage(int $id)
    {

        $product = Product::find($id);

        if (!$product) {
            abort(404, 'Товар не найден');
        }

        return Inertia::render('SinglePage', [
            'id' => $id
        ]);
    }

    public function adminCatalog()
    {
        return Inertia::render('Admin/CatalogPage');
    }

    public function editPage(Product $product)
    {
        return Inertia::render('Admin/EditPage', [
            'product' => $product
        ]);
    }

    public function createPage()
    {
        return Inertia::render('Admin/CreatePage');
    }
}
