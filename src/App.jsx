import StudentCard from './StudentCard';

const App = () => {
  // اسم المادة (التمرين 4)
  const course = "تطوير تطبيقات Half Stack"; 

  return (
    <div>
      {/* عرض اسم المادة باستخدام التنسيق المطلوب */}
      <h1>{course}</h1>
      <hr />
      
      {/* إنشاء 3 بطاقات طلاب مختلفة كما هو مطلوب في الوظيفة */}
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        <StudentCard name="أحمد" major="CS" gpa={3.8} />
        <StudentCard name="سارة" major="AI" gpa={3.9} />
        <StudentCard name="عمر" major="CE" gpa={3.2} />
      </div>
    </div>
  );
};

export default App;