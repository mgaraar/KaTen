<?php

namespace Tests\Feature;

use Tests\TestCase;

class SellerAdminTest extends TestCase
{
    public function test_seller_dashboard_shell_renders(): void
    {
        $response = $this->get(route('seller.admin'));

        $response->assertOk()
            ->assertSee('KanTen - Dashboard Penjual')
            ->assertSee('id="seller-admin"', false);
    }
}
