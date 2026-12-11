<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
#[Fillable(['katnev'])]
class Kat extends Model
{
    //
    use HasFactory;
    public function ingatlan(){
        return $this->hasMany(Ingatlan::class,'kat_id');
    }
}
