import React, { useState, useEffect } from 'react'
import CsvForm from './CsvForm'
import ProductList from './ProductList'
import axiosService from '../utils/axiosService'
import { ProductListProps, CombinedProductsState } from '../types'

export default () => {
  const [data, setData] = useState<CombinedProductsState>({
    products: [],
    sums: {},
    startingDates: [],
  })

  const fetchData = async () => {
    try {
      const response = await axiosService.get<ProductListProps>('/products')
      setData(prevData => ({
        ...prevData,
        products: response.products,
        sums: response.sums,
        startingDates: response.startingDates,
      }));
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="m-11">
      <div>
        <CsvForm fetchData={fetchData} />
        <ProductList products={data.products} sums={data.sums} startingDates={data.startingDates} />
      </div>
    </div>
  )
}
