import { useState } from 'react';
function StudentDetails({ student, deleteStudentData }) {
  return (
    <div className="student-card__item">
      <img
        src={student.avatar}
        alt={`${student.name}'s avatar`}
        className="student-card__avatar"
      />
      <div className="student-card__info">
        <h2 className="student-card__name">{student.name}</h2>
        <p className="student-card__email">{student.email}</p>
        <p className="student-card__phone">{student.phone}</p>
        <button
          className="btn btn-danger"
          onClick={() => deleteStudentData(student.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
function StudentCard() {
  const students = [
    {
      id: 1,
      name: 'John Doe',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      email: 'john.doe@example.com',
      phone: '123-456-7890',
    },
    {
      id: 2,
      name: 'Jane Smith',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
      email: 'jane.smith@example.com',
      phone: '098-765-4321',
    },
    {
      id: 3,
      name: 'Alice Johnson',
      avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
      email: 'alice.johnson@example.com',
      phone: '555-123-4567',
    },
    {
      id: 4,
      name: 'Bob Williams',
      avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
      email: 'bob.williams@example.com',
      phone: '555-987-6543',
    },
  ];
  const [studentsData, updateObject] = useState(students);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
  });
  function deleteStudentData(studentId) {
    updateObject((prevStudents) =>
      prevStudents.filter((student) => student.id !== studentId),
    );
  }
  function handleAddStudent(e) {
    e.preventDefault(); // Prevents page refresh on form submit

    const newStudent = {
      id: Date.now(), // Generates a unique ID
      ...formData,
    };

    // Creates a brand-new array with the new student added at the end
    updateObject((prevStudents) => [...prevStudents, newStudent]);

    // Reset inputs and hide form
    setFormData({
      name: '',
      email: '',
      phone: '',
      avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
    });
    setShowForm(false);
  }
  return (
    <div>
      {/* Fixed typo: d-felx -> d-flex */}
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Add Student'}
        </button>
      </div>

      {/* Conditionally render the form when showForm is true */}
      {showForm && (
        <form onSubmit={handleAddStudent} className="card p-3 mb-4">
          <h4>Add New Student</h4>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Name"
            value={formData.name}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, name: e.target.value }))
            }
            required
          />
          <input
            type="email"
            className="form-control mb-2"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
            required
          />
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Phone"
            value={formData.phone}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, phone: e.target.value }))
            }
            required
          />
          <button type="submit" className="btn btn-success">
            Save Student
          </button>
        </form>
      )}

      <div className="student-card d-flex flex-wrap justify-content-center gap-4">
        {studentsData.length > 0 ? (
          studentsData.map((student) => (
            <StudentDetails
              key={student.id}
              student={student}
              deleteStudentData={deleteStudentData}
            />
          ))
        ) : (
          <h3>No student records found!</h3>
        )}
      </div>
    </div>
  );
}

export default StudentCard;
