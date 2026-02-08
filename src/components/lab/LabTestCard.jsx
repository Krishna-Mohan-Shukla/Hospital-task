import { motion } from "framer-motion";
import { Button } from "../common/Button";
import { Clock, TestTube, IndianRupee } from "lucide-react";

export default function LabTestCard({ test }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white rounded-2xl border shadow-sm hover:shadow-xl transition-all p-6 flex flex-col justify-between"
    >
      <div>
        <h3 className="text-xl font-semibold mb-2">{test.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">
          {test.description}
        </p>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <TestTube className="h-4 w-4 text-primary" />
            Sample: {test.sample}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            Report in {test.reportTime}
          </div>
          <div className="flex items-center gap-2 font-semibold">
            <IndianRupee className="h-4 w-4 text-primary" />
            {test.price}
          </div>
        </div>
      </div>

      <Button className="mt-6 w-full">Book Now</Button>
    </motion.div>
  );
}
