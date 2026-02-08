import { Switch, Route } from "wouter";

import { Navbar } from "./components/layout/Navbar";
import Home from "./pages/Home"
import LabTests from "./pages/LabTests";
import AuthPage from "./pages/Auth";
// import MyBookings from "./pages/MyBookings";



export default function App() {
  return (
    <div className="font-sans min-h-screen">
      <Navbar />

      <Switch>
        <Route path="/" component={Home} />
        <Route path="/auth" component={AuthPage} />
        <Route path="/tests" component={LabTests} />
        {/* <Route path="/admin" component={AdminDashboard}/> */}
         {/* <Route path="/my-bookings" component={MyBookings} /> */}
      </Switch>
    </div>
  );
}
