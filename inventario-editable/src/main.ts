import { mountApp } from './App'
import './style.css'

const app = document.querySelector<HTMLElement>('#app')

if (!app) {
  throw new Error('No se encontro el contenedor principal de la app.')
}

mountApp(app)
