import type { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { LandingPage } from './LandingPage';
import { ProductsPage } from './ProductsPage';
import { ProductPage } from './ProductPage';
import { CartPage } from './CartPage';
import { BillingPage } from './BillingPage';
import { OrderConfirmationPage } from './OrderConfirmationPage';
import { RegistrationPage } from './RegistrationPage';


export function createPages(page: Page) {
    return {
        loginPage: new LoginPage(page),
        landingPage: new LandingPage(page),
        productsPage: new ProductsPage(page),
        productPage: new ProductPage(page),
        cartPage: new CartPage(page),
        billingPage: new BillingPage(page),
        orderConfirmationPage: new OrderConfirmationPage(page),
        registrationPage: new RegistrationPage(page),

    }

}

