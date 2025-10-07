import React, { useContext, useState } from 'react'
import menu, { AllArray } from '../Routes/Data'
import { LuHeart } from "react-icons/lu";
import { FiShoppingCart } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { FiMenu } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import CardContext from './CardContext';
const Navbar = () => {
    const [isOpenbar,setOpenbar] = useState(false);
    const[openSearch,setOpenSearch]= useState(false);
    const [orderCart,setOrderCart] = useState(false);
    const {cart,removeCart} = useContext(CardContext);

    const [SearchData,setSearchData] = useState("");
 const FilterProduct = AllArray.filter((s)=>s.name.toLowerCase().includes(SearchData.toLowerCase()))

  return (
    <div className='w-full h-[60px] lg:shadow-md sticky top-0 z-50 bg-white  '>
        <div className='w-[90%] h-full flex  items-center m-auto'>
            {/* logo and menu */}
            <div className=' w-[50%] flex justify-between items-center'>
                <Link to="/" className='text-3xl font-bold tracking-widest'>NIKE</Link>
                <ul className='lg:flex hidden gap-5'>
                    {menu.map((m)=>(
                        <li className='group relative py-2 '><a className='uppercase  text-gray-700 hover:text-black ' href={m.link}>{m.title}
                         <span className='absolute left-[-1px]  bottom-1 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full '></span></a></li>
                    ))}
                </ul>
            </div>
            {/* Right part */}
            <div className='w-[50%] relative h-full flex justify-end items-center gap-3 '>
                <div className='relative lg:flex hidden'>
                    <IoSearch className='text-xl absolute top-[5px] left-3 ' />
                    <input onChange={(e)=>setSearchData(e.target.value)} value={SearchData}  onClick={()=>setOpenSearch(true)} type="text" placeholder="Let's find something..." className='border-b px-10 py-[3px]  outline-none' />

                </div>
{/* Search Result */}
  <div className="w-full mt-4 max-h-[250px] absolute top-10 overflow-y-auto bg-white rounded-xl shadow-md border-gray-200">
                    {SearchData && FilterProduct.length > 0 ? (
                        FilterProduct.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 border-b last:border-none py-3 px-4 
                                    hover:bg-gray-50 hover:scale-[1.01] transition-all duration-300 cursor-pointer">
                            {/* 🖼️ Product Image */}
                            <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 object-cover rounded-lg shadow-sm border"
                            />

                            {/* 📝 Product Info */}
                            <div className="flex-1">
                            <h4 className="text-gray-800 font-semibold text-sm md:text-base line-clamp-1">
                                {item.name}
                            </h4>
                            <p className="text-gray-500 text-xs md:text-sm line-clamp-2">
                                {item.description || "No description available."}
                            </p>
                            </div>

                            {/* 💲 Price */}
                            <span className="text-green-600 font-semibold text-sm md:text-base">
                            ${item.price.toFixed(2)}
                            </span>
                        </div>
                        ))
                    ) : (
                        SearchData && (
                        <p className="text-gray-400 text-center py-4">
                            No product found...
                        </p>
                        )
                    )}
                </div>

                <LuHeart className='text-4xl lg:flex hidden p-2 hover:bg-gray-300 rounded-xl' />
                <IoSearch onClick={()=>setOpenSearch(true)} className='text-3xl   active:bg-gray-300 p-1 rounded-xl lg:hidden flex' />
                <div className='relative ' onClick={()=>setOrderCart(true)}>
                    <FiShoppingCart className='text-4xl p-2 hover:bg-gray-300 rounded-xl  ' />
                    <div className='w-4 h-4 rounded-full bg-red-500 text-white absolute -top-0 left-5 flex justify-center items-center text-[10px]'>{cart.length}</div>
                    
                </div>
                <FaRegUser className='text-4xl lg:flex hidden p-2 hover:bg-gray-300 rounded-xl' />        
                <FiMenu onClick={()=>setOpenbar(!isOpenbar)}  className='text-3xl lg:hidden flex p-1 active:bg-gray-300 rounded-xl' />      
            </div>
        </div>
        {/* Side bar */}
        <div className={`w-[75%] h-screen fixed z-50 top-0 left-0 bg-gray-300 lg:hidden ${isOpenbar ? 'translate-x-0' : '-translate-x-full'} transition-all duration-400 ease-in-out`} >
            <div className='w-full h-[60px] border-b flex items-center justify-between px-4 '>
                <a href="/" className='text-2xl font-bold '>Sneaker</a>
                <IoCloseSharp onClick={()=>setOpenbar(!isOpenbar)} className='text-3xl p-1 active:bg-gray-500 rounded-xl' />
            </div>
            <div>
               <ul className='mt-2 gap-5'>
                    {menu.map((m)=>(
                        <li className='group py-2 hover:bg-gray-400 '><a className='uppercase px-4 text-gray-700 hover:text-black ' href={m.link}>{m.title}
                         </a></li>
                    ))}
                </ul> 
            </div>
        </div>
        {/* Open search */}
        <div className={`w-full lg:h-[40%]  md:h-[20%] h-[30%] bg-gray-200 top-0 lg:hidden fixed left-0 shadow-md ${openSearch ? 'translate-y-0':'-translate-y-full'} transition-all duration-300 ease-in-out`}>
            <div className='w-full h-full flex items-center px-10 pt-10 lg:px-25 lg:pt-15 '>
                <input onChange={(e)=>setSearchData(e.target.value)} value={SearchData} className='border w-full bg-white rounded-xl outline-0 px-10 py-3 md:py-5 lg:py-5 text-xl' type="text" placeholder="Let's find something...." />
                 <IoCloseSharp onClick={()=>{setOpenSearch(false);setSearchData("");}} className='text-4xl p-1 absolute top-5 cursor-pointer lg:right-10 right-5  active:bg-gray-400 rounded-xl' />
            </div> 
            {/* SearchResult */}
             <div className="w-full mt-0 max-h-[250px] overflow-y-auto bg-white rounded-xl shadow-md border border-gray-200">
                    {SearchData && FilterProduct.length > 0 ? (
                        FilterProduct.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 border-b last:border-none py-3 px-4 
                                    hover:bg-gray-50 hover:scale-[1.01] transition-all duration-300 cursor-pointer">
                            {/* 🖼️ Product Image */}
                            <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 object-cover rounded-lg shadow-sm border"
                            />

                            {/* 📝 Product Info */}
                            <div className="flex-1">
                            <h4 className="text-gray-800 font-semibold text-sm md:text-base line-clamp-1">
                                {item.name}
                            </h4>
                            <p className="text-gray-500 text-xs md:text-sm line-clamp-2">
                                {item.description || "No description available."}
                            </p>
                            </div>

                            {/* 💲 Price */}
                            <span className="text-green-600 font-semibold text-sm md:text-base">
                            ${item.price.toFixed(2)}
                            </span>
                        </div>
                        ))
                    ) : (
                        SearchData && (
                        <p className="text-gray-400 text-center py-4">
                            No product found...
                        </p>
                        )
                    )}
                </div>
        </div>
        
        
        {/* order cart sidbar */}
        <div className={`w-[100%] md:w-1/2 lg:w-[30%] h-screen overflow-y-scroll fixed z-50 top-0 right-0 bg-white  shadow-md shadow-black/50
                ${orderCart ? 'translate-x-0' : 'translate-x-full'} transition-all duration-400 ease-in-out
            `}>
              {/* header */}
            <div className='w-full h-[80px] px-4 flex items-center justify-between border-b border-black'>
                {/* logo */}
                <a href="" className='text-2xl font-bold text-black'>{cart.length} ITEM</a>
                <IoCloseSharp className='text-black text-3xl md:text-4xl cursor-pointer'
                onClick={()=>setOrderCart(false)}
                />
            </div>

            {/* content cart */}
            <div className='w-full h-[100px] p-1 px-0'>
                {cart.length === 0 ? (<p className='text-md text-center mt-4'>Cart is empty</p>) : (cart.map((cart)=>(
                    <ul className='w-full h-full bg-gray-100 mb-1 p-2 pe-4 flex items-center  rounded-md overflow-hidden'>
                        <li className='w-[30%] h-full rounded-xl border-0 bg-amber-200'>
                            <img className=' w-full h-full object-cover' src={cart.image} alt="" />
                        </li>
                        <li className='w-[50%] px-2'>
                            <h1 className='text-slate-900 text-md'>{cart.name}</h1>
                        </li>
                        <li className='w-[20%]'>
                            <button onClick={()=>removeCart(cart.id)} className='bg-red-500 py-1 text-md px-4 cursor-pointer text-white rounded-md'>cancel</button>
                        </li>
                    </ul>
                )))}
                
            </div>

        </div>

    </div>
  )
}

export default Navbar