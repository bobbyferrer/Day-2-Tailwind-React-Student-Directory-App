// 1. Import React's useState hook for state management
import { useState } from "react";

// 2. Import components (we’ll build these later)
import ProfileCard from "./components/ProfileCard";
import StudentForm from "./components/StudentForm";

// 3. Define the main App component
function App() {
  // 4. Initialize state for students (with some sample data)
  const [students, setStudents] = useState([
    { name: "Alice Johnson", role: "Frontend Developer", isOnline: true },
    { name: "Mark Reyes", role: "Backend Developer", isOnline: false },
  ]);

  // 5. Function to add a new student from the form
  const addStudent = (student) => {
    setStudents([...students, student]); // Spread old students + add new one
  };

  // 6. Return JSX layout for the app
  return (
    // 7. Add padding + background + full screen height
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* 8. Center content with max width */}
      <div className="max-w-4xl mx-auto">
        {/* 9. Page heading */}
        <h1 className="text-2xl font-bold mb-4">Student Profiles</h1>

        {/* 10. Render StudentForm and pass addStudent function as a prop */}
        <StudentForm onAddStudent={addStudent} />

        {/* 11. Render list of ProfileCard components using .map() */}
        <div className="grid gap-4 sm:grid-cols-2">
          {students.map((student, index) => (
            <ProfileCard
              key={index}
              name={student.name}
              role={student.role}
              isOnline={student.isOnline}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// 12. Export App so it can be used in main.jsx
export default App;
