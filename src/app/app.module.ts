import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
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
import { FormsModule } from '@angular/forms';
import { ProductComponent } from './product-list/product/product.component';

@NgModule({
  declarations: [
    AppComponent,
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
    ProductComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
