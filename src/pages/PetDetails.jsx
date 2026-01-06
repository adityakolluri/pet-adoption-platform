import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, MapPin, Heart, Share2, CheckCircle, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useToast } from '../context/ToastContext';

export default function PetDetails() {
    const { id } = useParams();
    const { pets } = usePets();
    const { user, toggleFavorite } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();
    const [activeImage, setActiveImage] = useState(0);

    const pet = pets.find(p => p.id === id);
    const isFavorite = user?.savedPets?.includes(id);

    if (!pet) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 px-4">
                <div className="p-4 bg-red-50 text-red-600 rounded-lg mb-4">Pet not found</div>
                <Link to="/pets" className="text-primary-600 font-bold hover:underline">Back to Pets</Link>
            </div>
        );
    }

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        addToast("Link copied to clipboard!", "success");
    };

    const handleFavorite = () => {
        if (!user) {
            addToast("Please login to save pets", "info");
            return;
        }
        toggleFavorite(id);
        addToast(isFavorite ? "Removed from favorites" : "Added to favorites", "success");
    };

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-neutral-500 hover:text-neutral-900 font-medium mb-8 transition-colors group"
                >
                    <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Listings
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-white relative group">
                            <motion.img
                                key={activeImage}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.4 }}
                                src={pet.images[activeImage]}
                                alt={pet.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 right-4 flex gap-3">
                                <button
                                    onClick={handleShare}
                                    className="p-3 bg-white/80 backdrop-blur-md rounded-full text-neutral-600 hover:text-primary-600 shadow-sm transition-all hover:scale-105"
                                >
                                    <Share2 size={20} />
                                </button>
                                <button
                                    onClick={handleFavorite}
                                    className={`p-3 backdrop-blur-md rounded-full shadow-sm transition-all hover:scale-105 ${isFavorite ? 'bg-white text-red-500' : 'bg-white/80 text-neutral-600 hover:text-red-500'}`}
                                >
                                    <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
                                </button>
                            </div>
                        </div>
                        {pet.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-4">
                                {pet.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(idx)}
                                        className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary-500 shadow-md scale-95' : 'border-transparent hover:border-neutral-200'}`}
                                    >
                                        <img src={img} alt={`${pet.name} ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Pet Info */}
                    <div className="lg:py-4">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-2 font-display">{pet.name}</h1>
                                <div className="flex items-center text-neutral-500 font-medium">
                                    <MapPin size={18} className="mr-1.5" />
                                    {pet.location}
                                </div>
                            </div>
                            <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide ${pet.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-500'}`}>
                                {pet.status}
                            </span>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                            {[
                                { label: 'Species', value: pet.species },
                                { label: 'Breed', value: pet.breed },
                                { label: 'Age', value: pet.age },
                                { label: 'Gender', value: pet.gender },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-4 rounded-2xl border border-neutral-100 text-center shadow-sm">
                                    <div className="text-xs text-neutral-400 uppercase tracking-wider font-semibold mb-1">{stat.label}</div>
                                    <div className="text-neutral-900 font-bold truncate">{stat.value}</div>
                                </div>
                            ))}
                        </div>

                        {/* About */}
                        <div className="prose prose-neutral mb-8">
                            <h3 className="text-xl font-bold text-neutral-900 mb-4">About {pet.name}</h3>
                            <p className="text-neutral-600 leading-relaxed text-lg">{pet.description}</p>
                        </div>

                        {/* Tabs / Details */}
                        <div className="space-y-6 mb-10">
                            <div>
                                <h4 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                                    <Info size={18} className="text-primary-500" />
                                    Personality
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {pet.personality.map(trait => (
                                        <span key={trait} className="px-3 py-1.5 bg-neutral-100 text-neutral-700 rounded-lg text-sm font-medium">
                                            {trait}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                                    <CheckCircle size={18} className="text-green-500" />
                                    Health & Care
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {pet.health.map(item => (
                                        <span key={item} className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-100">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-neutral-100">
                            {pet.status === 'available' ? (
                                <Link
                                    to={`/pets/${pet.id}/adopt`}
                                    className="flex-1 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-bold text-lg text-center shadow-lg shadow-primary-600/30 transition-all hover:-translate-y-1"
                                >
                                    Adapt {pet.name}
                                </Link>
                            ) : (
                                <button disabled className="flex-1 py-4 bg-neutral-200 text-neutral-400 rounded-2xl font-bold text-lg text-center cursor-not-allowed">
                                    Already Adopted
                                </button>
                            )}
                            <button className="px-6 py-4 bg-white border-2 border-neutral-200 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 rounded-2xl font-bold text-lg transition-all">
                                Ask a Question
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
