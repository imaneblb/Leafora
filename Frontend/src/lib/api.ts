/**
 * API Service for Plant Predictions
 * This service manages the data communication between the Frontend and the Backend.
 * Updated with professional English descriptions and local image paths.
 */

// 1. Data Structures (Interfaces)
export interface PredictRequest {
  city: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  soilType: string;
  prevCrop?: string;
  n?: string;
  p?: string;
  k?: string;
  ph?: string;
  ec?: string;
  altitude?: string;
}

export interface PlantResult {
  name: string;
  suitability: number;    // Match percentage (0-100)
  sustainability: number;  // Eco-friendly score (0-100)
  image: string;
  description?: string;
}

// 2. Comprehensive Mock Data (Local Images + Professional English Descriptions)
const MOCK_PLANTS: PlantResult[] = [
  { 
    name: "Rice", 
    suitability: 92, 
    sustainability: 85, 
    image: "/crops/rice.jpg", 
    description: "Highly suitable for regions with high rainfall (>200mm) and clay-heavy soils. Ideal for the Kharif season." 
  },
  { 
    name: "Wheat", 
    suitability: 88, 
    sustainability: 90, 
    image: "/crops/wheat.jpg", 
    description: "A staple Rabi crop that performs best in well-drained loamy soil and cool to moderate temperatures." 
  },
  { 
    name: "Cotton", 
    suitability: 75, 
    sustainability: 60, 
    image: "/crops/cotton.jpg", 
    description: "Thrives in deep, well-aerated sandy soils. Requires significant sunlight and high temperatures during growth." 
  },
  { 
    name: "Maize", 
    suitability: 82, 
    sustainability: 75, 
    image: "/crops/maize.jpg", 
    description: "Versatile cereal crop requiring nitrogen-rich soil and consistent hydration. Resilient across various climates." 
  },

];

// Fetch the Base URL from your .env file
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// 3. Main Prediction Function
export async function predictPlants(input: PredictRequest): Promise<PlantResult[]> {
  
  // --- [ START OF MOCK LOGIC FOR DEMO ] ---
  // This part stays active until the backend is ready
  
  // Simulate network latency (2 seconds)
  await new Promise((resolve) => setTimeout(resolve, 2000));

  let dynamicResults = [...MOCK_PLANTS];

  // Logic based on Excel Patterns
  if (input.rainfall > 200) {
    dynamicResults = dynamicResults.map(p => ({
      ...p,
      suitability: p.name === "Rice" ? 98 : Math.max(p.suitability - 15, 20)
    }));
  }

  if (input.temperature > 32) {
    dynamicResults = dynamicResults.map(p => ({
      ...p,
      suitability: p.name === "Cotton" || p.name === "Maize" 
        ? Math.min(p.suitability + 10, 96) 
        : Math.max(p.suitability - 10, 30)
    }));
  }

  // Sort by suitability score
  return dynamicResults.sort((a, b) => b.suitability - a.suitability);

  // --- [ END OF MOCK LOGIC ] ---

  /* 
  // ============================================================
  // BACKEND INTEGRATION CODE (Production Ready)
  // ============================================================
  try {
    const response = await fetch(`${BASE_URL}/predict`, { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    if (!response.ok) throw new Error(`Server Error: ${response.status}`);

    const data = await response.json();
    return Array.isArray(data.plants) ? (data.plants as PlantResult[]) : [];
  } catch (error) {
    console.error("Critical API Error:", error);
    throw error;
  }
  // ============================================================
  */
}