export function renderHome() {
  return `
    <div class="max-w-4xl mx-auto p-8 text-center">
      <h1 class="text-4xl font-bold text-blue-600 mb-4">ยินดีต้อนรับสู่หน้า Home</h1>
      <p class="text-gray-600 mb-6">นี่คือหน้าหลักของเว็บไซต์ Projectsukon</p>
      <button id="go-admin" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow">
        ไปที่หน้า Admin →
      </button>
    </div>
  `
}