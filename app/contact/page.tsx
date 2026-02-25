export default function Contact() {
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">تواصل معنا</h1>

      <form className="bg-white p-8 rounded-xl shadow space-y-4">

        <input
          type="text"
          placeholder="الاسم"
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          placeholder="البريد الإلكتروني"
          className="w-full border p-3 rounded"
        />

        <textarea
          placeholder="رسالتك"
          className="w-full border p-3 rounded h-32"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
        >
          إرسال
        </button>

      </form>
    </div>
  );
}