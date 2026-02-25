import Link from "next/link";

export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold mb-6">
          شريكك الاستراتيجي للنمو والتطوير
        </h1>

        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          نقدم حلول استشارية متقدمة في تطوير الأعمال، الهيكلة المؤسسية،
          وإدارة الموارد البشرية لدعم نمو مستدام.
        </p>

        <Link
          href="/contact"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          ابدأ معنا الآن
        </Link>
      </section>

      {/* Services Preview */}
      <section className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-lg mb-3">الاستشارات الاستراتيجية</h3>
          <p>تحليل وتخطيط استراتيجي شامل لدعم النمو المؤسسي.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-lg mb-3">تطوير الموارد البشرية</h3>
          <p>بناء أنظمة HR احترافية وإدارة المواهب.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-lg mb-3">التحول الرقمي</h3>
          <p>تطبيق حلول تقنية لرفع الكفاءة التشغيلية.</p>
        </div>
      </section>

    </div>
  );
}