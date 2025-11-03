import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CurrencyService } from '../../services/currency';
import { Currency, ConversionRecord, ConversionRequestDto } from '../../models/conversion.models';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-currency-converter',
  standalone: true,
  templateUrl: './currency-converter.html',
  styleUrls: ['./currency-converter.css'],
  providers: [CurrencyService],
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule,
    MatProgressSpinnerModule
  ]
})
export class CurrencyConverterComponent implements OnInit {
  form!: FormGroup;
  currencies: Currency[] = [];
  loading = false;
  error: string | null = null;
  result: ConversionRecord | null = null;
  private userId = 'test-user';

  constructor(private fb: FormBuilder, private currencyService: CurrencyService) {}

  ngOnInit() {
    this.form = this.fb.group({
      Amount: [null, [Validators.required, Validators.min(0.01)]],
      FromCurrency: ['', Validators.required],
      ToCurrency: ['', Validators.required],
    });

    this.loadCurrencies();
  }

  loadCurrencies() {
    this.currencyService.getCurrencies().subscribe({
      next: (data) => {
        const obj = data as unknown as { [key: string]: string };
        this.currencies = Object.entries(obj).map(([code, name]) => ({ code, name }));

        if (this.currencies.length >= 2) {
          this.form.patchValue({
            FromCurrency: this.currencies[0].code,
            ToCurrency: this.currencies[1].code,
          });
        }
      },
      error: () => (this.error = 'Failed to load currencies. Please refresh.'),
    });
  }

  onConvert() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = null;
    this.result = null;

    const dto: ConversionRequestDto = {
      Amount: this.form.value.Amount,
      FromCurrency: this.form.value.FromCurrency,
      ToCurrency: this.form.value.ToCurrency,
      UserId: this.userId,
    };

    this.currencyService.convertCurrency(dto)
      .pipe(
        finalize(() => (this.loading = false)),
        catchError(() => {
          this.error = 'Conversion failed. Please try again.';
          return of(null);
        })
      )
      .subscribe(res => {
        if (res) this.result = res;
      });
  }
}
