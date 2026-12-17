import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '../../services/store';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html'
})
export class Cart {
  store = inject(Store);
  auth = inject(Auth);
  orderSuccess = false;

  makeOrder() {
    const user = this.auth.getUser();
    if (!user) return;
    this.store.checkout(user.login);
    this.orderSuccess = true;
  }
}
