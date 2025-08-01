import createItem from "./services/item.js"
import * as cartService from "./services/cart.js";

const myCart = []
const myWishlist = []

console.log('Welcome to the your Shopee cart!')

const item1 = await createItem('action figure Luffy gear 5', 449.99, 1)
const item2 = await createItem('action figure Zoro', 299.99, 3)

await cartService.addItem(myCart, item1)
await cartService.addItem(myCart, item2)

await cartService.removeItem(myCart, item2)
await cartService.removeItem(myCart, item2)

await cartService.displayCart(myCart)

// await cartService.deleteItem(myCart, item2.name)
// await cartService.deleteItem(myCart, item1.name)


await cartService.calculateTotal(myCart)
