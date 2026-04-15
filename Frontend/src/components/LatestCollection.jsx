import React, { useEffect, useState, useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem';

const LatestCollection = () => {

  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products])

  return (
    <div className='my-10 text-gray-800'>
      <div className='text-center text-2xl py-8'>
        <h2 className='font-bold'>
          LATEST <div className='text-orange-500 inline-block'>COLLECTIONS</div>
        </h2>
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          New Season, New Style
        </p>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
          latestProducts.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))
        }
      </div>
    </div>
  )
}

export default LatestCollection
