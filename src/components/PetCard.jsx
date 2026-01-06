import { Link, useNavigate } from 'react-router-dom';
import { Heart, MapPin, Mars, Venus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function PetCard({ pet }) {
    const { user, toggleFavorite } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();
    const isFavorite = user?.savedPets?.includes(pet.id);

    const handleFavoriteClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) {
            addToast("Please login to save pets", "info");
            return;
        }
        toggleFavorite(pet.id);
        addToast(isFavorite ? "Removed from favorites" : "Added to favorites", "success", 2000);
    };

    const GenderIcon = pet.gender === 'Female' ? Venus : Mars;
    const genderColor = pet.gender === 'Female' ? 'text-pink-500 bg-pink-50' : 'text-blue-500 bg-blue-50';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            onClick={() => navigate(`/pets/${pet.id}`)}
            className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-neutral-100 flex flex-col h-full"
        >
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={pet.images[0]}
                    alt={pet.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute top-3 right-3 z-10">
                    <button
                        onClick={handleFavoriteClick}
                        className={`p-2.5 rounded-full backdrop-blur-md transition-all duration-300 shadow-sm ${isFavorite ? 'bg-white text-red-500 shadow-red-100' : 'bg-white/80 text-neutral-400 hover:text-red-500 hover:bg-white'}`}
                    >
                        <Heart size={20} fill={isFavorite ? "currentColor" : "none"} className={`transition-transform ${isFavorite ? 'scale-110' : ''}`} />
                    </button>
                </div>

                <div className="absolute bottom-3 left-3 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-neutral-900 shadow-sm">
                        View Details
                    </span>
                </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-xl font-bold text-neutral-900 leading-tight group-hover:text-primary-600 transition-colors">{pet.name}</h3>
                            <div className={`p-1 rounded-full ${genderColor}`}>
                                <GenderIcon size={14} strokeWidth={3} />
                            </div>
                        </div>
                        <p className="text-sm font-medium text-neutral-500">{pet.breed}</p>
                    </div>
                    <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-lg">
                        {pet.age}
                    </span>
                </div>

                <div className="flex items-center text-neutral-500 text-sm mb-4">
                    <MapPin size={16} className="mr-1.5 text-neutral-400" />
                    {pet.location}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {pet.personality.slice(0, 3).map((trait, index) => (
                        <span key={index} className="text-[11px] font-medium tracking-wide bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-md border border-neutral-200">
                            {trait}
                        </span>
                    ))}
                    {pet.personality.length > 3 && (
                        <span className="text-[11px] font-medium tracking-wide bg-neutral-50 text-neutral-400 px-2 py-1 rounded-md">
                            +{pet.personality.length - 3} more
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
