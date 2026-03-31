import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, RefreshCcw, AlertCircle, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion"; // لإضافة الأنميشن
import { Button } from "@/components/ui/button";
import PlantCard from "@/components/PlantCard";
import AnalyzingState from "../components/AnalyzingState";
import { predictPlants, type PlantResult } from "@/lib/api";

const Results = () => {
  const [params] = useSearchParams();
  const [plants, setPlants] = useState<PlantResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const city = params.get("city") || "Your Location";
  const temperature = Number(params.get("temperature") || 0);
  const humidity = Number(params.get("humidity") || 0);
  const rainfall = Number(params.get("rainfall") || 0);
  const soilType = params.get("soilType") || "";

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      predictPlants({ city, temperature, humidity, rainfall, soilType })
        .then((data) => {
          if (isMounted) setPlants(data);
        })
        .catch(() => {
          if (isMounted) setError("We encountered a problem while analyzing the data. Please try again.");
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    }, 2000);

    return () => { isMounted = false; clearTimeout(timer); };
  }, [city, temperature, humidity, rainfall, soilType]);

  return (
    <div className="container py-10 space-y-10 min-h-screen">
      {/* Header مع أنميشن دخول */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-center gap-6 justify-between border-b pb-8"
      >
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-white transition-colors" asChild>
            <Link to="/"><ArrowLeft className="h-4 w-4" /></Link>
          </Button>
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">
              Recommendations for <span className="text-primary">{city}</span>
            </h1>
            <div className="flex flex-wrap gap-2 mt-2">
              {[
                { label: `${temperature}°C`, icon: <Leaf className="h-3 w-3" /> },
                { label: `${humidity}% Humidity` },
                { label: `${rainfall}mm Rain` },
                { label: `${soilType} Soil` }
              ].map((tag, i) => (
                <span key={i} className="inline-flex items-center gap-1 bg-secondary px-3 py-1 rounded-full text-xs font-medium text-secondary-foreground">
                  {tag.icon} {tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <AnalyzingState /> {/* شاشة التحميل الاحترافية التي صممناها */}
          </motion.div>
        ) : error ? (
          <motion.div 
            key="error"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border-2 border-destructive/20 bg-destructive/5 p-12 text-center space-y-4 max-w-lg mx-auto"
          >
            <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
            <h2 className="text-xl font-bold text-destructive">Something went wrong</h2>
            <p className="text-muted-foreground">{error}</p>
            <Button variant="default" className="mt-4" asChild>
              <Link to="/"><RefreshCcw className="mr-2 h-4 w-4" /> Try Again</Link>
            </Button>
          </motion.div>
        ) : plants.length === 0 ? (
          <motion.div 
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-dashed p-16 text-center space-y-4"
          >
            <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto text-3xl">🏜️</div>
            <h2 className="text-xl font-semibold">No plants found</h2>
            <p className="text-muted-foreground max-w-xs mx-auto">Try adjusting the environment parameters to get more recommendations.</p>
            <Button variant="outline" asChild>
              <Link to="/">Adjust Parameters</Link>
            </Button>
          </motion.div>
        ) : (
          <motion.div 
            key="results"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {plants.map((plant, i) => (
              <motion.div 
                key={plant.name}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 }
                }}
              >
                <PlantCard plant={plant} index={i} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Results;