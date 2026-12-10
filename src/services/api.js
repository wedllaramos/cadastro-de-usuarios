import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api-usuarios-g7ie.onrender.com'
})

export default api