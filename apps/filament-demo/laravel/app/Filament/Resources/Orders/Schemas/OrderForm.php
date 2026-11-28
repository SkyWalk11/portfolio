<?php

namespace App\Filament\Resources\Orders\Schemas;

use App\Models\Order;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class OrderForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('customer_id')
                    ->relationship('customer', 'name')
                    ->searchable()
                    ->preload()
                    ->required(),
                TextInput::make('number')
                    ->required()
                    ->unique(ignoreRecord: true),
                TextInput::make('total')
                    ->required()
                    ->numeric()
                    ->minValue(0)
                    ->prefix('$'),
                Select::make('status')
                    ->options(Order::STATUSES)
                    ->required()
                    ->default('pending'),
                DateTimePicker::make('ordered_at')
                    ->required(),
            ]);
    }
}
