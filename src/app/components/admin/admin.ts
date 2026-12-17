import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '../../services/store';

@Component({
  selector: 'app-admin',
  imports: [FormsModule],
  templateUrl: './admin.html'
})
export class Admin {
  store = inject(Store);

  name = '';
  category = 'Фитнес';
  price = 1000;
  stock = 5;
  image = 'https://placehold.co';

  addNewProduct() {
    if (!this.name.trim() || this.price <= 0 || this.stock < 0) return;

    this.store.addProduct({
      name: this.name,
      category: this.category,
      price: this.price,
      stock: this.stock,
      image: this.image || 'https://placehold.co'
    });

    this.name = '';
    this.price = 1000;
    this.stock = 5;
  }
}
