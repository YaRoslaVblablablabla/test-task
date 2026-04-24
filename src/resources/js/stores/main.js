import { defineStore } from 'pinia'
import { router } from '@inertiajs/vue3'

export const mainStore = defineStore('auth', {
  state: () => ({
    baseUrl: 'http://127.0.0.1:8001',
    user: null,
    categories: [
      { id:0, name: 'все категории' }
    ],
    products: [],
    meta: {},
    links: [],
    singleProduct: null,
    selectedCategory: 0,
    seach: '',
    toast: {
        show: false,
        message: '',
        type: 'success'
    }
  }),

  getters:{
    getCategories: state => state.categories,
    getShortString(str){
      return str && str.length > 120 ? str.slice(0, 120) + '...' : str;
    },
    getFormCategories: state => state.categories.slice(1),
    getIsAdmin: state => state.isAdmin,
    getBaseUrl: state => state.baseUrl,
    getSingleProduct: state => state.singleProduct,
    getBaseUrl: state => state.baseUrl,
    getFrom: state => state.meta.from,
    getTo: state => state.meta.to,
    getTotalProducts: state => state.meta.total,
    currentPage: state => state.meta.current_page,
    lastPage: state => state.meta.last_page,
    getProducts: state => state.products
    
  },

  actions: {
     showToast(message, type = 'success') {
        this.toast = {
            show: true,
            message,
            type
        }

        setTimeout(() => {
            this.toast.show = false
        }, 2500)
    },

    async login(email, password){
     
        let resp = await fetch(this.getBaseUrl + `/api/login`,{
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            email: email,
            password: password
          })
        })
        
        let data = await resp.json()
        if (!resp.ok) {
            this.showToast(data.message || 'Ошибка авторизации', 'error')
            return
        }

        localStorage.setItem('token', data.token)
        router.visit('/admin/products')
    },

    async deleteProduct(id){
      try {
        let resp = await fetch(this.baseUrl + `/api/products/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json'
          }
        })
        let data = await resp.json()
        this.showToast('Товар успешно удалён', 'success')
        let pageNumber = Math.abs(this.meta.to).toString().endsWith('1') ? this.meta.current_page -1 : this.meta.current_page
        this.fetchProducts(pageNumber)
      } catch (error) {
        console.error(error)
        this.showToast('Возникла ошибка перезагрузите страницу и попробуйте заново', 'error')
      }
    },

    async createProduct(form){
      try {
        let resp = await fetch(this.baseUrl + `/api/products`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(form)
        })
        let data = await resp.json()
        this.showToast('Товар успешно добавлен', 'success')
        router.visit('/admin/products')
      } catch (error) {
        console.error(error)
        this.showToast('Возникла ошибка перезагрузите страницу и попробуйте заново', 'error')
      }
    },

    async editProduct(form, id){
      try {
        let resp = await fetch(`${this.baseUrl}/api/products/${id}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(form)
        })

        let data = await resp.json()
        this.showToast('Товар успешно обновлён', 'success')
        router.visit('/admin/products')
      } catch (error) {
        console.error(error)
        this.showToast('Возникла ошибка перезагрузите страницу и попробуйте заново', 'error')
      }
    },

    async logout() {
      try {
        let resp = await fetch(this.baseUrl + '/api/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json'
          }
        })
        let data = await resp.json()
        localStorage.removeItem('token')
        router.visit('/')
      } catch (error) {
        console.error(error)
        this.showToast('Возникла ошибка перезагрузите страницу и попробуйте заново', 'error')
      }
    },

    async searchProducts(value){
      this.search = value
      this.fetchProducts(1)
    },

    async fetchCategories() {
      let resp = await fetch(this.baseUrl + '/api/categories')
      let data = await resp.json()
      this.categories = [ ...this.categories, ...data.data]
    },

    changeCategory(id){
      this.selectedCategory = id
      this.fetchProducts(1)
    },

    async fetchProducts(page = 1) {
      let url = '/api/products?page=' + page

      if(this.selectedCategory > 0){
        url += `&category=${this.selectedCategory}`
      }
      
      if (this.search && this.search.trim() !== '') {
       url += `&search=${this.search}`
      }

      console.log(url)

      let resp = await fetch(this.baseUrl + url)
      let data = await resp.json()
      this.products = data.data
      this.meta = data.meta
      this.links = data.links
    },

    async fetchProduct(id) {
      let resp = await fetch(this.baseUrl + `/api/products/${id}` )
      let data = await resp.json()
      this.singleProduct = data.data
    }
  },
})