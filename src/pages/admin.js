export function renderAdmin() {
  return `
    <div class="max-w-4xl mx-auto p-8 text-center">
      <h1 class="text-4xl font-bold text-emerald-600 mb-4">ระบบจัดการหลังบ้าน (Admin)</h1>
      <p class="text-gray-600 mb-6">หน้านี้สำหรับผู้ดูแลระบบจัดการข้อมูล</p>
      <button id="go-home" class="bg-gray-700 hover:bg-gray-800 text-white font-semibold px-6 py-2 rounded-lg shadow">
        ← กลับไปหน้า Home
      </button>
    </div>
  `
}