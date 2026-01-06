import { useAuth } from '../context/AuthContext';
import { usePets } from '../context/PetContext';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PetCard from '../components/PetCard';
import AddPetModal from '../components/AddPetModal';
import { Plus, Settings, Heart, FileText, User } from 'lucide-react';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const { pets, requests } = usePets();
    const navigate = useNavigate();
    const [isAddPetModalOpen, setIsAddPetModalOpen] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return null;

    const savedPets = pets.filter(p => user.savedPets?.includes(p.id));
    const myRequests = requests?.filter(r => r.userId === user.id) || [];
    // For shelter:
    const myListings = pets.filter(p => p.shelterId === user.id);

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-3xl p-8 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full object-cover border-4 border-primary-50" />
                        <div>
                            <h1 className="text-3xl font-bold text-neutral-900">{user.name}</h1>
                            <p className="text-neutral-500 capitalize">{user.role} Account</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-neutral-100 text-neutral-700 font-medium rounded-xl hover:bg-neutral-200 transition-colors flex items-center gap-2">
                            <Settings size={18} /> Settings
                        </button>
                        {user.role === 'shelter' && (
                            <button
                                onClick={() => setIsAddPetModalOpen(true)}
                                className="px-4 py-2 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors flex items-center gap-2 shadow-lg shadow-primary-600/20"
                            >
                                <Plus size={18} /> Add Pet
                            </button>
                        )}
                    </div>
                </div>

                {/* Content */}
                {user.role === 'user' ? (
                    <div className="space-y-12">
                        {/* Saved Pets */}
                        <section>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                                <Heart className="text-red-500" /> Saved Pets
                            </h2>
                            {savedPets.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {savedPets.map(pet => (
                                        <PetCard key={pet.id} pet={pet} />
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-neutral-200">
                                    <p className="text-neutral-500 mb-4">You haven't saved any pets yet.</p>
                                    <Link to="/pets" className="text-primary-600 font-bold hover:underline">Browse Pets</Link>
                                </div>
                            )}
                        </section>

                        {/* Applications */}
                        <section>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                                <FileText className="text-blue-500" /> Adoption Applications
                            </h2>
                            {myRequests.length > 0 ? (
                                <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                                    <table className="w-full text-left">
                                        <thead className="bg-neutral-50 text-neutral-500 text-sm uppercase">
                                            <tr>
                                                <th className="px-6 py-4 font-semibold">Pet</th>
                                                <th className="px-6 py-4 font-semibold">Date</th>
                                                <th className="px-6 py-4 font-semibold">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral-100">
                                            {myRequests.map(req => {
                                                const pet = pets.find(p => p.id === req.petId);
                                                return (
                                                    <tr key={req.id}>
                                                        <td className="px-6 py-4 font-medium text-neutral-900">{pet?.name || 'Unknown Pet'}</td>
                                                        <td className="px-6 py-4 text-neutral-500">{new Date(req.submittedAt).toLocaleDateString()}</td>
                                                        <td className="px-6 py-4">
                                                            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold uppercase">
                                                                {req.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-neutral-200">
                                    <p className="text-neutral-500">No active applications.</p>
                                </div>
                            )}
                        </section>
                    </div>
                ) : (
                    // Shelter View
                    <div className="space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                                <FileText className="text-primary-500" /> My Listings
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {myListings.map(pet => (
                                    <PetCard key={pet.id} pet={pet} />
                                ))}
                            </div>
                        </section>
                    </div>
                )}
            </div>

            <AddPetModal isOpen={isAddPetModalOpen} onClose={() => setIsAddPetModalOpen(false)} />
        </div>
    );
}
