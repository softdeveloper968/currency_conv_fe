import { Component, OnInit } from '@angular/core';
import { CurrencyService } from '../../services/currency';
import { ConversionRecord } from '../../models/conversion.models';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-conversion-history',
  templateUrl: './conversion-history.html',
  styleUrls: ['./conversion-history.css'],
  standalone: true,
  providers: [CurrencyService],
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    DatePipe,
    DecimalPipe,
    MatPaginatorModule,
    CommonModule
    ],
})
export class ConversionHistoryComponent implements OnInit {
  conversions = new MatTableDataSource<ConversionRecord>([]);

  userId = 'test-user';
  page = 1;
  pageSize = 20;

  constructor(private currencyService: CurrencyService) {}

  ngOnInit() {
    this.loadPage(this.page);
  }

 loadPage(page: number) {
  this.currencyService.getConversionHistory(this.userId, page, this.pageSize).subscribe({
    next: (response) => {
      this.conversions.data = response.Items;  // Use Items array here
      // this.totalRecords = response.Total;    // Track total count for paginator
    },
    error: () => {
      this.conversions = new MatTableDataSource<ConversionRecord>([]);
      // this.totalRecords = 0;
    },
  });
}


  onPageChange(event: any) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadPage(this.page);
  }
}
