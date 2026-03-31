import { motion } from "framer-motion";
import { Leaf, Loader2 } from "lucide-react";

const AnalyzingState = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6 text-center">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4 rounded-full border-2 border-dashed border-primary/20"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative bg-primary/10 p-5 rounded-full"
        >
          <Leaf className="h-10 w-10 text-primary" />
        </motion.div>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-semibold">Analyzing your environment...</h2>
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          Our AI is picking the best plants for you
        </p>
      </div>
    </div>
  );
};

export default AnalyzingState;