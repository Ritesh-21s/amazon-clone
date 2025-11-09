import {render_order_summary} from "../checkout/render_summary.js";
import { order_summary } from "../checkout/order_summary.js";
import '../data/cart-class.js';
import { loadDataFromBackend , loadUsingFetch } from "../data/products.js";
/*
new Promise((resolve)=>{
    loadDataFromBackend(()=>{
        resolve();
    });
}).then(()=>{
    render_order_summary();
    order_summary();
});
*/

async function loadPage() {
    await loadUsingFetch();

    render_order_summary();
    order_summary();

}

loadPage();
/*
loadUsingFetch().then(()=>{
    render_order_summary();
    order_summary();
});

*/
/*
loadDataFromBackend(()=>{
   
    render_order_summary();
    order_summary();
});
*/

