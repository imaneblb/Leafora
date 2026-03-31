import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf, Thermometer, Droplets, CloudRain, MapPin, FlaskConical, Gauge, Mountain, ChevronDown, ChevronUp, History, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import heroImage from "@/assets/hero-farm.jpg";

const SOIL_TYPES = ["Sandy", "Clay", "Loamy", "Silty"];
const PREVIOUS_CROPS = ["Wheat", "Maize", "Rice", "Cotton", "Legumes", "None"];

const Home = () => {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [rainfall, setRainfall] = useState("");
  const [soilType, setSoilType] = useState("");
  const [prevCrop, setPrevCrop] = useState(""); // المحصول السابق
  
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [nRatio, setNRatio] = useState("");
  const [pRatio, setPRatio] = useState("");
  const [kRatio, setKRatio] = useState("");
  const [ph, setPh] = useState("");
  const [ec, setEc] = useState(""); // الموصلية الكهربائية
  const [altitude, setAltitude] = useState("");

  const isValid = city && temperature && humidity && rainfall && soilType;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    
    const params = new URLSearchParams({ 
      city, temperature, humidity, rainfall, soilType, prevCrop,
      n: nRatio, p: pRatio, k: kRatio, ph, ec, altitude 
    });
    navigate(`/results?${params.toString()}`);
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Farmland" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative container py-24 md:py-36 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm">
            <Leaf className="h-4 w-4" /> AI-Powered Agriculture
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground max-w-3xl mx-auto">
            Find the Best Plants for Your Environment
          </h1>
        </motion.div>
      </section>

      {/* Form Section */}
      <motion.section initial={{ opacity: 0, scale: 0.95, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.2 }} className="container -mt-16 relative z-10 max-w-2xl pb-20">
        <form onSubmit={handleSubmit} className="rounded-xl border bg-card p-6 md:p-8 shadow-lg space-y-5">
          <h2 className="font-heading text-xl font-semibold text-center">Environment & Soil Data</h2>

          <div className="space-y-4">
            {/* City & Previous Crop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Enter City" value={city} onChange={(e) => setCity(e.target.value)} className="pl-10" />
              </div>
              <Select value={prevCrop} onValueChange={setPrevCrop}>
                <SelectTrigger className="w-full">
                   <div className="flex items-center gap-2"><History className="h-4 w-4 text-muted-foreground" /> <SelectValue placeholder="Previous Crop" /></div>
                </SelectTrigger>
                <SelectContent>
                  {PREVIOUS_CROPS.map((c) => <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Environmental Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: <Thermometer />, label: "Temp", unit: "°C", val: temperature, set: setTemperature },
                { icon: <Droplets />, label: "Humidity", unit: "%", val: humidity, set: setHumidity },
                { icon: <CloudRain />, label: "Rainfall", unit: "mm", val: rainfall, set: setRainfall },
              ].map((field, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground">{field.icon}</span>
                  <Input type="number" placeholder={field.label} value={field.val} onChange={(e) => field.set(e.target.value)} className="pl-10 pr-10" />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium text-muted-foreground">{field.unit}</span>
                </div>
              ))}
            </div>

            <Select value={soilType} onValueChange={setSoilType}>
              <SelectTrigger className="w-full"><SelectValue placeholder="Select Soil Type" /></SelectTrigger>
              <SelectContent>{SOIL_TYPES.map((s) => <SelectItem key={s} value={s.toLowerCase()}>{s}</SelectItem>)}</SelectContent>
            </Select>

            {/* Advanced Section */}
            <div className="pt-2">
              <button type="button" onClick={() => setShowAdvanced(!showAdvanced)} className="flex items-center justify-between w-full px-4 py-2 text-sm font-medium text-primary bg-primary/5 rounded-lg">
                <div className="flex items-center gap-2"><FlaskConical className="h-4 w-4" /> Advanced Mode (NPK, pH, EC)</div>
                {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              <AnimatePresence>
                {showAdvanced && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4">
                      {/* NPK Inputs */}
                      {['N', 'P', 'K'].map((v) => (
                        <div key={v} className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-primary">{v}</span>
                          <Input type="number" placeholder={v} className="pl-8 text-sm" onChange={(e) => v==='N'?setNRatio(e.target.value):v==='P'?setPRatio(e.target.value):setKRatio(e.target.value)} />
                        </div>
                      ))}
                      {/* Detailed Stats */}
                      <div className="relative">
                        <Gauge className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                        <Input type="number" step="0.1" placeholder="pH" value={ph} onChange={(e) => setPh(e.target.value)} className="pl-8 text-sm" />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-muted-foreground">pH</span>
                      </div>
                      <div className="relative">
                        <Zap className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                        <Input type="number" step="0.01" placeholder="EC" value={ec} onChange={(e) => setEc(e.target.value)} className="pl-8 text-sm" />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-muted-foreground">dS/m</span>
                      </div>
                      <div className="relative">
                        <Mountain className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                        <Input type="number" placeholder="Alt" value={altitude} onChange={(e) => setAltitude(e.target.value)} className="pl-8 text-sm" />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-muted-foreground">m</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={!isValid}>
            <Leaf className="mr-2 h-4 w-4" /> Analyze & Get Results
          </Button>
        </form>
      </motion.section>
    </div>
  );
};

export default Home;