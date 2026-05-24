import Sidebar from "../components/Sidebar";

export default function Home() {
  return (
    <div className="flex" dir="rtl">

      <Sidebar />

      <main className="flex-1 min-h-screen bg-gray-100 p-10">

        <h1 className="text-4xl font-bold text-blue-700">
          نظام إدارة المعدات الطبية
        </h1>

        <p className="mt-4 text-lg text-gray-700">
          مرحبًا بك في لوحة التحكم
        </p>

        <div className="grid grid-cols-3 gap-6 mt-10">

          <div className="bg-white rounded-2xl p-6 shadow">
            <h2 className="text-xl font-bold">
              عدد الأجهزة
            </h2>

            <p className="text-3xl mt-4 text-blue-600">
              120
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h2 className="text-xl font-bold">
              الأجهزة المعطلة
            </h2>

            <p className="text-3xl mt-4 text-red-600">
              8
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h2 className="text-xl font-bold">
              الصيانة القادمة
            </h2>

            <p className="text-3xl mt-4 text-green-600">
              15
            </p>
          </div>

        </div>

      </main>

    </div>
  );
}