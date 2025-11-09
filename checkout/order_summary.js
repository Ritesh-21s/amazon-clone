import {cart} from '../data/cart.js';
import {delivery_options} from '../data/delivery.js';
import { products } from '../data/products.js';
import { format_money } from '../scripts/utils/money.js';

import { addOrder } from '../data/orders.js';

export function order_summary(){
    let total_price_cents = 0;
    let total_shipping_charges = 0;
    let no_of_items = 0;
    cart.forEach((cart_item) => {
        no_of_items = cart_item.quantity + no_of_items;
        let delivery_option_id = cart_item.delivery_option_id;

        let matching_item;

        products.forEach((product) => {
            if(product.id == cart_item.product_id){
                matching_item = product;
            }
        });

       
        let matching_delivery_option;
        delivery_options.forEach((delivery_option) => {
            if(delivery_option_id == delivery_option.id){
                matching_delivery_option = delivery_option;
            }
        });

        console.log(matching_delivery_option);

        total_shipping_charges = matching_delivery_option.priceCents + total_shipping_charges;
        total_price_cents = total_price_cents + matching_item.priceCents;
    });

    const total = total_price_cents + total_shipping_charges;
    const tax = total*0.1;
    const final = total + tax;

    const inner_html = `
        <div class="payment-summary-title">
        Order Summary
        </div>

        <div class="payment-summary-row">
        <div>Items (${no_of_items}):</div>
        <div class="payment-summary-money">$${format_money(total_price_cents)}</div>
        </div>

        <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">$${format_money(total_shipping_charges)}</div>
        </div>

        <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">$${format_money(total)}</div>
        </div>

        <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">$${format_money(tax)}</div>
        </div>

        <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money">$${format_money(final)}</div>
        </div>

        <button class="place-order-button button-primary js-place-order-button">
        Place your order
        </button>
    `;

    document.querySelector('.js-payment-summary').innerHTML = inner_html;

    document.querySelector('.js-place-order-button').addEventListener("click" , async ()=>{
        const response = await fetch("https://supersimplebackend.dev/orders" , {
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify({
                cart:cart
            })

        });
        const order = await response.json();
        addOrder(order);

        window.location.href = "orders.html";

    });

}