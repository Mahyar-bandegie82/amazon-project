function Cart() {
    const cart = {
        cartItem: undefined,
        setCartIn: function () {
            this.cartItem = JSON.parse(localStorage.getItem('cart'));
            if (!this.cartItem) {
                this.cartItem = []
                localStorage.setItem('cart', JSON.stringify(this.cartItem))
            }
        },
        putCartIn: function () {
            localStorage.setItem('cart', JSON.stringify(this.cartItem))
        },
        addProductToCart: function (productId) {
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
            this.putCartIn();
        },
        removeProduct: function (productId) {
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
            this.putCartIn();
        },
        saveDeliveryInfo: function (productId) {
            this.cartItem.forEach((product) => {
                if (product.productId === productId) {
                    const selectedOption = document.querySelector(`input[name="delivery-option-${productId}"]:checked`).value;
                    product.deliveryOption = selectedOption;
                    this.putCartIn();
                }
            })
        }
    }

    return cart;
}

export const cart = Cart();
cart.setCartIn();
// cart.addProductToCart('83d4ca15-0f35-48f5-b7a3-1ea210004f2e')
console.log(cart)




