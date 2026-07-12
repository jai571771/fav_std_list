import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { StudentContext } from '../context/StudentContext';
import { Star, Trash2, ArrowLeft } from 'lucide-react';

const Favourites = () => {
  const { favourites, removeFromFavourites } = useContext(StudentContext);

  // Helper to extract name initials for avatar
  const getInitials = (name) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div>
      <header className="page-header">
        <div className="page-title">
          <h1>Favourite Students</h1>
          <p>Your curated list of selected students</p>
        </div>
      </header>

      {favourites.length > 0 ? (
        <div className="students-grid" id="favourites-grid-list">
          {favourites.map((student) => (
            <div
              key={student.id}
              className="student-card"
              id={`fav-student-card-${student.id}`}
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
                <button
                  className="btn btn-danger"
                  id={`remove-fav-btn-${student.id}`}
                  onClick={() => removeFromFavourites(student.id)}
                >
                  <Trash2 size={16} />
                  <span>Remove from Favourite</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state" id="favourites-empty-state">
          <div className="empty-state-icon">
            <Star size={32} />
          </div>
          <h2>No favourite students added yet</h2>
          <p>
            Go back to the student directory and click "Add to Favourite" on any
            student cards to build your list.
          </p>
          <Link to="/" className="btn btn-primary" id="empty-state-back-btn">
            <ArrowLeft size={16} />
            <span>Back to Student Directory</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Favourites;
