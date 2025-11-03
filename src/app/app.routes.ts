import { Routes } from '@angular/router';
import { CurrencyConverterComponent } from './components/currency-converter/currency-converter';
import { ConversionHistoryComponent } from './components/conversion-history/conversion-history';

export const routes: Routes = [
    { path: '', redirectTo: 'convert', pathMatch: 'full' },
    { path: 'convert', component: CurrencyConverterComponent },
    { path: 'history', component: ConversionHistoryComponent },
    { path: '**', redirectTo: 'convert' }
];
