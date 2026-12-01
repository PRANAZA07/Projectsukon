import './style.css'
import { renderHome } from './pages/home.js'
import { renderAdmin } from './pages/admin.js'

const app = document.querySelector('#app')

function navigate(page) {
  const isAdmin = page === 'admin'

  const navbar = `
    <nav class="bg-slate-800 text-white py-4 pr-6 pl-2 shadow-md">
      <div class="w-full flex justify-between items-center">
        <span class="font-bold text-xl">Projectsukon</span>
        <div class="space-x-6">
          <button type="button" id="nav-home" class="cursor-pointer ${!isAdmin ? 'text-blue-400 font-bold underline' : 'hover:text-blue-300'}">Home</button>
          <button type="button" id="nav-admin" class="cursor-pointer ${isAdmin ? 'text-emerald-400 font-bold underline' : 'hover:text-emerald-300'}">Admin</button>
        </div>
      </div>
    </nav>
  `

  app.innerHTML = navbar + `<main id="page-content">${isAdmin ? renderAdmin() : renderHome()}</main>`

  // ปุ่มบน Navbar
  document.querySelector('#nav-home')?.addEventListener('click', () => navigate('home'))
  document.querySelector('#nav-admin')?.addEventListener('click', () => navigate('admin'))

  // ปุ่มภายในหน้า (ถ้ามีอยู่ใน home.js หรือ admin.js)
  document.querySelector('#go-admin')?.addEventListener('click', () => navigate('admin'))
  document.querySelector('#go-home')?.addEventListener('click', () => navigate('home'))
}

navigate('home')