import { useState } from "react";
import { motion } from "framer-motion";
import LabTestCard from "../components/lab/LabTestCard";
import { Search } from "lucide-react";

const MOCK_TESTS = [
  {
    id: 1,
    name: "Complete Blood Count (CBC)",
    description: "Measures overall health and detects disorders.",
    sample: "Blood",
    reportTime: "24 Hours",
    price: 399,
  },
  {
    id: 2,
    name: "Thyroid Profile",
    description: "Checks thyroid gland functioning.",
    sample: "Blood",
    reportTime: "24 Hours",
    price: 599,
  },
  {
    id: 3,
    name: "Vitamin D Test",
    description: "Detects Vitamin D deficiency.",
    sample: "Blood",
    reportTime: "48 Hours",
    price: 899,
  },
];

export default function LabTests() {
  const [search, setSearch] = useState("");

  const filteredTests = MOCK_TESTS.filter((test) =>
    test.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <h1 className="text-4xl font-bold mb-2">Lab Tests</h1>
          <p className="text-muted-foreground">
            Book trusted lab tests from certified partners
          </p>
        </motion.div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-10 relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <input
            placeholder="Search lab tests..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 py-3 rounded-lg border focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTests.map((test) => (
            <LabTestCard key={test.id} test={test} />
          ))}
        </div>
      </div>
    </div>
  );
}
