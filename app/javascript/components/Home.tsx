import React, { useState, useEffect } from 'react'
import CsvForm from './CsvForm'
import ProductList from './ProductList'
import axiosService from '../utils/axiosService'
import { ProductListProps, CombinedProductsState } from '../types'
import MyLoader from './Loader'
import { Alert } from 'flowbite-react'

export default () => {
  const [data, setData] = useState<CombinedProductsState>({
    products: [],
    sums: {},
    startingDates: [],
  })
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await axiosService.get<ProductListProps>('/products')
      setData(prevData => ({
        ...prevData,
        products: response.products,
        sums: response.sums,
        startingDates: response.startingDates,
      }))
    } catch (error) {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className='m-11'>
      <div>
        {error && <Alert color='warning' onDismiss={() => setError(false)} className='flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400'>
          <span className='font-medium'>Failed!</span> Data could not be load from server
        </Alert>}
        <MyLoader active={loading} />
        <CsvForm fetchData={fetchData} />
        <ProductList products={data.products} sums={data.sums} startingDates={data.startingDates} />
      </div>
    </div>
  )
}
