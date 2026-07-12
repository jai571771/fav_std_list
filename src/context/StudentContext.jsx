import React, { createContext, useState, useEffect } from 'react';

// Create the Context
export const StudentContext = createContext();

// Mock Student Data
const initialStudents = [
  {
    id: 1,
    name: 'Ethan Hunt',
    rollNo: 'CS-2026-001',
    dept: 'Computer Science',
    email: 'ethan.hunt@academy.edu',
    grade: 'A+',
    avatarBg: 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
  },
  {
    id: 2,
    name: 'Selina Kyle',
    rollNo: 'IT-2026-042',
    dept: 'Information Technology',
    email: 'selina.kyle@academy.edu',
    grade: 'A',
    avatarBg: 'linear-gradient(135deg, #ec4899, #f43f5e)'
  },
  {
    id: 3,
    name: 'Bruce Wayne',
    rollNo: 'ME-2026-088',
    dept: 'Mechanical Engineering',
    email: 'bruce.wayne@academy.edu',
    grade: 'A++',
    avatarBg: 'linear-gradient(135deg, #1f2937, #4b5563)'
  },
  {
    id: 4,
    name: 'Clark Kent',
    rollNo: 'CS-2026-007',
    dept: 'Computer Science',
    email: 'clark.kent@academy.edu',
    grade: 'A+',
    avatarBg: 'linear-gradient(135deg, #0ea5e9, #2563eb)'
  },
  {
    id: 5,
    name: 'Diana Prince',
    rollNo: 'AR-2026-015',
    dept: 'Architecture & Design',
    email: 'diana.prince@academy.edu',
    grade: 'A++',
    avatarBg: 'linear-gradient(135deg, #f59e0b, #e11d48)'
  },
  {
    id: 6,
    name: 'Barry Allen',
    rollNo: 'EE-2026-023',
    dept: 'Electrical Engineering',
    email: 'barry.allen@academy.edu',
    grade: 'B+',
    avatarBg: 'linear-gradient(135deg, #ef4444, #f59e0b)'
  },
  {
    id: 7,
    name: 'Peter Parker',
    rollNo: 'PH-2026-012',
    dept: 'Physics & Research',
    email: 'peter.parker@academy.edu',
    grade: 'A',
    avatarBg: 'linear-gradient(135deg, #06b6d4, #3b82f6)'
  },
  {
    id: 8,
    name: 'Tony Stark',
    rollNo: 'ME-2026-001',
    dept: 'Mechanical Engineering',
    email: 'tony.stark@academy.edu',
    grade: 'A++',
    avatarBg: 'linear-gradient(135deg, #e11d48, #d97706)'
  },
  {
    id: 9,
    name: 'Natasha Romanoff',
    rollNo: 'IT-2026-009',
    dept: 'Information Technology',
    email: 'natasha.romanoff@academy.edu',
    grade: 'A',
    avatarBg: 'linear-gradient(135deg, #9333ea, #ec4899)'
  },
  {
    id: 10,
    name: 'Wanda Maximoff',
    rollNo: 'PH-2026-100',
    dept: 'Physics & Research',
    email: 'wanda.maximoff@academy.edu',
    grade: 'A+',
    avatarBg: 'linear-gradient(135deg, #7c3aed, #db2777)'
  }
];

export const StudentProvider = ({ children }) => {
  // Store all students in state with persistence
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('all_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  // Try to load favourites from localStorage to persist them (good practice, optional but premium)
  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('fav_students');
    return saved ? JSON.parse(saved) : [];
  });

  // Keep all students state updated in localStorage
  useEffect(() => {
    localStorage.setItem('all_students', JSON.stringify(students));
  }, [students]);

  // Keep state updated in localStorage
  useEffect(() => {
    localStorage.setItem('fav_students', JSON.stringify(favourites));
  }, [favourites]);

  // Function to add a student to favourites (preventing duplicates)
  const addToFavourites = (student) => {
    setFavourites((prev) => {
      // Prevent duplicate
      if (prev.some((s) => s.id === student.id)) {
        return prev;
      }
      return [...prev, student];
    });
  };

  // Function to remove a student from favourites
  const removeFromFavourites = (studentId) => {
    setFavourites((prev) => prev.filter((s) => s.id !== studentId));
  };

  // Function to add a new student to the directory
  const addNewStudent = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        favourites,
        addToFavourites,
        removeFromFavourites,
        addNewStudent
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
