<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    protected $fillable = [
        'package_id',
        'company_name',
        'phone_no'
    ];

    public function package(){
        return $this->belongsTo(Package::class,'package_id','id');
    }
}
