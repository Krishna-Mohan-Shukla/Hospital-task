// import { useState } from "react";
// import { useLocation } from "wouter";
// import { format } from "date-fns";
// import {
//   Loader2,
//   MoreVertical,
//   Upload,
//   CheckCircle,
//   XCircle,
// } from "lucide-react";

// import {
//   useBookings,
//   useUpdateBookingStatus,
//   useCreateReport,
// } from "@/hooks/use-bookings";
// import { useAuth } from "../components/hooks/use-auth";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "../components/common/Button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// export default function AdminDashboard() {
//   const { user } = useAuth();
//   const [, setLocation] = useLocation();

//   const { data: bookings, isLoading } = useBookings();
//   const updateStatus = useUpdateBookingStatus();
//   const createReport = useCreateReport();

//   if (user && user.role !== "admin") {
//     setLocation("/");
//     return null;
//   }

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <Loader2 className="h-10 w-10 animate-spin text-primary" />
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-6 py-10">
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

//       <Card>
//         <CardHeader>
//           <CardTitle>Lab Bookings</CardTitle>
//         </CardHeader>

//         <CardContent>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>ID</TableHead>
//                 <TableHead>Patient</TableHead>
//                 <TableHead>Test</TableHead>
//                 <TableHead>Date</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead className="text-right">Action</TableHead>
//               </TableRow>
//             </TableHeader>

//             <TableBody>
//               {bookings?.map((b) => (
//                 <TableRow key={b.id}>
//                   <TableCell>#{b.id}</TableCell>
//                   <TableCell>{b.patientName}</TableCell>
//                   <TableCell>{b.test.name}</TableCell>
//                   <TableCell>
//                     {format(new Date(b.bookingDate), "dd MMM yyyy")}
//                   </TableCell>
//                   <TableCell>
//                     <Badge>{b.status}</Badge>
//                   </TableCell>

//                   <TableCell className="text-right">
//                     <DropdownMenu>
//                       <DropdownMenuTrigger asChild>
//                         <Button variant="ghost">
//                           <MoreVertical />
//                         </Button>
//                       </DropdownMenuTrigger>

//                       <DropdownMenuContent align="end">
//                         <DropdownMenuLabel>Actions</DropdownMenuLabel>

//                         <DropdownMenuItem
//                           onClick={() =>
//                             updateStatus.mutate({
//                               id: b.id,
//                               status: "confirmed",
//                             })
//                           }
//                         >
//                           <CheckCircle className="mr-2 h-4 w-4 text-blue-500" />
//                           Confirm
//                         </DropdownMenuItem>

//                         <DropdownMenuItem
//                           onClick={() =>
//                             updateStatus.mutate({
//                               id: b.id,
//                               status: "completed",
//                             })
//                           }
//                         >
//                           <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
//                           Complete
//                         </DropdownMenuItem>

//                         {b.status === "completed" && (
//                           <UploadReportDialog
//                             bookingId={b.id}
//                             onUpload={(url) =>
//                               createReport.mutate({
//                                 bookingId: b.id,
//                                 fileUrl: url,
//                               })
//                             }
//                           />
//                         )}
//                       </DropdownMenuContent>
//                     </DropdownMenu>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

// /* ---------------- Upload Dialog ---------------- */

// function UploadReportDialog({ bookingId, onUpload }) {
//   const [url, setUrl] = useState("");
//   const [open, setOpen] = useState(false);

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
//           <Upload className="mr-2 h-4 w-4" /> Upload Report
//         </DropdownMenuItem>
//       </DialogTrigger>

//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Upload Report #{bookingId}</DialogTitle>
//         </DialogHeader>

//         <Label>Report URL</Label>
//         <Input value={url} onChange={(e) => setUrl(e.target.value)} />

//         <Button
//           className="mt-4 w-full"
//           onClick={() => {
//             onUpload(url);
//             setOpen(false);
//           }}
//         >
//           Save
//         </Button>
//       </DialogContent>
//     </Dialog>
//   );
// }
