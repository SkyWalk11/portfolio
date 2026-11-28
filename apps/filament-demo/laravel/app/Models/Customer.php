<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Customer extends Model
{
    public const STATUSES = ['active' => 'Active', 'lead' => 'Lead', 'churned' => 'Churned'];

    protected $fillable = ['name', 'email', 'company', 'country', 'status'];

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }
}
