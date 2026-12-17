import { Component } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-product-detail-component',
  styleUrl: './product-detail-component.css',
  templateUrl: './product-detail-component.html',
})
export class ProductDetailComponent {
  title: string | null = '';
  image: string | null = '';
  price: string | null = '';
  category: string | null = '';
  description: string | null = '';
  constructor(private route: ActivatedRoute) {
    this.image = this.route.snapshot.queryParamMap.get('image');
    this.title = this.route.snapshot.queryParamMap.get('title');
    this.price = this.route.snapshot.queryParamMap.get('price');
    this.category = this.route.snapshot.queryParamMap.get('category');
    this.description = this.route.snapshot.queryParamMap.get('description');
  }
}
