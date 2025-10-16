// API Services

const API_URL = 'https://api.example.com';

export class UserService {
  async getUser(id) {
    try {
      const response = await fetch(API_URL + '/users/' + id);
      return await response.json();
    } catch (e) {
      console.log('Error:', e);
    }
  }

  async updateUser(id, data) {
    const response = await fetch(API_URL + '/users/' + id, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return await response.json();
  }

  async deleteUser(id) {
    await fetch(API_URL + '/users/' + id, {
      method: 'DELETE'
    });
  }
}

export class ProductService {
  constructor() {
    this.cache = {};
  }

  async getProducts() {
    const response = await fetch(API_URL + '/products');
    const data = await response.json();
    this.cache['products'] = data;
    return data;
  }

  async getProduct(id) {
    const response = await fetch(API_URL + '/products/' + id);
    const data = await response.json();
    return data;
  }

  async searchProducts(query) {
    const products = await this.getProducts();
    var results = [];
    for (var i = 0; i < products.length; i++) {
      if (products[i].name.includes(query) || products[i].description.includes(query)) {
        results.push(products[i]);
      }
    }
    return results;
  }
}

export const AuthService = {
  token: null,
  
  login: async function(username, password) {
    const response = await fetch(API_URL + '/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username: username, password: password }),
      headers: { 'Content-Type': 'application/json' }
    });
    const data = await response.json();
    this.token = data.token;
    localStorage.setItem('token', data.token);
    return data;
  },

  logout: function() {
    this.token = null;
    localStorage.removeItem('token');
  },

  isAuthenticated: function() {
    return this.token != null || localStorage.getItem('token') != null;
  }
};

