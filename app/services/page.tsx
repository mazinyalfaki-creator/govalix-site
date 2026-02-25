export default function Services() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-10 text-center">خدماتنا</h1>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="font-bold text-xl mb-4">الاستشارات الإدارية</h2>
          <p>تخطيط استراتيجي، هيكلة تنظيمية، وتحسين الأداء.</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="font-bold text-xl mb-4">إدارة الموارد البشرية</h2>
          <p>تصميم سياسات HR، إدارة المواهب، برامج تطوير.</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="font-bold text-xl mb-4">إدارة التغيير</h2>
          <p>قيادة التحول المؤسسي وتنفيذ خطط التطوير.</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="font-bold text-xl mb-4">التحول الرقمي</h2>
          <p>تحليل الأنظمة وتطبيق حلول تقنية فعالة.</p>
        </div>

      </div>
    </div>
  );
}