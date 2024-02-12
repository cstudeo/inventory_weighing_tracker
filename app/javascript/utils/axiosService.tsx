import axios, { AxiosResponse, AxiosError } from 'axios'

class AxiosService {
  async get<T>(url: string): Promise<T> {
    try {
      const response: AxiosResponse<T> = await axios.get(url)
      return response.data
    } catch (error) {
      this.handleError(error)
      return Promise.reject(error)
    }
  }

  async post<T>(url: string, data: any, headers: any): Promise<T> {
    try {
      const response: AxiosResponse<T> = await axios.post(url, data, headers)
      return response.data
    } catch (error) {
      this.handleError(error)
      return Promise.reject(error)
    }
  }

  private handleError(error: any) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError
      if (axiosError.response) {
        console.error('Response Error:', axiosError.response.status)
        console.error('Response Data:', axiosError.response.data)
      } else if (axiosError.request) {
        console.error('Request Error:', axiosError.request)
      } else {
        console.error('Error:', axiosError.message)
      }
    } else {
      console.error('Error:', error)
    }
  }
}

export default new AxiosService()
