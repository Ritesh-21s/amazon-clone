function Cart(cart_key){
    const cart = {
        cartItem:undefined,
        localStorageSetItem(){
        this.cartItem = JSON.parse(localStorage.getItem(cart_key));
        if (!this.cartItem) {
            this.cartItem = [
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
        },
        save_to_storage() {
            localStorage.setItem(cart_key, JSON.stringify(this.cartItem));
        },
        add_to_cart(product_id) {
            let matchingItem;

            this.cartItem.forEach((item) => {
                if (item.product_id === product_id) {
                matchingItem = item;
                }
            });

            if (matchingItem) {
                matchingItem.quantity = matchingItem.quantity + 1;
            } else {
                // Always give a default delivery option
                this.cartItem.push({
                product_id: product_id,
                quantity: 1,
                delivery_option_id: 1 // default free shipping
                });
            }
            this.save_to_storage();
        },
        remove_cart(product_id) {
            let new_cart = [];
            this.cartItem.forEach((cart_item) => {
                if (product_id !== cart_item.product_id) {
                new_cart.push(cart_item);
                }
            });
            this.cartItem = new_cart;
            this.save_to_storage();
        },
        update_delivery_option_id(product_id, delivery_option_id) {
            this.cartItem.forEach((cart_item) => {
                if (cart_item.product_id === product_id) {
                cart_item.delivery_option_id = Number(delivery_option_id); // store as number
                }
            });
            this.save_to_storage();
        }


    }

    return cart;

}



const cart = Cart('cart-oop');
const business_cart = Cart('cart-bussiness')
cart.localStorageSetItem();
business_cart.localStorageSetItem();
console.log(cart);
console.log(business_cart);
