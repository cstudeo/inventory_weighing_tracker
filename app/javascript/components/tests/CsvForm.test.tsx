import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';

import App from '../App';

jest.mock('axios', () => ({
  get: jest.fn(),
  post: jest.fn()
}));

describe('App Component', () => {
  beforeEach(() => {
    jest.clearAllMocks(); // Clear all mocks before each test
    // Mock the axios get method
    (axios.get as jest.Mock).mockResolvedValueOnce({
      data: {
        data: [],
        sums: {},
        starting_dates: []
      }
    });
  });

  test('renders CSV form and product list', async () => {
    const { getByText, getByLabelText } = render(<App />);
    expect(getByText('Want to add data?')).toBeDefined();
    expect(getByText('Products')).toBeDefined();

    // Mock file upload
    const file = new File([''], 'example.csv', { type: 'text/csv' });
    fireEvent.change(getByLabelText('Choose a CSV files:'), { target: { files: [file] } });
    fireEvent.click(getByText('Upload File'));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledTimes(1);
      expect(axios.post).toHaveBeenCalledWith('/upload_csvs', expect.any(FormData), {
        headers: {
          'Content-Type': 'multipart/form-data',
          'X-CSRF-Token': null,
        },
      });
    });
  });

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
      statusText: 'OK' // Simulate successful response status text
    };
  
    // Mock the axios post method with resolved value
    (axios.post as jest.Mock).mockResolvedValueOnce(responseData);
  
    const { getByText } = render(<App />);
  
    await waitFor(() => {
      expect(getByText('Products')).toBeDefined();
    });
  });
});
