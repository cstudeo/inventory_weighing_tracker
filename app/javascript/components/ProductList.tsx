import React from 'react'
import DataTable from 'react-data-table-component'
import { TransformedArray, ProductListProps } from '../types'
import { CategoriesColumns, ProductColumns, StartDateColumns } from '../constants'

const ProductList: React.FC<ProductListProps> = ({ products, sums, startingDates }) => {
  const transformedArray: TransformedArray[] = Object.entries(sums).map(([key, value]) => ({
    key,
    value: Number(Number(value).toFixed(2))
  }));

  return (
    <div className='mt-5'>
      <div className='flex flex-col lg:flex-row lg:space-x-9'>
        <div className='w-full lg:w-2/3 border border-solid'>
          <DataTable
            title='Products'
            columns={ProductColumns}
            data={products}
            pagination
            paginationPerPage={15}
            highlightOnHover
            responsive
          />
        </div>
        <div className='w-full lg:w-1/3'>
          <div className='mb-5 border border-solid'>
            <DataTable
              title='Sum by categories'
              /* @ts-ignore */
              columns={CategoriesColumns} 
              data={transformedArray}
              pagination
              paginationPerPage={5}
              highlightOnHover
              responsive
            />
          </div>
          <div className='mb-3 border border-solid'>
            <DataTable
              title='Start Importing date'
              columns={StartDateColumns}
              data={startingDates}
              pagination
              paginationPerPage={5}
              highlightOnHover
              responsive
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
