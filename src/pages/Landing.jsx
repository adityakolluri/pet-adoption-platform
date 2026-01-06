import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Users, Home } from 'lucide-react';
import { usePets } from '../context/PetContext';

export default function Landing() {
    const { pets } = usePets();

    // Get 3 featured pets (available ones)
    const featuredPets = pets.filter(p => p.status === 'available').slice(0, 3);

    const stats = [
        { icon: <Heart size={24} />, value: '2k+', label: 'Happy Adoptions' },
        { icon: <Users size={24} />, value: '150+', label: 'Partner Shelters' },
        { icon: <Home size={24} />, value: '10k+', label: 'Waiting Homes' },
    ];

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-neutral-900">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1920&q=80"
                        alt="Hero Background"
                        className="w-full h-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-neutral-900/50"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-7xl font-bold font-display mb-6 tracking-tight"
                    >
                        Find Your New <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">Best Friend</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl md:text-2xl text-neutral-300 mb-10 max-w-2xl mx-auto font-light"
                    >
                        Connect with local shelters and give a deserving pet the loving home they've been waiting for.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link to="/pets" className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 group">
                            Start Adopting
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/register" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-full font-bold text-lg transition-all flex items-center justify-center">
                            List a Pet
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white border-b border-neutral-100 relative z-20 -mt-20 max-w-5xl mx-auto rounded-3xl shadow-xl mx-4 lg:mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
                    {stats.map((stat, i) => (
                        <div key={i} className="flex flex-col items-center text-center p-4">
                            <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-500 mb-4">
                                {stat.icon}
                            </div>
                            <h3 className="text-3xl font-bold text-neutral-900">{stat.value}</h3>
                            <p className="text-neutral-500 font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Pets */}
            <section className="py-24 bg-neutral-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Featured Pets</h2>
                            <p className="text-neutral-500 text-lg">Meet some of our newest friends looking for a home.</p>
                        </div>
                        <Link to="/pets" className="hidden md:flex items-center text-primary-600 font-bold hover:text-primary-700 transition-colors">
                            View all pets <ArrowRight size={20} className="ml-2" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredPets.map((pet, i) => (
                            <motion.div
                                key={pet.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Link to={`/pets/${pet.id}`} className="group block bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                                    <div className="aspect-[4/3] overflow-hidden relative">
                                        <img src={pet.images[0]} alt={pet.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <div className="absolute bottom-4 left-4 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                            <span className="font-bold">Meet {pet.name}</span>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-neutral-900">{pet.name}</h3>
                                            <span className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">{pet.species}</span>
                                        </div>
                                        <p className="text-neutral-500 text-sm mb-4 line-clamp-2">{pet.description}</p>
                                        <div className="flex gap-2">
                                            {pet.personality.slice(0, 2).map(trait => (
                                                <span key={trait} className="text-xs font-medium bg-neutral-100 text-neutral-600 px-2 py-1 rounded-md">{trait}</span>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Link to="/pets" className="inline-flex items-center text-primary-600 font-bold hover:text-primary-700 transition-colors">
                            View all pets <ArrowRight size={20} className="ml-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-primary-600 overflow-hidden relative">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 opacity-10">
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-[800px] h-[800px] fill-white">
                        <path d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.3,82.2,22.9,71.3,34.8C60.4,46.7,49.9,56.9,37.8,64.2C25.7,71.5,12,75.9,-0.6,76.9C-13.2,77.9,-25.1,75.5,-36.8,68.9C-48.5,62.3,-60,51.5,-69.2,38.9C-78.4,26.3,-85.3,11.9,-83.4,-1.6C-81.5,-15.1,-70.8,-27.7,-59.6,-37.9C-48.4,-48.1,-36.7,-55.9,-24.5,-64.5C-12.3,-73.1,-0.6,-82.5,12.9,-85.6C26.4,-88.7,30.5,-65.4,30.5,-65.4C30.5,-65.4,30.5,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
                    </svg>
                </div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to find your companion?</h2>
                    <p className="text-primary-100 text-xl mb-10 max-w-2xl mx-auto">Join thousands of families who have found love through PawsHome. Your new best friend is waiting.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/register" className="px-8 py-4 bg-white text-primary-600 hover:bg-primary-50 rounded-full font-bold text-lg transition-all shadow-xl">
                            Create Account
                        </Link>
                        <Link to="/about" className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-full font-bold text-lg transition-all">
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
