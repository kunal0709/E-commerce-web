

import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from "../context/ShopContext"
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {

  const { products } = useContext(ShopContext)

  const [showFilter, setShowFilter] = useState(false)
  const [filteredProducts, setFilteredProducts] = useState([])
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relevant')

  // Toggle Category
  const toggleCategory = (e) => {

    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  // Toggle SubCategory
  const toggleSubCategory = (e) => {

    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  // Filter + Sort Products
  const applyFilter = () => {

    let productCopy = products.slice()

    // Category Filter
    if (category.length > 0) {
      productCopy = productCopy.filter(item =>
        category.includes(item.category)
      )
    }

    // SubCategory Filter
    if (subCategory.length > 0) {
      productCopy = productCopy.filter(item =>
        subCategory.includes(item.subCategory)
      )
    }

    // Sorting
    switch (sortType) {

      case 'low-high':
        productCopy.sort((a, b) => a.price - b.price)
        break

      case 'high-low':
        productCopy.sort((a, b) => b.price - a.price)
        break

      default:
        break
    }

    setFilteredProducts(productCopy)
  }

  // Apply Filters + Sorting
  useEffect(() => {
    applyFilter()
  }, [category, subCategory, sortType, products])

  return (

    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>

      {/* FILTER OPTIONS */}
      <div className='min-w-60'>

        {/* FILTER BUTTON */}
        <p
          onClick={() => setShowFilter(!showFilter)}
          className='my-2 text-xl flex items-center cursor-pointer gap-2'
        >
          FILTERS

          <img
            className={`h-3 sm:hidden transition-transform duration-300 ${showFilter ? 'rotate-90' : ''
              }`}
            src={assets.dropdown_icon}
            alt=""
          />
        </p>

        {/* CATEGORY FILTER */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6
          ${showFilter ? 'block' : 'hidden'} sm:block`}
        >

          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>

          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>

            <label className='flex gap-2'>
              <input
                type="checkbox"
                className='w-3'
                value={'Men'}
                onChange={toggleCategory}
              />
              Men
            </label>

            <label className='flex gap-2'>
              <input
                type="checkbox"
                className='w-3'
                value={'Women'}
                onChange={toggleCategory}
              />
              Women
            </label>

            <label className='flex gap-2'>
              <input
                type="checkbox"
                className='w-3'
                value={'Kids'}
                onChange={toggleCategory}
              />
              Kids
            </label>

          </div>
        </div>

        {/* SUBCATEGORY FILTER */}
        <div
          className={`border border-gray-300 pl-5 py-3 my-6
          ${showFilter ? 'block' : 'hidden'} sm:block`}
        >

          <p className='mb-3 text-sm font-medium'>TYPE</p>

          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>

            <label className='flex gap-2'>
              <input
                type="checkbox"
                className='w-3'
                value={'Topwear'}
                onChange={toggleSubCategory}
              />
              Topwear
            </label>

            <label className='flex gap-2'>
              <input
                type="checkbox"
                className='w-3'
                value={'Bottomwear'}
                onChange={toggleSubCategory}
              />
              Bottomwear
            </label>

            <label className='flex gap-2'>
              <input
                type="checkbox"
                className='w-3'
                value={'Winterwear'}
                onChange={toggleSubCategory}
              />
              Winterwear
            </label>

          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className='flex-1'>

        <div className='flex justify-between text-base sm:text-2xl mb-4'>

          <Title text={'All'} text2={'COLLECTIONS'} />

          {/* SORT DROPDOWN */}
          <select
            onChange={(e) => setSortType(e.target.value)}
            className='border-2 border-gray-300 text-sm px-2'
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>

        </div>

        {/* PRODUCTS */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>

          {
            filteredProducts.map((item, index) => (

              <ProductItem
                key={index}
                name={item.name}
                id={item._id}
                price={item.price}
                image={item.image}
              />
            ))
          }

        </div>

      </div>

    </div>
  )
}

export default Collection

