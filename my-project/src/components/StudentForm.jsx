// 1. Import useState to manage input fields
import { useState } from "react";

// 2. Define StudentForm component, receiving onAddStudent from App
function StudentForm({ onAddStudent }) {
  // 3. Create state variables for form fields
  const [name, setName] = useState(""); // For student name
  const [role, setRole] = useState(""); // For student role
  const [isOnline, setIsOnline] = useState(false); // For online status

  // 4. Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    onAddStudent({ name, role, isOnline }); // Pass new student to parent
    setName(""); // Reset name field
    setRole(""); // Reset role field
    setIsOnline(false); // Reset checkbox
  };

  return (
    // 5. Form container with styling
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white rounded-xl shadow-md mb-6"
    >
      {/* 6. Name input */}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)} // Update state
        placeholder="Enter name"
        className="w-full px-3 py-2 mb-3 border rounded-lg"
        required
      />

      {/* 7. Role input */}
      <input
        type="text"
        value={role}
        onChange={(e) => setRole(e.target.value)} // Update state
        placeholder="Enter role"
        className="w-full px-3 py-2 mb-3 border rounded-lg"
        required
      />

      {/* 8. Checkbox for online status */}
      <label className="flex items-center space-x-2 mb-3">
        <input
          type="checkbox"
          checked={isOnline}
          onChange={(e) => setIsOnline(e.target.checked)}
          className="h-4 w-4"
        />
        <span>Online</span>
      </label>

      {/* 9. Submit button */}
      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        Add Student
      </button>
    </form>
  );
}

// 10. Export StudentForm so App.jsx can use it
export default StudentForm;
