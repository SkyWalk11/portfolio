<?php

namespace App\Filament\Resources\Customers\Schemas;

use App\Models\Customer;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class CustomerForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                TextInput::make('email')
                    ->label('Email address')
                    ->email()
                    ->required(),
                TextInput::make('company')
                    ->required(),
                TextInput::make('country')
                    ->required()
                    ->length(2)
                    ->placeholder('LA'),
                Select::make('status')
                    ->options(Customer::STATUSES)
                    ->required()
                    ->default('active'),
            ]);
    }
}
