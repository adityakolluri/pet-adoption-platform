import { motion } from 'framer-motion';
import { Heart, Users, Target, Shield } from 'lucide-react';
import aboutBg from '../assets/about-collage.jpg';

export default function About() {
    const stats = [
        { label: 'Happy Adoptions', value: '2,000+' },
        { label: 'Registered Shelters', value: '150+' },
        { label: 'Active Users', value: '10k+' },
        { label: 'Countries', value: '5' },
    ];

    const values = [
        {
            icon: <Heart className="w-6 h-6 text-red-500" />,
            title: 'Compassion',
            description: 'We believe every pet deserves a loving home and a second chance at happiness.'
        },
        {
            icon: <Users className="w-6 h-6 text-blue-500" />,
            title: 'Community',
            description: 'Building a supportive network of shelters, owners, and animal lovers.'
        },
        {
            icon: <Target className="w-6 h-6 text-green-500" />,
            title: 'Transparency',
            description: 'Ensuring safe, honest, and verifiable adoption processes for everyone.'
        },
        {
            icon: <Shield className="w-6 h-6 text-purple-500" />,
            title: 'Trust',
            description: 'Verifying shelters and users to create a safe environment for adoption.'
        }
    ];

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative py-32 bg-neutral-900 overflow-hidden">
                <div className="absolute inset-0">
                    <img src={aboutBg} alt="About Background" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent"></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-3xl mx-auto bg-black/60 backdrop-blur-md p-10 rounded-3xl border border-white/10 shadow-2xl"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-display">
                            About <span className="text-primary-400">PawsHome</span>
                        </h1>
                        <p className="text-xl text-neutral-200 leading-relaxed font-medium">
                            We are on a mission to revolutionize pet adoption. By connecting local shelters directly with loving families, we make finding your new best friend easier, safer, and more personal.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 border-b border-neutral-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
                                <div className="text-sm font-medium text-neutral-500 uppercase tracking-wide">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-primary-600 font-semibold tracking-wider text-sm uppercase">Our Values</span>
                        <h2 className="text-3xl font-bold text-neutral-900 mt-2">Why We Do What We Do</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-neutral-50 p-8 rounded-2xl hover:bg-neutral-100 transition-colors"
                            >
                                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold text-neutral-900 mb-3">{value.title}</h3>
                                <p className="text-neutral-500 leading-relaxed">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 bg-neutral-900 text-white rounded-t-[3rem] overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Built by Animal Lovers, <br /> For Animal Lovers</h2>
                            <div className="space-y-6 text-neutral-400 text-lg leading-relaxed">
                                <p>
                                    PawsHome started with a simple observation: there are too many pets in shelters and too many people looking for pets, but the connection process was broken.
                                </p>
                                <p>
                                    We built a platform that puts the needs of the animals first, while making the adoption process transparent and joyful for the adopters.
                                </p>
                                <p>
                                    Today, we're proud to have facilitated thousands of successful adoptions, creating new families and saving lives across the country.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                                <img src="https://images.unsplash.com/photo-1599141018610-1c6caafe350d?auto=format&fit=crop&w=800&q=80" alt="Team with pets" className="w-full h-auto" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
