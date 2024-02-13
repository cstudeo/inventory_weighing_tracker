import React from 'react'
import { render, fireEvent, waitFor } from '@testing-library/react'
import AxiosService from '../../utils/axiosService'

import App from '../App'

jest.mock('../../utils/axiosService', () => ({
  get: jest.fn().mockResolvedValue({
    data: [],
    sums: {},
    starting_dates: []
  }),
  post: jest.fn().mockResolvedValue({
    status: 'success'
  })
}));

describe('App Component', () => {

  test('renders CSV form and product list', async () => {
    const { getByText, getByLabelText } = render(<App />)
    expect(getByText('Want to add data?')).toBeDefined()
    expect(getByText('Products')).toBeDefined()
  })

  test('fetches data and renders product list with fetched data', async () => {
    const responseData = {
        data: [
          {
            id: 1,
            category: 'Category 1',
            date: '2024-02-08',
            product_id: 'P001',
            unit: 'kg',
            weight: 10,
            weight_in_kg: 10
          }
        ],
        sums: { 'Category 1': 10 },
        starting_dates: [{ started_date: '2024-02-08', created_at: '2024-02-08' }
    ],
      status: 200, // Simulate successful response status
      statusText: 'success' // Simulate successful response status text
    };
  
    (AxiosService.post as jest.Mock).mockResolvedValueOnce(responseData)
  
    const { getByText } = render(<App />)
  
    await waitFor(() => {
      expect(getByText('Products')).toBeDefined()
    })
  })
})

