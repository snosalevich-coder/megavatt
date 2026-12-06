
export class ApiService {
  constructor(baseUrl) {
    this.baseUrl = baseUrl
  }

  async get(endpoint) {
    const response = await fetch(`${this.baseUrl}${endpoint}`)

    if (!response.ok) {
      throw new Error('Ошибка получения данных с сервера')
    }

    return await response.json()
  }
}

// Наследование от ApiService
export class ProductService extends ApiService {
  constructor() {
   super(
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
)
  }

  async getProducts() {
    return await this.get('/products')
  }
}

// Декоратор для метода получения товаров
function logMethod(method, methodName) {
  return async function (...args) {
    console.log(`Вызван метод: ${methodName}`)
    return await method.apply(this, args)
  }
}

// Применяем декоратор
ProductService.prototype.getProducts = logMethod(
  ProductService.prototype.getProducts,
  'getProducts'
)
