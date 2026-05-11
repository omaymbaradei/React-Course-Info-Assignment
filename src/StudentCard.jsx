const StudentCard = ({ name, major, gpa }) => {
  return (
    <div className="card" style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
      <h2>الاسم: {name}</h2>
      <p>التخصص: {major}</p>
      <p>المعدل: {gpa}</p>
      <span style={{ color: gpa >= 3.5 ? 'green' : 'orange' }}>
        الحالة: {gpa >= 3.5 ? "متفوق" : "جيد"}
      </span>
    </div>
  );
};

export default StudentCard;