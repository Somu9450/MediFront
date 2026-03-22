import axios from 'axios'

const api = axios.create({
  // TODO baseURL later
  // TODO: connect Supabase later
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
})

export default api
