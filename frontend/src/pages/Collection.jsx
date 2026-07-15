import React, { use, useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext.jsx";
import { assets } from "../assets/assets.js";
import Title from "../components/Title.jsx";
import ProductItem from '../components/ProductItem.jsx'

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProduct, setFilterProduct] = useState([])
  const [category,setCategory] = useState([])
  const [subCategory,setSubCategory] = useState([])
  const [sortType,setSortType] = useState("relavent")


  // filter category logic
  const toggleCategory = (e) =>{
    if(category.includes(e.target.value)){
      setCategory(pre=>pre.filter(item=>item !== e.target.value))
    }else{
      setCategory(pre=>[...pre,e.target.value])
    }
  }


  const toggleSubCategory = (e) =>{
    if(subCategory.includes(e.target.value)){
      setSubCategory(pre=>pre.filter(item=>item !== e.target.value))
    }else{
      setSubCategory(pre=>[...pre,e.target.value])
    }
  }


  // apply filter
  const applyFilter = () =>{
    let productCopy = products.slice();

    //to search the item
    if(showSearch && search){
      productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }


    if(category.length > 0){
      productCopy = productCopy.filter(item => category.includes(item.category))
    }

    if(subCategory.length > 0){
      productCopy = productCopy.filter(item => subCategory.includes(item.subCategory))
    }
    setFilterProduct(productCopy)
  }

  // sort product
  const sortProduct = () =>{
    let fpCopy = filterProduct.slice()
    switch(sortType){
      case 'low-high':
        setFilterProduct(fpCopy.sort((a,b)=>(a.price - b.price)));
        break;

      case 'high-low':
        setFilterProduct(fpCopy.sort((a,b)=>(b.price - a.price)));
        break;

        default:
          applyFilter();
          break;
    }
  }

  useEffect(()=>{
    applyFilter()
  },[category,subCategory,search,showSearch])

  useEffect(()=>{
    sortProduct()
  },[sortType])


  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* filter option */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showFilter ? "rotate-90" : ""}`}
            src={assets.dropdown_icon}
            alt=""
          />
        </p>

        {/* category filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORYS</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input onChange={toggleCategory} className="w-3" type="checkbox" value={"Men"} />
              Men
            </p>

            <p className="flex gap-2">
              <input onChange={toggleCategory} className="w-3" type="checkbox" value={"Women"} />
              Women
            </p>

            <p className="flex gap-2">
              <input onChange={toggleCategory} className="w-3" type="checkbox" value={"Kids"} />
              Kids
            </p>
          </div>
        </div>

        {/* SubCategory filter */}

        <div
          className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? "" : "hidden"} sm:block`}
        >
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input onChange={toggleSubCategory} className="w-3" type="checkbox" value={"Topwear"} />
              Topwear
            </p>

            <p className="flex gap-2">
              <input onChange={toggleSubCategory} className="w-3" type="checkbox" value={"Bottomwear"} />
              Bottomwear
            </p>

            <p className="flex gap-2">
              <input onChange={toggleSubCategory} className="w-3" type="checkbox" value={"Winterwear"} />
              Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* right side */}

      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />

          {/* product Sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className="border-2 border-gray-300 text-sm px-2">
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* map product */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 gap-y-6 mt-10">
          {
            filterProduct.map((item,index)=>{
              return(
              <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
              )
            })
          }
        </div>
      </div>
    </div>
  );
};

export default Collection;
