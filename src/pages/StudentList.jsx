import React, { useContext, useState } from 'react';
import { StudentContext } from '../context/StudentContext';
import { Search, Star, Check, Plus, X, UserPlus } from 'lucide-react';

const avatarGradients = [
  'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  'linear-gradient(135deg, #ec4899, #f43f5e)',
  'linear-gradient(135deg, #1f2937, #4b5563)',
  'linear-gradient(135deg, #0ea5e9, #2563eb)',
  'linear-gradient(135deg, #f59e0b, #e11d48)',
  'linear-gradient(135deg, #ef4444, #f59e0b)',
  'linear-gradient(135deg, #06b6d4, #3b82f6)',
  'linear-gradient(135deg, #e11d48, #d97706)',
  'linear-gradient(135deg, #9333ea, #ec4899)',
  'linear-gradient(135deg, #7c3aed, #db2777)'
];

const StudentList = () => {
  const { students, favourites, addToFavourites, addNewStudent } = useContext(StudentContext);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Collapsible Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [dept, setDept] = useState('Computer Science');
  const [email, setEmail] = useState('');
  const [grade, setGrade] = useState('A+');
  const [errorMsg, setErrorMsg] = useState('');

  // Handle student search filtering
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper to extract name initials for avatar
  const getInitials = (name) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2 && parts[0] && parts[1]) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  // Check if student is already in favourites
  const isFavourite = (studentId) => {
    return favourites.some((s) => s.id === studentId);
  };

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Check for duplicate Roll Number
    const isDuplicate = students.some(
      (s) => s.rollNo.trim().toLowerCase() === rollNo.trim().toLowerCase()
    );

    if (isDuplicate) {
      setErrorMsg(`A student with Roll Number "${rollNo}" already exists.`);
      return;
    }

    // Generate random avatar gradient background
    const randomGradient = avatarGradients[Math.floor(Math.random() * avatarGradients.length)];

    // Construct new student object
    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      rollNo: rollNo.trim().toUpperCase(),
      dept,
      email: email.trim() || `${name.trim().toLowerCase().replace(/\s+/g, '.')}@academy.edu`,
      grade,
      avatarBg: randomGradient
    };

    addNewStudent(newStudent);

    // Reset Form Fields
    setName('');
    setRollNo('');
    setDept('Computer Science');
    setEmail('');
    setGrade('A+');
    setIsFormOpen(false);
  };

  return (
    <div>
      <header className="page-header">
        <div className="page-title">
          <h1>Student Directory</h1>
          <p>Discover students and add them to your favourites</p>
        </div>
        <div className="header-actions">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              id="student-search-input"
              placeholder="Search by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="search-icon" size={18} />
          </div>
          <button
            className={`btn ${isFormOpen ? 'btn-danger' : 'btn-primary'} btn-toggle-form`}
            id="toggle-add-student-form-btn"
            onClick={() => {
              setIsFormOpen(!isFormOpen);
              setErrorMsg('');
            }}
          >
            {isFormOpen ? <X size={18} /> : <Plus size={18} />}
            <span>{isFormOpen ? 'Cancel' : 'Add Student'}</span>
          </button>
        </div>
      </header>

      {/* Collapsible Form Section */}
      {isFormOpen && (
        <div className="form-panel-container">
          <form className="add-student-form" onSubmit={handleSubmit} id="add-student-form">
            <div className="form-header">
              <UserPlus size={20} className="form-header-icon" />
              <h3>Add New Student Profile</h3>
            </div>
            
            {errorMsg && (
              <div className="form-error-alert" id="form-error-msg">
                {errorMsg}
              </div>
            )}

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="student-name">Full Name *</label>
                <input
                  type="text"
                  id="student-name"
                  required
                  placeholder="e.g. Bruce Banner"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-roll">Roll Number *</label>
                <input
                  type="text"
                  id="student-roll"
                  required
                  placeholder="e.g. PH-2026-99"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-dept">Department</label>
                <select
                  id="student-dept"
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Physics & Research">Physics & Research</option>
                  <option value="Architecture & Design">Architecture & Design</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="student-email">Email Address</label>
                <input
                  type="email"
                  id="student-email"
                  placeholder="e.g. banner@academy.edu (auto-generated if empty)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-grade">Grade Academic</label>
                <select
                  id="student-grade"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                >
                  <option value="A++">A++</option>
                  <option value="A+">A+</option>
                  <option value="A">A</option>
                  <option value="B+">B+</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
              </div>
            </div>

            <div className="form-footer">
              <button type="submit" className="btn btn-primary" id="save-student-btn">
                Save Profile
              </button>
            </div>
          </form>
        </div>
      )}

      {filteredStudents.length > 0 ? (
        <div className="students-grid" id="students-grid-list">
          {filteredStudents.map((student) => {
            const isFav = isFavourite(student.id);
            return (
              <div
                key={student.id}
                className="student-card"
                id={`student-card-${student.id}`}
              >
                <div className="student-card-header">
                  <div
                    className="student-avatar"
                    style={{ background: student.avatarBg }}
                  >
                    {getInitials(student.name)}
                  </div>
                  <div className="student-meta">
                    <span className="student-name">{student.name}</span>
                    <span className="student-roll">{student.rollNo}</span>
                  </div>
                </div>

                <div className="student-details">
                  <div className="detail-row">
                    <span className="detail-label">Department</span>
                    <span className="dept-badge">{student.dept}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">{student.email}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Grade</span>
                    <span className="grade-badge">{student.grade}</span>
                  </div>
                </div>

                <div className="card-actions">
                  {isFav ? (
                    <button
                      className="btn btn-added"
                      id={`add-fav-btn-${student.id}`}
                      disabled
                    >
                      <Check size={16} />
                      <span>Added to Favourites</span>
                    </button>
                  ) : (
                    <button
                      className="btn btn-primary"
                      id={`add-fav-btn-${student.id}`}
                      onClick={() => addToFavourites(student)}
                    >
                      <Star size={16} />
                      <span>Add to Favourite</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="no-results" id="search-no-results">
          <p>No students found matching "{searchTerm}"</p>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Try checking your spelling or searching for another term.
          </span>
        </div>
      )}
    </div>
  );
};

export default StudentList;
