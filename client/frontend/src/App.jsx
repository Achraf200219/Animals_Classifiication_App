import { useState } from 'react';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import PredictionResults from './components/PredictionResults';
import AnimalCards from './components/AnimalCards';

function App() {
  // API URL - can be changed to production URL
  const API_URL = 'https://animals-classifier-api.cleverapps.io';
  // const API_URL = 'http://localhost:8000';

  // State management
  const [previewImage, setPreviewImage] = useState(null);
  const [currentImage, setCurrentImage] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle image selection and upload
  const handleImageSelect = async (file) => {
    setError(null);
    
    // Create preview URL
    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
    setCurrentImage(imageUrl);

    // Reset previous prediction
    setPrediction(null);
    setConfidence(null);

    // Prepare form data
    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      
      // Make API request
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to get prediction from server');
      }

      const data = await response.json();
      
      // Extract prediction and confidence
      const { prediction: pred, confidence: conf } = extractPredictionData(data);
      
      setPrediction(pred);
      setConfidence(conf);
    } catch (err) {
      console.error('Error predicting image:', err);
      setError('Failed to get prediction. Please check if the server is running and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle clearing the image
  const handleClearImage = () => {
    // Clean up the preview URL to prevent memory leaks
    if (previewImage) {
      URL.revokeObjectURL(previewImage);
    }
    if (currentImage) {
      URL.revokeObjectURL(currentImage);
    }
    
    // Reset all states
    setPreviewImage(null);
    setCurrentImage(null);
    setPrediction(null);
    setConfidence(null);
    setError(null);
  };

  // Extract prediction data from response
  const extractPredictionData = (data) => {
    let prediction = '';
    let confidence = null;

    if (typeof data === 'string') {
      prediction = data;
    } else if (typeof data === 'object') {
      if ('prediction' in data) {
        prediction = data.prediction;
        
        if ('confidence' in data) {
          confidence = typeof data.confidence === 'string'
            ? parseFloat(data.confidence)
            : data.confidence;
        }
      }
    }

    return { prediction, confidence };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zoo-green-50 via-white to-zoo-green-50">
      {/* Background pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="bg-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M30,10 Q50,0 70,10 T90,30 Q100,50 90,70 T70,90 Q50,100 30,90 T10,70 Q0,50 10,30 T30,10" 
                    fill="none" stroke="currentColor" strokeWidth="0.5" className="text-zoo-green-400"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bg-pattern)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-8">
        <Header />

        <ImageUpload 
          onImageSelect={handleImageSelect} 
          previewImage={previewImage}
          onClearImage={handleClearImage}
        />

        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-zoo-green-500 border-t-transparent"></div>
            <p className="mt-4 text-xl text-zoo-green-700 font-semibold">
              Analyzing image...
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border-4 border-red-400 text-red-700 px-6 py-4 rounded-xl mb-8 shadow-lg">
            <p className="font-semibold text-lg">⚠️ Error</p>
            <p>{error}</p>
          </div>
        )}

        {!loading && prediction && (
          <PredictionResults 
            prediction={prediction}
            confidence={confidence}
            imageUrl={currentImage}
          />
        )}

        <AnimalCards />
      </div>
    </div>
  );
}

export default App;
