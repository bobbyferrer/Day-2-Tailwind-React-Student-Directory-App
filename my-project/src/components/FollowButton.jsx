// // 1. Import React's useState hook for handling button state
// import { useState } from "react";

// // 2. Define the FollowButton component
// function FollowButton() {
//   // 3. Create a state variable isFollowing with default value false
//   // 4. setIsFollowing will update the state when the button is clicked
//   const [isFollowing, setIsFollowing] = useState(false);

//   // 5. Return JSX to render the button
//   return (
//     <button
//       // 6. Add onClick event: toggle isFollowing between true/false
//       onClick={() => setIsFollowing(!isFollowing)}
//       // 7. Tailwind classes for styling
//       // 8. Use conditional styling: different colors if following or not
//       className={`mt-2 px-4 py-2 rounded-lg text-sm font-medium transition
//         ${
//           isFollowing
//             ? "bg-gray-300 text-gray-700"
//             : "bg-blue-500 text-white hover:bg-blue-600"
//         }
//       `}
//     >
//       {/* 9. Show text based on state */}
//       {isFollowing ? "Following" : "Follow"}
//     </button>
//   );
// }

// // 10. Export component so it can be used in other files
// export default FollowButton;
