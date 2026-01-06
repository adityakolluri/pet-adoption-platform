import { useState } from 'react';
import { usePets } from '../context/PetContext';
import PetCard from '../components/PetCard';
import { Search, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Pets() {
    const { pets } = usePets();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [activeGender, setActiveGender] = useState('All');

    const filteredPets = pets.filter(pet => {
        const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
            pet.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSpecies = activeFilter === 'All' || pet.species === activeFilter;
        const matchesGender = activeGender === 'All' || pet.gender === activeGender; // Note: mockData should be consistent 'Male'/'Female'

        return matchesSearch && matchesSpecies && matchesGender && pet.status === 'available';
    });

    const species = ['All', 'Dog', 'Cat', 'Bird'];
    const genders = ['All', 'Male', 'Female'];

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header & Filters */}
                <div className="mb-12">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-6 font-display">Find a Pet</h1>

                    <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center bg-white p-6 rounded-3xl shadow-soft">
                        {/* Search */}
                        <div className="relative flex-1 w-full lg:w-auto">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search by name, breed, or location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex flex-wrap gap-4 w-full lg:w-auto">
                            {/* Species Filter */}
                            <div className="flex bg-neutral-100 p-1 rounded-xl">
                                {species.map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setActiveFilter(type)}
                                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeFilter === type ? 'bg-white text-primary-600 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                            {/* Gender Filter */}
                            <div className="flex bg-neutral-100 p-1 rounded-xl">
                                {genders.map(gender => (
                                    <button
                                        key={gender}
                                        onClick={() => setActiveGender(gender)}
                                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeGender === gender ? 'bg-white text-primary-600 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
                                    >
                                        {gender}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence mode='popLayout'>
                        {filteredPets.length > 0 ? (
                            filteredPets.map(pet => (
                                <motion.div
                                    key={pet.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <PetCard pet={pet} />
                                </motion.div>
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full py-20 text-center"
                            >
                                <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-400">
                                    <Search size={40} />
                                </div>
                                <h3 className="text-xl font-bold text-neutral-900 mb-2">No pets found</h3>
                                <p className="text-neutral-500">Try adjusting your filters or search terms.</p>
                                <button
                                    onClick={() => { setSearchTerm(''); setActiveFilter('All'); setActiveGender('All'); }}
                                    className="mt-6 px-6 py-2 bg-neutral-900 text-white font-medium rounded-full hover:bg-neutral-800 transition-colors"
                                >
                                    Clear all filters
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
