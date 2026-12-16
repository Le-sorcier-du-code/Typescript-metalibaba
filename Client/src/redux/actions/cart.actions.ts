export const MODIFY_CART = "MODIFY_CART"
export const CLEAN_CART = "CLEAN_CART"

import { Dispatch } from "redux"

//Correction à apporter au cas particulier de newProduct

type cartProps = {
    id :string,
    cart: any,
    product: {id: string}
    newProduct : {id: string, quantity: number}
    quantity: number,
    quantityAdded: number
}
export const addToCart = ({cart, newProduct, quantityAdded} : cartProps, dispatch:Dispatch) => {
        const same = cart.findIndex((cartIndexFound: Dispatch) => cartIndexFound.id === newProduct.id)
        if (same === -1) {
            newProduct.quantity = quantityAdded
            cart.push(newProduct)
        } else {
            cart[same].quantity += quantityAdded
        }
        const localCart = JSON.stringify(cart)
        window.localStorage.setItem("metalibaba", localCart)

        dispatch({
            type: MODIFY_CART,
            payload: cart,
        })
}

export const deleteFromCart = ({cart, product} : cartProps, dispatch:Dispatch) => {
        const newCart = cart.filter((filteredCart: Dispatch) => filteredCart.id !== product.id)
        dispatch({
            type: MODIFY_CART,
            payload: newCart,
        })
}

export const cleanCart = (dispatch:Dispatch) => {
        dispatch({
            type: CLEAN_CART,
            payload: null
        })
}