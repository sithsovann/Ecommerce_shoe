import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Product1Item } from '../Routes/Data';
import { FaRegStar } from "react-icons/fa6";
import { FaCartShopping } from "react-icons/fa6";
import CardContext from './CardContext';
import { IoCloseSharp } from "react-icons/io5";
const Product2Detail = () => {
   const {id} = useParams();

  const resultProduct = Product1Item.find((p)=>p.id === parseInt(id));
  const {addToCart} = useContext(CardContext);

  return (
    <div className='w-full h-auto  flex-wrap  px-8 p-5 '>
      <div className='flex justify-between'>
        <h1 className='text-2xl'>Detail Product </h1>
       <Link to={"/Product2"}><IoCloseSharp className='text-2xl'/></Link>
      </div>
      <hr />
      <div className='w-full h-auto md:h-[400px] flex flex-wrap  mt-4 '>

        {/* image */}
        <div className='w-full md:w-1/2 h-full bg-sky-300 overflow-hidden  rounded-2xl'>
          <img className='w-full h-full object-cover' src={resultProduct.image} alt={resultProduct.name} />
        </div>
        {/* detail */}
        <div className='w-full md:w-1/2 h-full p-5 '>
          <h1 className='text-4xl'>{resultProduct.name}</h1>
          <p className='my-3 flex gap-1'><FaRegStar className='text-xl' />
                                         <FaRegStar className='text-xl' />
                                         <FaRegStar className='text-xl' />
                                         <FaRegStar className='text-xl' />
                                         <FaRegStar className='text-xl' /><span className='ms-3 text-gray-400'>( 1 customer review )</span></p>
          <p className='my-3 text-3xl font-bold'>{resultProduct.price} $</p>
          <p className='text-gray-600 my-3'>{resultProduct.description}</p>
          <p className='text-xl my-3'>QTY: {resultProduct.qty}</p>
          
            <button onClick={()=>addToCart(resultProduct)} className='w-[90%] py-3 cursor-pointer mt-36 hover:bg-gray-800 bg-black text-white relative'>Add to card <FaCartShopping className='absolute top-4 right-50 text-white'/> </button>
            
        </div>
      </div>
    </div>
  )
}

export default Product2Detail