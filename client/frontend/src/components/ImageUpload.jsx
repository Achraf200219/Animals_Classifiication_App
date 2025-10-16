import React, { useRef, useState } from 'react';

const ImageUpload = ({ onImageSelect, previewImage, onClearImage }) => {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  // Drag and drop handlers
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        onImageSelect(file);
      } else {
        alert('Please drop an image file');
      }
    }
  };

  const handleClearImage = (e) => {
    e.stopPropagation();
    if (onClearImage) {
      onClearImage();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
      <div
        onClick={handleClick}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-4 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 group ${
          isDragging
            ? 'border-zoo-green-600 bg-zoo-green-100 scale-105'
            : 'border-zoo-green-300 hover:border-zoo-green-500 hover:bg-zoo-green-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        
        <svg
          className={`w-20 h-20 mx-auto text-zoo-green-500 mb-4 transition-transform duration-300 ${
            isDragging ? 'scale-125' : 'group-hover:scale-110'
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="17 8 12 3 7 8"></polyline>
          <line x1="12" y1="3" x2="12" y2="15"></line>
        </svg>
        
        <p className="text-2xl font-semibold text-zoo-green-700 mb-2">
          {isDragging ? 'Drop image here!' : 'Select an animal image'}
        </p>
        <p className="text-gray-500">
          {isDragging ? 'Release to upload' : 'Click to browse or drag and drop'}
        </p>
      </div>

      {previewImage && (
        <div className="mt-8">
          <div className="max-w-md mx-auto relative group">
            <img
              src={previewImage}
              alt="Preview"
              className="w-full rounded-xl shadow-md"
            />
            {/* Close button */}
            <button
              onClick={handleClearImage}
              className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
              title="Remove image"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
