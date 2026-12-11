<?php

namespace Database\Seeders;

use App\Models\Ingatlan;
use App\Models\Kat;
use App\Models\User;
use GuzzleHttp\Promise\Create;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
        Kat::factory()->Create([
        'katnev'=>'apartman'
        ]);
        Kat::factory()->Create([
        'katnev'=>'lakás'
        ]);
        Kat::factory()->Create([
        'katnev'=>'emeletes'
        ]);
        Kat::factory()->Create([
        'katnev'=>'városi lakás'
        ]);
        //#[Fillable(['kat_id', 'leiras', 'datum','teher','ar','kep'])]
        Ingatlan::factory()->create([
        'kat_id'=>1,
        'leiras'=>'placeholder',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>30000000,
        'kep'=>'haz.jpg'
        ]);
        Ingatlan::factory()->create([
        'kat_id'=>2,
        'leiras'=>'placeholder2',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>40000000,
        'kep'=>'haz2.jpg'
        ]);
        Ingatlan::factory()->create([
        'kat_id'=>3,
        'leiras'=>'placeholder3',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>20000000,
        'kep'=>'haz3.jpg'
        ]);
        Ingatlan::factory()->create([
        'kat_id'=>4,
        'leiras'=>'placeholder4',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>10000000,
        'kep'=>'haz4.jpg'
        ]);
        Ingatlan::factory()->create([
        'kat_id'=>1,
        'leiras'=>'placeholder5',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>10000000,
        'kep'=>'haz5.jpg'
        ]);
        Ingatlan::factory()->create([
        'kat_id'=>2,
        'leiras'=>'placeholder6',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>10000000,
        'kep'=>'haz6.jpg'
        ]);
        Ingatlan::factory()->create([
        'kat_id'=>3,
        'leiras'=>'placeholder7',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>10000000,
        'kep'=>'haz7.jpg'
        ]);
        Ingatlan::factory()->create([
        'kat_id'=>4,
        'leiras'=>'placeholder8',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>10000000,
        'kep'=>'haz8.jpg'
        ]);
        Ingatlan::factory()->create([
        'kat_id'=>1,
        'leiras'=>'placeholder9',
        'datum'=>now(),
        'teher'=>false,
        'ar'=>10000000,
        'kep'=>'haz9.jpg'
        ]);
        Ingatlan::factory(2)->create();
    }
}
