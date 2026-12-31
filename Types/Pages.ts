import type { LoginPage } from '../pages/LoginPage';
import type { LandingPage } from '../pages/LandingPage';
import type { ProductsPage } from '../pages/ProductsPage';
import type { ProductPage } from '../pages/ProductPage';
import type { CartPage } from '../pages/CartPage';
import type { BillingPage } from '../pages/BillingPage';
import type { OrderConfirmationPage } from '../pages/OrderConfirmationPage';
import type { RegistrationPage } from '../pages/RegistrationPage';

export interface Pages {
  loginPage: LoginPage;
  landingPage: LandingPage;
  productsPage: ProductsPage;
  productPage: ProductPage;
  cartPage: CartPage;
  billingPage: BillingPage;
  orderConfirmationPage: OrderConfirmationPage;
  registrationPage: RegistrationPage;
}
