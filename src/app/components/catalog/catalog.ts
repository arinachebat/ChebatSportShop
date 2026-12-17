import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store, Product } from '../../services/store';

@Component({
  selector: 'app-catalog',
  imports: [FormsModule],
  templateUrl: './catalog.html'
})
export class Catalog {
  store = inject(Store);

  searchQuery = '';
  selectedCategory = 'Все';
  categories = ['Все', 'Фитнес', 'Единоборства', 'Игровой спорт', 'Туризм'];
  message = '';

  get filteredProducts(): Product[] {
    return this.store.products.filter(p => {
      const matchesCategory = this.selectedCategory === 'Все' || p.category === this.selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  buy(product: Product) {
    if (this.store.addToCart(product)) {
      this.message = `Добавлено в корзину: ${product.name}`;
      setTimeout(() => this.message = '', 2000);
    } else {
      alert('Больше нет в наличии на складе!');
    }
  }
}
