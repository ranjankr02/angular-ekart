import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// ---- Existing components ----
import { HeaderComponent } from './header/header.component';
import { TopMenuComponent } from './header/top-menu/top-menu.component';
import { NavMenuComponent } from './header/nav-menu/nav-menu.component';
import { OrdersComponent } from './header/top-menu/orders/orders.component';
import { WishlistComponent } from './header/top-menu/wishlist/wishlist.component';
import { SignInComponent } from './header/top-menu/sign-in/sign-in.component';
import { MenuHeaderComponent } from './menu-header/menu-header.component';
import { TopHeaderComponent } from './top-header/top-header.component';
import { ProductListComponent } from './product-list/product-list.component';
import { SearchComponent } from './search/search.component';
import { ProductComponent } from './product-list/product/product.component';

// ---- Feature: Home ----
import { HomeComponent } from './features/home/home.component';

// ---- Feature: Product Detail ----
import { ProductDetailComponent } from './features/product-detail/product-detail.component';

// ---- Feature: Cart ----
import { CartComponent } from './features/cart/cart.component';

// ---- Feature: Checkout ----
import { CheckoutComponent } from './features/checkout/checkout.component';

// ---- Feature: Auth ----
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

// ---- Feature: Orders & Wishlist pages ----
import { UserOrdersComponent } from './features/orders/user-orders.component';
import { UserWishlistComponent } from './features/wishlist/user-wishlist.component';

// ---- Shared ----
import { FooterComponent } from './shared/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    // Existing
    HeaderComponent,
    TopMenuComponent,
    NavMenuComponent,
    OrdersComponent,
    WishlistComponent,
    SignInComponent,
    MenuHeaderComponent,
    TopHeaderComponent,
    ProductListComponent,
    SearchComponent,
    ProductComponent,
    // Feature
    HomeComponent,
    ProductDetailComponent,
    CartComponent,
    CheckoutComponent,
    LoginComponent,
    RegisterComponent,
    UserOrdersComponent,
    UserWishlistComponent,
    // Shared
    FooterComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    AppRoutingModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
