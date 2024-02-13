import React, { useState } from 'react'
import { Accordion } from 'flowbite-react'
import axiosService from '../utils/axiosService'
import { Alert } from 'flowbite-react'

interface CsvFormProps {
  fetchData: () => void
}

interface FormSubmitEvent extends React.FormEvent<HTMLFormElement> {
  target: HTMLInputElement
}

interface SubmissionResponse {
  status: String
}

const CsvForm: React.FC<CsvFormProps> = ({ fetchData }) => {
  const [error, setError] = useState<boolean>(false)
  const handleSubmit = async (e: FormSubmitEvent) => {
    e.preventDefault()
    const filesInput = e.target.querySelector("input[type='file']") as HTMLInputElement

    const files = filesInput.files

    if (!files) {
      console.error('No files selected')
      return
    }

    const csrfTokenElement = document.querySelector('meta[name="csrf-token"]')

    const formData = new FormData()
    for (const file of files) {
      formData.append('csvFiles[]', file)
    }//

    try {
      const response = await axiosService.post<SubmissionResponse>('/upload_csvs', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'X-CSRF-Token': csrfTokenElement && csrfTokenElement.getAttribute('content')
        }
      })
      response.status === 'success' && fetchData()
      response.status === 'unprocessable_entity' && setError(true)
    } catch (error) {
      setError(true)
    }
  }

  return (
    <div>
      {error && <Alert color='warning' onDismiss={() => setError(false)} className='flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400'>
        <span className='font-medium'>Failed!</span> File could not be parsed
      </Alert>}
      <Accordion collapseAll>
        <Accordion.Panel>
          <Accordion.Title className='text-3xl font-bold text-center'>Want to add data?</Accordion.Title>
          <Accordion.Content>
            <form onSubmit={handleSubmit} className='space-x-4'>
              <label htmlFor='csvFile'>Choose a CSV files:</label>
              <input
                className='bg-green-600 hover:bg-green-800 text-white font-bold py-2 px-4 rounded'
                type='file'
                id='csvFile'
                accept='.csv'
                multiple
                required
              />
              <button type='submit' className='bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded'>Upload File</button>
            </form>
          </Accordion.Content>
        </Accordion.Panel>
      </Accordion>
    </div>
  )
}

export default CsvForm
