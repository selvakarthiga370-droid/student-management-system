
function Dashboard({ students }) {

  const totalStudents = students.length;
  const registeredStudents = students.length;
  const totalCourses = 8;

  const recentStudents = [...students].slice(-3).reverse();

  return (
    <div className="dashboard-content">

      <h2>Dashboard Overview</h2>

      <div className="cards">

        <div className="card">
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>

        <div className="card">
          <h3>Registered Students</h3>
          <p>{registeredStudents}</p>
        </div>

        <div className="card">
          <h3>Total Courses</h3>
          <p>{totalCourses}</p>
        </div>

      </div>

      <h3 className="welcome">
        Welcome to Student Management System!
      </h3>

      <div className="recent-section">

        <h3>Recently Added Students</h3>

        {recentStudents.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
              </tr>
            </thead>

            <tbody>
              {recentStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No students registered yet.</p>
        )}

      </div>

    </div>
  );
}

export default Dashboard;
