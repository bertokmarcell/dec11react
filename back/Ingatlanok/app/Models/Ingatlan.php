<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
#[Fillable(['kat_id', 'leiras', 'datum','teher','ar','kep'])]
class Ingatlan extends Model
{
    //
    use HasFactory;
    public function kat(){
        return $this->belongsTo(Kat::class,'kat_id');
    }
}
