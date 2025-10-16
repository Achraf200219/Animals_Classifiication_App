import React from 'react';

const PredictionResults = ({ prediction, confidence, imageUrl }) => {
  if (!prediction) return null;

  const animalClasses = [
    'butterfly', 'cat', 'chicken', 'cow', 'dog',
    'elephant', 'horse', 'sheep', 'spider', 'squirrel'
  ];

  const animalClass = animalClasses.includes(prediction.toLowerCase())
    ? prediction.toLowerCase()
    : 'unknown';

  const capitalizedAnimal = animalClass.charAt(0).toUpperCase() + animalClass.slice(1);
  const confidencePercent = (confidence * 100).toFixed(2);

  // Color schemes for different animals
  const colorSchemes = {
    butterfly: { bg: 'bg-purple-100', border: 'border-purple-400', text: 'text-purple-700', bar: 'bg-purple-500' },
    cat: { bg: 'bg-orange-100', border: 'border-orange-400', text: 'text-orange-700', bar: 'bg-orange-500' },
    chicken: { bg: 'bg-amber-100', border: 'border-amber-400', text: 'text-amber-700', bar: 'bg-amber-500' },
    cow: { bg: 'bg-slate-100', border: 'border-slate-400', text: 'text-slate-700', bar: 'bg-slate-500' },
    dog: { bg: 'bg-blue-100', border: 'border-blue-400', text: 'text-blue-700', bar: 'bg-blue-500' },
    elephant: { bg: 'bg-gray-100', border: 'border-gray-400', text: 'text-gray-700', bar: 'bg-gray-500' },
    horse: { bg: 'bg-brown-100', border: 'border-amber-600', text: 'text-amber-800', bar: 'bg-amber-700' },
    sheep: { bg: 'bg-cyan-100', border: 'border-cyan-400', text: 'text-cyan-700', bar: 'bg-cyan-500' },
    spider: { bg: 'bg-red-100', border: 'border-red-400', text: 'text-red-700', bar: 'bg-red-500' },
    squirrel: { bg: 'bg-yellow-100', border: 'border-yellow-400', text: 'text-yellow-700', bar: 'bg-yellow-500' },
    unknown: { bg: 'bg-gray-100', border: 'border-gray-400', text: 'text-gray-700', bar: 'bg-gray-500' }
  };

  const colors = colorSchemes[animalClass] || colorSchemes.unknown;

  return (
    <div className="grid md:grid-cols-2 gap-8 mb-8">
      {/* Image Display */}
      {imageUrl && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-zoo-green-700 mb-4">
            Uploaded Image
          </h3>
          <div className="rounded-xl overflow-hidden shadow-md">
            <img
              src={imageUrl}
              alt="Current"
              className="w-full h-auto"
            />
          </div>
        </div>
      )}

      {/* Prediction Display */}
      <div className={`${colors.bg} rounded-2xl shadow-lg p-8 border-4 ${colors.border}`}>
        <h2 className={`text-3xl font-bold ${colors.text} mb-6 text-center`}>
          {capitalizedAnimal} Detected! 
        </h2>

        <div className="bg-white rounded-xl p-6 shadow-inner">
          {/* Animal Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-32 h-32 rounded-full bg-white shadow-lg flex items-center justify-center p-4">
              <img
                src={`/images/${animalClass}.png`}
                alt={capitalizedAnimal}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Animal Class */}
          <p className={`text-2xl font-semibold ${colors.text} text-center mb-6`}>
            Class: {capitalizedAnimal}
          </p>

          {/* Confidence Section */}
          {confidence !== null && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Confidence</span>
                <span className={`text-xl font-bold ${colors.text}`}>
                  {confidencePercent}%
                </span>
              </div>

              {/* Confidence Bar */}
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
                <div
                  className={`h-full ${colors.bar} transition-all duration-1000 ease-out rounded-full`}
                  style={{ width: `${confidencePercent}%` }}
                ></div>
              </div>

              <p className="text-sm text-gray-600 text-center mt-3">
                The model is {confidencePercent}% confident this is a {animalClass}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictionResults;
