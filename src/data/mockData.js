// Initial Pre-populated Data for Academia Pulse School Web Application

export const INITIAL_DATA = {
  schoolInfo: {
    name: "St. Jude International Academy",
    tagline: "Empowering Next-Generation Leaders Through Excellence",
    code: "STJUDE-2026",
    term: "Fall 2026",
    address: "742 Evergreen Terrace, Springfield, CA 90210",
    phone: "+1 (555) 019-2834",
    email: "contact@stjudeacademy.edu"
  },
  
  roles: [
    { id: 'admin', label: 'School Admin', badgeClass: 'badge-admin', name: 'Dr. Eleanor Vance', title: 'Principal & Superintendent' },
    { id: 'teacher', label: 'Teacher', badgeClass: 'badge-teacher', name: 'Prof. Alan Grant', title: 'Senior Physics & Science Lead' },
    { id: 'student', label: 'Student', badgeClass: 'badge-student', name: 'Sophia Martinez', title: 'Grade 11 - Science Track', grade: '11th Grade' },
    { id: 'parent', label: 'Parent', badgeClass: 'badge-parent', name: 'Carlos Martinez', title: 'Parent of Sophia Martinez' }
  ],

  students: [
    { id: 'STU-101', name: 'Sophia Martinez', grade: '11th Grade', section: '11-A', parentName: 'Carlos Martinez', email: 'sophia.m@stjude.edu', status: 'Active', gpa: '3.92', attendance: '96%' },
    { id: 'STU-102', name: 'Ethan Walker', grade: '11th Grade', section: '11-A', parentName: 'Sarah Walker', email: 'ethan.w@stjude.edu', status: 'Active', gpa: '3.75', attendance: '92%' },
    { id: 'STU-103', name: 'Liam Johnson', grade: '11th Grade', section: '11-B', parentName: 'Robert Johnson', email: 'liam.j@stjude.edu', status: 'Active', gpa: '3.40', attendance: '88%' },
    { id: 'STU-104', name: 'Olivia Brown', grade: '10th Grade', section: '10-A', parentName: 'Emily Brown', email: 'olivia.b@stjude.edu', status: 'Active', gpa: '4.00', attendance: '99%' },
    { id: 'STU-105', name: 'Noah Davis', grade: '10th Grade', section: '10-B', parentName: 'Michael Davis', email: 'noah.d@stjude.edu', status: 'Active', gpa: '3.62', attendance: '94%' },
    { id: 'STU-106', name: 'Ava Wilson', grade: '12th Grade', section: '12-A', parentName: 'Jennifer Wilson', email: 'ava.w@stjude.edu', status: 'Active', gpa: '3.88', attendance: '97%' }
  ],

  teachers: [
    { id: 'TCH-201', name: 'Prof. Alan Grant', subject: 'Physics & Astronomy', classTeacherOf: '11-A', phone: '+1 (555) 234-5678', email: 'a.grant@stjude.edu' },
    { id: 'TCH-202', name: 'Dr. Sarah Connor', subject: 'Advanced Computer Science', classTeacherOf: '12-A', phone: '+1 (555) 345-6789', email: 's.connor@stjude.edu' },
    { id: 'TCH-203', name: 'Mr. Marcus Brody', subject: 'World History & Literature', classTeacherOf: '10-A', phone: '+1 (555) 456-7890', email: 'm.brody@stjude.edu' },
    { id: 'TCH-204', name: 'Mrs. Clara Oswald', subject: 'Calculus & Pure Math', classTeacherOf: '11-B', phone: '+1 (555) 567-8901', email: 'c.oswald@stjude.edu' }
  ],

  courses: [
    { code: 'PHY-301', title: 'AP Physics C: Mechanics', teacher: 'Prof. Alan Grant', room: 'Lab 204', periodsPerWeek: 5 },
    { code: 'CS-402', title: 'Data Structures & AI Concepts', teacher: 'Dr. Sarah Connor', room: 'Comp Lab 3', periodsPerWeek: 4 },
    { code: 'MATH-302', title: 'Advanced Calculus BC', teacher: 'Mrs. Clara Oswald', room: 'Room 108', periodsPerWeek: 5 },
    { code: 'ENG-301', title: 'AP World Literature', teacher: 'Mr. Marcus Brody', room: 'Room 102', periodsPerWeek: 4 },
    { code: 'CHEM-301', title: 'Organic Chemistry Lab', teacher: 'Dr. Henry Wu', room: 'Lab 101', periodsPerWeek: 3 }
  ],

  timetable: [
    { day: 'Monday', time: '08:30 AM - 09:30 AM', subject: 'AP Physics C', room: 'Lab 204', teacher: 'Prof. Grant' },
    { day: 'Monday', time: '09:40 AM - 10:40 AM', subject: 'Advanced Calculus', room: 'Room 108', teacher: 'Mrs. Oswald' },
    { day: 'Monday', time: '11:00 AM - 12:00 PM', subject: 'Data Structures & AI', room: 'Comp Lab 3', teacher: 'Dr. Connor' },
    { day: 'Monday', time: '01:00 PM - 02:00 PM', subject: 'AP World Literature', room: 'Room 102', teacher: 'Mr. Brody' },
    
    { day: 'Tuesday', time: '08:30 AM - 09:30 AM', subject: 'Data Structures & AI', room: 'Comp Lab 3', teacher: 'Dr. Connor' },
    { day: 'Tuesday', time: '09:40 AM - 10:40 AM', subject: 'Organic Chemistry', room: 'Lab 101', teacher: 'Dr. Wu' },
    { day: 'Tuesday', time: '11:00 AM - 12:00 PM', subject: 'AP Physics C', room: 'Lab 204', teacher: 'Prof. Grant' },
    
    { day: 'Wednesday', time: '08:30 AM - 09:30 AM', subject: 'Advanced Calculus', room: 'Room 108', teacher: 'Mrs. Oswald' },
    { day: 'Wednesday', time: '09:40 AM - 10:40 AM', subject: 'AP World Literature', room: 'Room 102', teacher: 'Mr. Brody' },
    { day: 'Wednesday', time: '11:00 AM - 12:00 PM', subject: 'Organic Chemistry Lab', room: 'Lab 101', teacher: 'Dr. Wu' },

    { day: 'Thursday', time: '08:30 AM - 09:30 AM', subject: 'AP Physics C', room: 'Lab 204', teacher: 'Prof. Grant' },
    { day: 'Thursday', time: '09:40 AM - 10:40 AM', subject: 'Data Structures & AI', room: 'Comp Lab 3', teacher: 'Dr. Connor' },

    { day: 'Friday', time: '08:30 AM - 10:00 AM', subject: 'AP Physics Lab Practical', room: 'Lab 204', teacher: 'Prof. Grant' },
    { day: 'Friday', time: '10:30 AM - 12:00 PM', subject: 'Weekly STEM Seminar', room: 'Auditorium', teacher: 'Guest Speaker' }
  ],

  assignments: [
    { id: 'ASN-1', course: 'AP Physics C', title: 'Lab Report: Rotational Dynamics & Torque', dueDate: '2026-08-05', totalMarks: 100, submitted: true, grade: '95/100', status: 'Graded' },
    { id: 'ASN-2', course: 'Data Structures & AI', title: 'Implementation of Binary Search Trees', dueDate: '2026-08-08', totalMarks: 50, submitted: true, grade: 'Pending', status: 'Submitted' },
    { id: 'ASN-3', course: 'Advanced Calculus', title: 'Problem Set 4: Integration Techniques', dueDate: '2026-08-12', totalMarks: 100, submitted: false, grade: '-', status: 'Pending' },
    { id: 'ASN-4', course: 'AP World Literature', title: 'Comparative Essay: Hamlet vs Oedipus', dueDate: '2026-08-15', totalMarks: 100, submitted: false, grade: '-', status: 'Pending' }
  ],

  studentGrades: [
    { subject: 'AP Physics C', term1: 94, term2: 96, finalExam: 95, gradeLetter: 'A+' },
    { subject: 'Advanced Calculus', term1: 90, term2: 92, finalExam: 91, gradeLetter: 'A' },
    { subject: 'Data Structures & AI', term1: 98, term2: 99, finalExam: 100, gradeLetter: 'A+' },
    { subject: 'AP World Literature', term1: 88, term2: 91, finalExam: 90, gradeLetter: 'A-' },
    { subject: 'Organic Chemistry', term1: 92, term2: 90, finalExam: 93, gradeLetter: 'A' }
  ],

  attendanceRecords: [
    { studentId: 'STU-101', name: 'Sophia Martinez', status: 'Present', date: '2026-07-31' },
    { studentId: 'STU-102', name: 'Ethan Walker', status: 'Present', date: '2026-07-31' },
    { studentId: 'STU-103', name: 'Liam Johnson', status: 'Absent', date: '2026-07-31' },
    { studentId: 'STU-104', name: 'Olivia Brown', status: 'Present', date: '2026-07-31' },
    { studentId: 'STU-105', name: 'Noah Davis', status: 'Late', date: '2026-07-31' },
    { studentId: 'STU-106', name: 'Ava Wilson', status: 'Present', date: '2026-07-31' }
  ],

  announcements: [
    { id: 'ANN-1', title: 'Annual International Science & Tech Expo 2026', category: 'Event', author: 'Dr. Eleanor Vance (Principal)', date: '2026-07-28', priority: 'Urgent', content: 'Registrations are now open for the annual Science & Technology Expo. All Grade 10-12 students are encouraged to submit project proposals by August 10.' },
    { id: 'ANN-2', title: 'Fall Mid-Term Examination Schedule Released', category: 'Academic', author: 'Academic Office', date: '2026-07-25', priority: 'High', content: 'The official schedule for Mid-Term examinations starting September 15 has been published under the Examination portal.' },
    { id: 'ANN-3', title: 'Parent-Teacher Conference Day', category: 'General', author: 'Administration', date: '2026-07-20', priority: 'Medium', content: 'Parent-Teacher meetings will take place on Saturday, August 16th. Slots can be booked directly through the Parent Portal.' }
  ],

  invoices: [
    { id: 'INV-2026-01', studentName: 'Sophia Martinez', title: 'Fall Term 2026 Tuition Fee', amount: '$2,450.00', dueDate: '2026-08-15', status: 'Paid', paymentDate: '2026-07-15', transactionId: 'TXN-9821039' },
    { id: 'INV-2026-02', studentName: 'Sophia Martinez', title: 'STEM Lab & Technology Fee', amount: '$350.00', dueDate: '2026-08-30', status: 'Due', paymentDate: '-', transactionId: '-' },
    { id: 'INV-2026-03', studentName: 'Sophia Martinez', title: 'Annual Athletic & Field Trip Pass', amount: '$150.00', dueDate: '2026-09-10', status: 'Due', paymentDate: '-', transactionId: '-' }
  ]
};
