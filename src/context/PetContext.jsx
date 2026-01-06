import { createContext, useContext, useState } from 'react';
import { mockPets, mockRequests } from '../data/mockData';
import { useToast } from './ToastContext';

const PetContext = createContext();

export function PetProvider({ children }) {
    const [pets, setPets] = useState(mockPets);
    const [requests, setRequests] = useState(mockRequests);
    const { addToast } = useToast();

    const addPet = (petData) => {
        const newPet = {
            ...petData,
            id: String(Date.now()),
            postedAt: new Date().toISOString(),
            status: 'available'
        };
        setPets(prev => [newPet, ...prev]);
        addToast('Pet listed successfully!', 'success');
    };

    const submitAdoptionRequest = (petId, userId, message) => {
        const newRequest = {
            id: `r${Date.now()}`,
            petId,
            userId,
            status: 'pending',
            message,
            submittedAt: new Date().toISOString()
        };
        setRequests(prev => [...prev, newRequest]);
        // Toast is handled in the UI component typically, but we can double up or leave it here
        // addToast('Adoption request submitted!', 'success'); 
    };

    return (
        <PetContext.Provider value={{ pets, requests, addPet, submitAdoptionRequest }}>
            {children}
        </PetContext.Provider>
    );
}

export const usePets = () => useContext(PetContext);
