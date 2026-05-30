import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { Order } from '../../core/models/product.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  step: 1 | 2 | 3 = 1;
  addressForm!: FormGroup;
  selectedPayment = 'upi';
  orderPlaced = false;
  orderId = '';

  paymentMethods = [
    { id: 'upi', label: 'UPI (Google Pay, PhonePe, Paytm)', icon: '📱' },
    { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
    { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
    { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
  ];

  constructor(
    private fb: FormBuilder,
    public cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.cartService.cartItems.length === 0) {
      this.router.navigate(['/cart']);
      return;
    }
    this.addressForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      addressLine: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
    });
  }

  get subtotal(): number {
    return this.cartService.cartItems.reduce((sum, item) =>
      sum + item.product.price * (1 - item.product.discount / 100) * item.quantity, 0);
  }

  get deliveryCharge(): number { return this.subtotal >= 500 ? 0 : 40; }
  get grandTotal(): number { return this.subtotal + this.deliveryCharge; }

  nextStep(): void {
    if (this.step === 1 && this.addressForm.valid) this.step = 2;
    else if (this.step === 2) this.step = 3;
  }

  placeOrder(): void {
    this.orderId = 'ORD' + Date.now();
    this.orderPlaced = true;
    this.cartService.clearCart();
  }

  continueShopping(): void {
    this.router.navigate(['/']);
  }
}
