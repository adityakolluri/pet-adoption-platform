import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'framer-motion';
import { Check, ChevronRight, User, Home, MessageSquare } from 'lucide-react';

export default function AdoptionForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { pets, submitAdoptionRequest } = usePets();
    const { user } = useAuth();
    const { addToast } = useToast();

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        housingType: 'House',
        hasPets: 'No',
        message: ''
    });

    const pet = pets.find(p => p.id === id);

    if (!pet) return null;

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user) {
            addToast("Please create an account to adopt.", "error");
            navigate('/register');
            return;
        }

        submitAdoptionRequest(id, user.id, formData.message);
        addToast("Application submitted successfully!", "success");
        navigate('/dashboard');
    };

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-2xl w-full">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden p-8 md:p-12">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-neutral-900 mb-2">Adopt {pet.name}</h2>
                        <p className="text-neutral-500">Step {step} of 3</p>
                        {/* Progress Bar */}
                        <div className="w-full bg-neutral-100 h-2 rounded-full mt-4 overflow-hidden">
                            <motion.div
                                className="h-full bg-primary-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${(step / 3) * 100}%` }}
                            />
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {step === 1 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                                className="space-y-4"
                            >
                                <div className="flex items-center gap-2 text-xl font-bold text-neutral-900 mb-6">
                                    <User className="text-primary-500" /> Personal Info
                                </div>
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
                                        <input required name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
                                        <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-neutral-700 mb-1">Phone</label>
                                        <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                                className="space-y-4"
                            >
                                <div className="flex items-center gap-2 text-xl font-bold text-neutral-900 mb-6">
                                    <Home className="text-primary-500" /> Living Situation
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">Address</label>
                                    <input required name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-neutral-700 mb-1">Housing Type</label>
                                        <select name="housingType" value={formData.housingType} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all">
                                            <option>House</option>
                                            <option>Apartment</option>
                                            <option>Condo</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-neutral-700 mb-1">Do you have other pets?</label>
                                        <select name="hasPets" value={formData.hasPets} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all">
                                            <option>No</option>
                                            <option>Yes</option>
                                        </select>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                                className="space-y-4"
                            >
                                <div className="flex items-center gap-2 text-xl font-bold text-neutral-900 mb-6">
                                    <MessageSquare className="text-primary-500" /> Introduction
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">Why do you want to adopt {pet.name}?</label>
                                    <textarea required rows={5} name="message" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" placeholder="Tell us a bit about yourself and your home..."></textarea>
                                </div>
                            </motion.div>
                        )}

                        <div className="flex gap-4 pt-6 border-t border-neutral-100">
                            {step > 1 && (
                                <button type="button" onClick={prevStep} className="px-6 py-3 rounded-xl font-bold bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition-colors">
                                    Back
                                </button>
                            )}
                            {step < 3 ? (
                                <button type="button" onClick={nextStep} className="flex-1 px-6 py-3 rounded-xl font-bold bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-600/20 transition-all flex items-center justify-center gap-2">
                                    Next Step <ChevronRight size={18} />
                                </button>
                            ) : (
                                <button type="submit" className="flex-1 px-6 py-3 rounded-xl font-bold bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-600/20 transition-all flex items-center justify-center gap-2">
                                    Submit Application <Check size={18} />
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
