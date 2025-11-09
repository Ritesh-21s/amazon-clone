export let cart;

export function localStorageSetItem(){
    cart = JSON.parse(localStorage.getItem('cart'));
    if (!cart) {
        cart = [
            {
            product_id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            quantity: 2,
            delivery_option_id: 1
            },
            {
            product_id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
            quantity: 2,
            delivery_option_id: 2
            }
        ];
    }
}
 

function save_to_storage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function add_to_cart(product_id) {
  let matchingItem;

  cart.forEach((item) => {
    if (item.product_id === product_id) {
      matchingItem = item;
    }
  });

  if (matchingItem) {
    matchingItem.quantity = matchingItem.quantity + 1;
  } else {
    // Always give a default delivery option
    cart.push({
      product_id: product_id,
      quantity: 1,
      delivery_option_id: 1 // default free shipping
    });
  }
  save_to_storage();
}

export function remove_cart(product_id) {
  let new_cart = [];
  cart.forEach((cart_item) => {
    if (product_id !== cart_item.product_id) {
      new_cart.push(cart_item);
    }
  });
  cart = new_cart;
  save_to_storage();
}

export function update_delivery_option_id(product_id, delivery_option_id) {
  cart.forEach((cart_item) => {
    if (cart_item.product_id === product_id) {
      cart_item.delivery_option_id = Number(delivery_option_id); // store as number
    }
  });
  save_to_storage();
}

localStorageSetItem();
