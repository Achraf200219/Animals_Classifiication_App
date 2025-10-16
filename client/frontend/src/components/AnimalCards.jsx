import React from 'react';

const AnimalCards = () => {
  const animals = [
    {
      name: 'Butterfly',
      image: 'butterfly.png',
      description: 'Beautiful insects with colorful wings that undergo metamorphosis.',
      color: 'from-purple-400 to-pink-400'
    },
    {
      name: 'Cat',
      image: 'cat.png',
      description: 'Agile, curious felines known for their independent nature.',
      color: 'from-orange-400 to-amber-400'
    },
    {
      name: 'Chicken',
      image: 'chicken.png',
      description: 'Domesticated birds that are raised for their eggs and meat.',
      color: 'from-amber-400 to-yellow-400'
    },
    {
      name: 'Cow',
      image: 'cow.png',
      description: 'Large domesticated animals kept for milk and meat production.',
      color: 'from-slate-400 to-gray-400'
    },
    {
      name: 'Dog',
      image: 'dog.png',
      description: 'Loyal companions known as "man\'s best friend."',
      color: 'from-blue-400 to-cyan-400'
    },
    {
      name: 'Elephant',
      image: 'elephant.png',
      description: 'The largest land mammals with remarkable intelligence and memory.',
      color: 'from-gray-400 to-slate-500'
    },
    {
      name: 'Horse',
      image: 'horse.png',
      description: 'Majestic animals known for their speed, strength, and grace.',
      color: 'from-amber-600 to-orange-600'
    },
    {
      name: 'Sheep',
      image: 'sheep.png',
      description: 'Wooly animals raised for their fleece, meat, and milk.',
      color: 'from-cyan-400 to-blue-400'
    },
    {
      name: 'Spider',
      image: 'spider.png',
      description: 'Eight-legged arthropods that spin intricate webs to catch prey.',
      color: 'from-red-500 to-rose-500'
    },
    {
      name: 'Squirrel',
      image: 'squirrel.png',
      description: 'Agile rodents known for gathering and storing nuts.',
      color: 'from-yellow-500 to-amber-500'
    }
  ];

  return (
    <div className="mt-12">
      <h2 className="text-4xl font-bold text-zoo-green-700 text-center mb-8">
        Meet Our Zoo Animals 
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {animals.map((animal) => (
          <div
            key={animal.name}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <div className={`bg-gradient-to-br ${animal.color} p-6 flex items-center justify-center h-32`}>
              <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center p-3">
                <img
                  src={`/images/${animal.image}`}
                  alt={animal.name}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-bold text-zoo-green-700 mb-2 text-center">
                {animal.name}
              </h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                {animal.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimalCards;
