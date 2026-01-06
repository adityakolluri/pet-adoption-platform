import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Check, Image as ImageIcon } from 'lucide-react';
import { usePets } from '../context/PetContext';
import { useAuth } from '../context/AuthContext';

export default function AddPetModal({ isOpen, onClose }) {
    const { addPet } = usePets();
    const { user } = useAuth();
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        name: '',
        species: 'Dog',
        breed: '',
        age: '',
        gender: 'Male',
        size: 'Medium',
        location: user?.location || '',
        description: '',
        personality: '', // comma separated string for input
        health: 'Vaccinated', // comma separated
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Process form data
        const newPet = {
            ...formData,
            shelterId: user.id,
            personality: formData.personality.split(',').map(s => s.trim()).filter(Boolean),
            health: formData.health.split(',').map(s => s.trim()).filter(Boolean),
            images: imagePreview ? [imagePreview] : ['https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80'], // Fallback image
        };

        addPet(newPet);
        onClose();
        // Reset form
        setFormData({
            name: '',
            species: 'Dog',
            breed: '',
            age: '',
            gender: 'Male',
            size: 'Medium',
            location: user?.location || '',
            description: '',
            personality: '',
            health: 'Vaccinated',
        });
        setImagePreview(null);
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={onClose}
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                >
                    {/* Header */}
                    <div className="px-8 py-6 border-b border-neutral-100 flex justify-between items-center bg-white sticky top-0 z-10">
                        <h2 className="text-2xl font-bold text-neutral-900">Add New Pet Listing</h2>
                        <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                            <X size={24} className="text-neutral-500" />
                        </button>
                    </div>

                    <div className="overflow-y-auto p-8">
                        <form id="add-pet-form" onSubmit={handleSubmit} className="space-y-8">

                            {/* Image Upload */}
                            <div
                                className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${dragActive ? 'border-primary-500 bg-primary-50' : 'border-neutral-300 hover:border-primary-400'}`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />

                                {imagePreview ? (
                                    <div className="relative aspect-video max-h-64 mx-auto rounded-lg overflow-hidden group">
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <button type="button" onClick={() => fileInputRef.current?.click()} className="text-white font-medium hover:underline">Change Image</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                                        <div className="w-16 h-16 bg-primary-50 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Upload size={24} />
                                        </div>
                                        <h3 className="font-bold text-neutral-900 mb-1">Upload Pet Photo</h3>
                                        <p className="text-neutral-500 text-sm">Drag & drop or click to browse</p>
                                    </div>
                                )}
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-neutral-900 mb-2">Pet Name</label>
                                    <input required name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none" placeholder="e.g. Bella" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-neutral-900 mb-2">Age</label>
                                    <input required name="age" value={formData.age} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none" placeholder="e.g. 2 years" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-neutral-900 mb-2">Species</label>
                                    <select name="species" value={formData.species} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none">
                                        <option>Dog</option>
                                        <option>Cat</option>
                                        <option>Bird</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-neutral-900 mb-2">Breed</label>
                                    <input required name="breed" value={formData.breed} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none" placeholder="e.g. Golden Retriever" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-neutral-900 mb-2">Gender</label>
                                    <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none">
                                        <option>Male</option>
                                        <option>Female</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-neutral-900 mb-2">Size</label>
                                    <select name="size" value={formData.size} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none">
                                        <option>Small</option>
                                        <option>Medium</option>
                                        <option>Large</option>
                                        <option>Extra Large</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-neutral-900 mb-2">Location</label>
                                <input required name="location" value={formData.location} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none" placeholder="City, State" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-neutral-900 mb-2">Description</label>
                                <textarea required name="description" rows={4} value={formData.description} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none" placeholder="Tell us about the pet's story and personality..." />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-neutral-900 mb-2">Personality Traits</label>
                                    <input name="personality" value={formData.personality} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none" placeholder="Comma separated (e.g. Playful, Calm)" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-neutral-900 mb-2">Health Info</label>
                                    <input name="health" value={formData.health} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none" placeholder="Comma separated (e.g. Vaccinated)" />
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-neutral-100 bg-neutral-50 sticky bottom-0 z-10 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-6 py-3 rounded-xl font-bold bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-50 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" form="add-pet-form" className="px-6 py-3 rounded-xl font-bold bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-600/20 transition-all flex items-center gap-2">
                            List Pet <Check size={18} />
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
