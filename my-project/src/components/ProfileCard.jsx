// 1. Define reusable Tailwind classes in a variable (keeps code clean)
const cardStyles =
  "p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition";

// 2. Define ProfileCard component with props (name, role, isOnline)
function ProfileCard({ name, role, isOnline }) {
  return (
    // 3. Apply reusable card styles
    <div className={cardStyles}>
      {/* 4. Show student’s name */}
      <h2 className="text-lg font-bold">{name}</h2>

      {/* 5. Show student’s role */}
      <p className="text-gray-500">{role}</p>

      {/* 6. Conditional styling: green if online, red if offline */}
      <p className={isOnline ? "text-green-500" : "text-red-500"}>
        {isOnline ? "Online" : "Offline"}
      </p>
    </div>
  );
}

// 7. Export ProfileCard so App.jsx can use it
export default ProfileCard;
