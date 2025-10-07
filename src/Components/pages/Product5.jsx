import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
import AOS from "aos";
import { Product1Item, ShoeCategory } from '../Routes/Data';
const Product5 = () => {
     useEffect(() => {
                        AOS.init({
                          duration: 1200, // animation duration in ms
                          once: true, // whether animation should happen only once while scrolling down
                        });
                      }, []);
   return (
        <div className="w-full h-auto px-10 ">
          <div className="w-full h-auto py-8 ">
            <h1 className="text-center text-4xl font-bold ">
              Category in Product2 
            </h1>
            <div className="w-full h-auto flex flex-wrap justify-center gap-6 p-10">
              {Product1Item.map((items) => (
                <div
                  className='lg:w-[20%] md:w-[47%] w-full h-[350px] shadow-xl rounded-xl p-3'
                            data-aos="zoom-in"             
                            data-aos-delay={items.id * 50}  
                            data-aos-easing="ease-in-out ">
                  <div className="w-full h-[60%] rounded-xl overflow-hidden">
                    <img
                      className="w-full h-full object-cover transform hover:scale-110 transition-all duration-500 ease-in-out"
                      src={items.image}
                      alt=""
                    />
                  </div>
                  <div className="w-full h-[40%] p-3 ">
                    <h1 className="text-[14px] font-bold line-clamp-1">
                      {items.name}
                    </h1>
                    <p className="text-[13px] line-clamp-2 mb-3  py-2">
                      {items.description}
                    </p>
                    
                        <span className='pe-10 text-[16px] text-green-500'>{items.price}$</span>
                    <Link to={items.linkURL} className="px-3 py-2 bg-black  text-white rounded-xl font-mono mt-2">
                          Order Now
                    </Link>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
}

export default Product5