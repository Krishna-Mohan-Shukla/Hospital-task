// import { useMyBookings } from "@/hooks/use-bookings";

// export default function MyBookings() {
//   const { data, isLoading } = useMyBookings();

//   if (isLoading) return <p>Loading...</p>;

//   return (
//     <div className="max-w-5xl mx-auto px-6 py-10">
//       <h1 className="text-2xl font-bold mb-4">My Bookings</h1>

//       {data.map((b) => (
//         <div key={b.id} className="border p-4 rounded-lg mb-4">
//           <p><b>{b.test.name}</b></p>
//           <p>Status: {b.status}</p>
//         </div>
//       ))}
//     </div>
//   );
// }
