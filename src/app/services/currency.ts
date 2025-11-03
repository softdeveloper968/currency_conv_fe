import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { ConversionRequestDto, ConversionRecord, Currency, PagedResponse } from '../models/conversion.models';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  convertCurrency(request: ConversionRequestDto): Observable<ConversionRecord> {
    return this.http.post<ConversionRecord>(`${this.baseUrl}/Conversion`, request);
  }

  getConversionHistory(userId: string, page = 1, pageSize = 20): Observable<PagedResponse<ConversionRecord>> {
    let params = new HttpParams()
      .set('userId', userId)
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<PagedResponse<ConversionRecord>>(`${this.baseUrl}/Conversion/history`, { params });
  }

  getCurrencies(): Observable<Currency[]> {
    return this.http.get<Currency[]>(`${this.baseUrl}/Rates/currencies`);
  }
}
