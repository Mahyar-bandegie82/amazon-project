class Cart {
    cartItem = undefined;
    #localStorageKey = undefined;

    constructor(localStorageKey){
        this.#localStorageKey = localStorageKey;
        this.#setCartIn();
    }
    #setCartIn() {
        this.cartItem = JSON.parse(localStorage.getItem(this.#localStorageKey));
        if (!this.cartItem) {
            this.cartItem = []
            localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItem))
        }
    }
    #putCartIn() {
        localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItem))
    }
    addProductToCart(productId) {
        const matchingProduct = this.cartItem.find((elem) => {
            return elem.productId === productId
        })

        if (matchingProduct) {
            matchingProduct.quantity += 1;
        }
        else {
            this.cartItem.push({
                productId: productId,
                quantity: 1,
                deliveryOption: "1"
            })
        }
        this.#putCartIn();
    }
    removeProduct(productId) {
        document.querySelectorAll('.js-delete').forEach((btn) => {
            document.querySelectorAll(".js-cart-item-container").forEach((elem) => {
                if (productId === elem.dataset.delete) {
                    this.cartItem.forEach((item, index) => {
                        if (item.productId === productId) {
                            this.cartItem.splice(index, 1)

                            elem.remove()
                        }
                    })
                }
            })
        })
        this.#putCartIn();
    }
    saveDeliveryInfo(productId) {
        this.cartItem.forEach((product) => {
            if (product.productId === productId) {
                const selectedOption = document.querySelector(`input[name="delivery-option-${productId}"]:checked`).value;
                product.deliveryOption = selectedOption;
                this.#putCartIn();
            }
        })
    }
}


export const cart = new Cart('cart');
// cart.setCartIn();



// cart.addProductToCart('83d4ca15-0f35-48f5-b7a3-1ea210004f2e')
console.log(cart)




