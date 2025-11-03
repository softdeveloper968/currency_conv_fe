export interface ConversionRequestDto {
  FromCurrency: string;
  ToCurrency: string;
  Amount: number;
  UserId: string;
}
export interface ConversionRecord {
  ConversionId: string;
  FromCurrency: string;
  ToCurrency: string;
  FromAmount: number;
  ToAmount: number;
  ExchangeRate: number;
  ConversionDate: string;
}
export interface Currency {
  code: string;
  name: string;
}

export interface PagedResponse<T> {
  Page: number;
  PageSize: number;
  Total: number;
  Items: T[];
}
