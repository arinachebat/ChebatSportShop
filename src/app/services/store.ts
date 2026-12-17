import { Service } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: number;
  customer: string;
  items: CartItem[];
  total: number;
  status: string;
  date: string;
}

@Service()
export class Store {
  products: Product[] = [
      
    { id: 1, name: 'Гантели разборные 2x10 кг', category: 'Фитнес', price: 4500, stock: 8, image: '' },
    { id: 2, name: 'Коврик для йоги и фитнеса', category: 'Фитнес', price: 1400, stock: 15, image: '' },
    { id: 3, name: 'Скакалка скоростная со счётчиком', category: 'Фитнес', price: 850, stock: 20, image: '' },
    { id: 4, name: 'Гиря чугунная 16 кг', category: 'Фитнес', price: 3100, stock: 6, image: '' },

    { id: 5, name: 'Боксерские перчатки 12 oz', category: 'Единоборства', price: 3200, stock: 5, image: '' },
    { id: 6, name: 'Шлем боксерский тренировочный', category: 'Единоборства', price: 2900, stock: 4, image: '' },
    { id: 7, name: 'Бинты боксерские эластичные 4.5 м', category: 'Единоборства', price: 600, stock: 25, image: '' },

    { id: 8, name: 'Мяч футбольный Pro FIFA', category: 'Игровой спорт', price: 2800, stock: 12, image: '' },
    { id: 9, name: 'Мяч баскетбольный резиновый №7', category: 'Игровой спорт', price: 2100, stock: 9, image: '' },
    { id: 10, name: 'Ракетки для настольного тенниса (набор)', category: 'Игровой спорт', price: 1750, stock: 11, image: '' },

    { id: 11, name: 'Палатка туристическая 2-местная', category: 'Туризм', price: 6800, stock: 3, image: '' },
    { id: 12, name: 'Рюкзак походный 50 литров', category: 'Туризм', price: 4200, stock: 7, image: '' }
  ];

  cart: CartItem[] = [];
  orders: Order[] = [];

  constructor() {
    const savedProducts = localStorage.getItem('sport_products');
    if (savedProducts) this.products = JSON.parse(savedProducts);

    const savedOrders = localStorage.getItem('sport_orders');
    if (savedOrders) this.orders = JSON.parse(savedOrders);
  }

  private save() {
    localStorage.setItem('sport_products', JSON.stringify(this.products));
    localStorage.setItem('sport_orders', JSON.stringify(this.orders));
  }

  addProduct(item: Omit<Product, 'id'>) {
    this.products.push({ ...item, id: Date.now() });
    this.save();
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
    this.save();
  }

  addToCart(product: Product): boolean {
    const existing = this.cart.find(c => c.product.id === product.id);
    const qty = existing ? existing.quantity : 0;
    if (qty >= product.stock) return false;

    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({ product, quantity: 1 });
    }
    return true;
  }

  removeFromCart(productId: number) {
    this.cart = this.cart.filter(c => c.product.id !== productId);
  }

  getCartTotal(): number {
    return this.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  checkout(customerLogin: string) {
    if (this.cart.length === 0) return;

    this.cart.forEach(item => {
      const prod = this.products.find(p => p.id === item.product.id);
      if (prod) prod.stock -= item.quantity;
    });

    this.orders.unshift({
      id: Date.now(),
      customer: customerLogin,
      items: [...this.cart],
      total: this.getCartTotal(),
      status: 'Новый',
      date: new Date().toLocaleString()
    });

    this.cart = [];
    this.save();
  }

  updateOrderStatus(orderId: number, status: string) {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      this.save();
    }
  }
}
