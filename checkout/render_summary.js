import { cart, remove_cart, update_delivery_option_id } from '../data/cart.js';
import { products } from '../data/products.js';
import { format_money } from '../scripts/utils/money.js';
import datajs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { delivery_options } from '../data/delivery.js';
import { order_summary } from './order_summary.js';

export function render_order_summary() {
  let inner_html = ``;

  cart.forEach((cart_item) => {
    let matching_item = products.find(product => product.id === cart_item.product_id);

    let delivery_option_id = Number(cart_item.delivery_option_id);
    let matching_delivery_option = delivery_options.find(option => option.id === delivery_option_id);

    // Fallback if somehow not found
    if (!matching_delivery_option) {
      matching_delivery_option = delivery_options[0];
    }

    const today = datajs();
    const delivery_date = today.add(matching_delivery_option.delivery_time, 'days');
    const delivery_string = delivery_date.format('dddd, MMMM D');

    inner_html += `
      <div class="cart-item-container js-cart-item-container-${matching_item.id}">
        <div class="delivery-date">
          Delivery date: ${delivery_string}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image" src="${matching_item.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${matching_item.name}
            </div>
            <div class="product-price">
              $${format_money(matching_item.priceCents)}
            </div>
            <div class="product-quantity">
              <span>
                Quantity: <span class="quantity-label">${cart_item.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary">
                Update
              </span>
              <span class="delete-quantity-link link-primary js-delete-quantity-link" data-product-id="${matching_item.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${delivery_option_generator(matching_item, cart_item)}
          </div>
        </div>
      </div>
    `;
  });

  function delivery_option_generator(matching_item, cart_item) {
    let html = ``;
    delivery_options.forEach((delivery_option) => {
      const today = datajs();
      const delivery_date = today.add(delivery_option.delivery_time, 'days');
      const delivery_string = delivery_date.format('dddd, MMMM D');

      let delivery_price_string = delivery_option.priceCents
        ? `${format_money(delivery_option.priceCents)} -`
        : 'FREE';

      let is_checked = (Number(cart_item.delivery_option_id) === delivery_option.id) ? 'checked' : '';

      html += `
        <div class="delivery-option">
          <input type="radio" 
            ${is_checked}
            class="delivery-option-input js-delivery-option-input"
            data-product-id="${matching_item.id}"
            data-delivery-option-id="${delivery_option.id}"
            name="delivery-option-${matching_item.id}">
          <div>
            <div class="delivery-option-date">
              ${delivery_string}
            </div>
            <div class="delivery-option-price">
              ${delivery_price_string} Shipping
            </div>
          </div>
        </div>
      `;
    });
    return html;
  }

  document.querySelector('.order-summary').innerHTML = inner_html;

  document.querySelectorAll('.js-delete-quantity-link').forEach((link) => {
    link.addEventListener('click', () => {
      const product_id = link.dataset.productId;
      remove_cart(product_id);
      const container = document.querySelector(`.js-cart-item-container-${product_id}`);
      container.remove();
      order_summary();
    });
  });

  document.querySelectorAll('.js-delivery-option-input').forEach((element) => {
    element.addEventListener('click', () => {
      const product_id = element.dataset.productId;
      const delivery_option_id = element.dataset.deliveryOptionId;
      update_delivery_option_id(product_id, delivery_option_id);
      render_order_summary();
      order_summary();
    });
  });
}

//render_order_summary();
