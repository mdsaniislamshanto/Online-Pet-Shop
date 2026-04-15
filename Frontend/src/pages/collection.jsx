import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {
  const { products, search , showSearch } = useContext(ShopContext)

  console.log("Products in Collection component:", products);

  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState('')      // single category
  const [subCategory, setSubCategory] = useState('') // single type
  const [sortType, setSortType] = useState('relevant')

  const toggleCategory = (e) => {
    const value = e.target.value
    setCategory(prev => (prev === value ? '' : value))
  }

  const toggleSubCategory = (e) => {
    const value = e.target.value
    setSubCategory(prev => (prev === value ? '' : value))
  }

  const applyFilterAndSearch = () => {
    let productsCopy = products.slice()

    if (category) {
      productsCopy = productsCopy.filter(item => item.category === category)
    }
    if (subCategory) {
      productsCopy = productsCopy.filter(item => item.subCategory === subCategory)
    }
    if (search.trim() !== '') {
      const searchLower = search.toLowerCase()
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(searchLower))
    }
    setFilterProducts(productsCopy)
  }

  const sortProduct = () => {
    let fpCopy = [...filterProducts]
    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => a.price - b.price))
        break
      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => b.price - a.price))
        break
      case 'relevant':
      default:
        applyFilterAndSearch()
        break
    }
  }

  useEffect(() => {
    if (!category && !subCategory && search.trim() === '') {
      setFilterProducts(products)
    } else {
      applyFilterAndSearch()
    }
  }, [products, category, subCategory, search])

  useEffect(() => {
    sortProduct()
  }, [sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t text-gray-800'>
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt='' />
        </p>
        <div className={`border border-gray-300 pl-5 pr-4 py-4 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORISE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-600'>
            <p className='flex gap-2'>
              <input
                className='w-3'
                type='checkbox'
                value='Food & Nutrition'
                checked={category === 'Food & Nutrition'}
                onChange={toggleCategory}
              /> Food & Nutrition
            </p>
            <p className='flex gap-2'>
              <input
                className='w-3'
                type='checkbox'
                value='Health & Care'
                checked={category === 'Health & Care'}
                onChange={toggleCategory}
              /> Health & Care
            </p>
            <p className='flex gap-2'>
              <input
                className='w-3'
                type='checkbox'
                value='Accessories & Toys'
                checked={category === 'Accessories & Toys'}
                onChange={toggleCategory}
              /> Accessories & Toys
            </p>
          </div>
        </div>
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-600'>
            <p className='flex gap-2'>
              <input
                className='w-3'
                type='checkbox'
                value='Grooming Products'
                checked={subCategory === 'Grooming Products'}
                onChange={toggleSubCategory}
              /> Grooming Products
            </p>
            <p className='flex gap-2'>
              <input
                className='w-3'
                type='checkbox'
                value='Toys'
                checked={subCategory === 'Toys'}
                onChange={toggleSubCategory}
              /> Toys
            </p>
            <p className='flex gap-2'>
              <input
                className='w-3'
                type='checkbox'
                value='Food'
                checked={subCategory === 'Food'}
                onChange={toggleSubCategory}
              /> Food
            </p>
          </div>
        </div>
      </div>
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <h2 className='font-bold text-gray-800'>
            ALL <span className='text-orange-500'>COLLECTIONS</span>
          </h2>
          <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value='relevant'>Sort by: Relevant</option>
            <option value='low-high'>Sort by: Low to High</option>
            <option value='high-low'>Sort by: High to Low</option>
          </select>
        </div>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterProducts.length > 0 ? (
            filterProducts.map((item, index) => (
              <ProductItem
                key={index}
                name={item.name}
                id={item._id}
                price={item.price}
                image={item.image}
              />
            ))
          ) : (
            <p className='text-gray-600'>No products found</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Collection
