import { Component, Input, inject } from '@angular/core';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {

  @Input() product!: Product;

  private productService = inject(ProductService);

  public addToCart(addedProfuct: Product): void {
    this.productService.onAddToCart$.next(addedProfuct);
  }
}
