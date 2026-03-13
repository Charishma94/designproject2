import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import MyReports from "./pages/MyReports";
import SearchItems from "./pages/SearchItems";
import ItemDetails from "./pages/ItemDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/report-lost" element={<ReportLost />} />
      <Route path="/report-found" element={<ReportFound />} />
      <Route path="/my-reports" element={<MyReports />} />
      <Route path="/search-items" element={<SearchItems />} />
      <Route path="/item/:id" element={<ItemDetails />} />
    </Routes>
  );
}

export default App;
