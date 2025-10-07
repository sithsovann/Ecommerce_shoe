import React, { useEffect } from "react";
import { ShoeCategory } from "../Routes/Data";
import AOS from "aos";
import { Link } from "react-router-dom";
const Category = () => {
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
          Top Category
        </h1>
        <div className="w-full h-auto flex flex-wrap justify-center gap-4 p-10">
          {ShoeCategory.map((items) => (
            <div
              className='lg:w-[18%] md:w-[47%] w-full h-[300px] shadow-xl rounded-xl p-3'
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
                <p className="text-[13px] line-clamp-1 py-2 mb-3">
                  {items.description}
                </p>
                <Link to={items.linkURL} className="px-3 py-2  bg-black text-white rounded-xl font-mono  hover:bg-transparent hover:text-black hover:outline-1">
                  ViewMore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Category;
