import {cart , add_to_cart} from '../data/cart.js';
import {products , loadDataFromBackend} from '../data/products.js';

let inner_html = '';

loadDataFromBackend(func);

function func(){
  

  products.forEach((product) => {
      inner_html = inner_html + `
          <div class="product-container">
            <div class="product-image-container">
              <img class="product-image"
                src="${product.image}">
            </div>

            <div class="product-name limit-text-to-2-lines">
              ${product.name}
            </div>

            <div class="product-rating-container">
              <img class="product-rating-stars"
                src="${product.getRatingUrl()}">
              <div class="product-rating-count link-primary">
                ${product.rating.count}
              </div>
            </div>

            <div class="product-price">
              ${product.calculatePrice()}
            </div>

            <div class="product-quantity-container">
              <select>
                <option selected value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>
            </div>

            ${product.sizeChartGenerator()}

            <div class="product-spacer"></div>

            <div class="added-to-cart">
              <img src="images/icons/checkmark.png">
              Added
            </div>

            <button class="add-to-cart-button button-primary js-add-to-cart-button" data-product-id = "${product.id}">
              Add to Cart
            </button>
          </div>
      `;

  });

  document.querySelector('.js-products-grid').innerHTML = inner_html;

  document.querySelectorAll('.js-add-to-cart-button').forEach((button) => {
    button.addEventListener('click',() => {
      const product_id = button.dataset.productId;

      add_to_cart(product_id);

      update_cart_quantity();


    });
  });


}



function update_cart_quantity(){
    let no_of_items = 0;

    cart.forEach((item) => {
      no_of_items = no_of_items + item.quantity;
    });
    
    document.querySelector('.js-cart-quantity').innerHTML = no_of_items;
}

