import React, { createContext, useState } from 'react'
import Swal from 'sweetalert2'
// Create Context
export const CardContext = createContext();
export const CardProvider = ({children}) => {
    const [cart,setCart] = useState([]);

    // add to cart
    const addToCart = (product) => {
  Swal.fire({
    title: "តើអ្នកចង់បន្ថែមទំនិញនេះទេ?",
    text: `${product.name} នឹងត្រូវបានបន្ថែមទៅក្នុងកន្ត្រក!`,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "បន្ថែម",
    cancelButtonText: "បោះបង់"
  }).then((result) => {
    if (result.isConfirmed) {
      setCart((prev) => [...prev, product]);
      Swal.fire({
        title: "បានបន្ថែម!",
        text: `${product.name} ត្រូវបានដាក់ក្នុងកន្ត្រក។`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
};
const removeCart = (id, name) => {
  Swal.fire({
    title: "តើអ្នកចង់លុបទំនិញនេះទេ?",
    text: `${name} នឹងត្រូវបានដកចេញពីកន្ត្រក!`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "លុបចេញ",
    cancelButtonText: "បោះបង់"
  }).then((result) => {
    if (result.isConfirmed) {
      setCart((cart) => cart.filter((c) => c.id !== id));
      Swal.fire({
        title: "បានលុប!",
        text: `${name} ត្រូវបានដកចេញពីកន្ត្រក។`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
};


    // console.log(cart);
    
  return (
    <CardContext.Provider value={{cart,addToCart,removeCart}}>
        {children}
    </CardContext.Provider>
  )
}

export default CardContext