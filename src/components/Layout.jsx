import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Heart, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Layout() {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col bg-neutral-50 font-sans text-neutral-900">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">

                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg transition-transform group-hover:scale-105">
                                P
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-500">
                                PawsHome
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center space-x-8">
                            <Link to="/pets" className="text-neutral-600 hover:text-primary-600 font-medium transition-colors">
                                Adopt
                            </Link>
                            <Link to="/about" className="text-neutral-600 hover:text-primary-600 font-medium transition-colors">
                                About
                            </Link>

                            {user ? (
                                <div className="flex items-center gap-4">
                                    {user.role === 'shelter' && (
                                        <Link to="/dashboard" className="text-neutral-600 hover:text-primary-600 font-medium transition-colors">
                                            Dashboard
                                        </Link>
                                    )}
                                    {user.role === 'admin' && (
                                        <Link to="/admin" className="text-neutral-600 hover:text-primary-600 font-medium transition-colors">
                                            Admin
                                        </Link>
                                    )}
                                    <Link to="/profile" className="p-2 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-all" title="Profile">
                                        <User size={20} />
                                    </Link>
                                    <button onClick={logout} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-full transition-colors">
                                        <LogOut size={16} />
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link to="/login" className="text-neutral-600 hover:text-primary-600 font-medium transition-colors">
                                        Log in
                                    </Link>
                                    <Link to="/register" className="px-5 py-2.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold rounded-full shadow-lg hover:shadow-primary-500/30 transition-all hover:-translate-y-0.5">
                                        Sign up
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="p-2 rounded-md text-neutral-600 hover:text-primary-600 focus:outline-none"
                            >
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="md:hidden overflow-hidden bg-white border-b border-neutral-100"
                        >
                            <div className="px-4 pt-2 pb-6 space-y-2">
                                <Link to="/pets" className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50">Adopt</Link>
                                <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50">About</Link>
                                {user ? (
                                    <>
                                        <Link to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50">Profile</Link>
                                        <button onClick={logout} className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">Logout</button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50">Log in</Link>
                                        <Link to="/register" className="block px-3 py-2 rounded-md text-base font-medium text-primary-600 hover:bg-primary-50">Sign up</Link>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Main Content */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-neutral-200 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-6 h-6 bg-primary-500 rounded flex items-center justify-center text-white font-bold text-xs">P</div>
                                <span className="text-lg font-bold text-neutral-900">PawsHome</span>
                            </div>
                            <p className="text-sm text-neutral-500 leading-relaxed">
                                Connecting pets with loving families. Use our platform to find your new best friend or list a pet for adoption.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">Platform</h3>
                            <ul className="space-y-2">
                                <li><Link to="/pets" className="text-sm text-neutral-500 hover:text-primary-600">Find a Pet</Link></li>
                                <li><Link to="/shelters" className="text-sm text-neutral-500 hover:text-primary-600">Shelters</Link></li>
                                <li><Link to="/donate" className="text-sm text-neutral-500 hover:text-primary-600">Donate</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">Support</h3>
                            <ul className="space-y-2">
                                <li><Link to="/faq" className="text-sm text-neutral-500 hover:text-primary-600">FAQ</Link></li>
                                <li><Link to="/contact" className="text-sm text-neutral-500 hover:text-primary-600">Contact Us</Link></li>
                                <li><Link to="/terms" className="text-sm text-neutral-500 hover:text-primary-600">Terms of Service</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">Subscribe</h3>
                            <p className="text-sm text-neutral-500 mb-4">Get the latest updates and featured pets.</p>
                            <div className="flex gap-2">
                                <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" />
                                <button className="px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors">
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-neutral-400">© 2026 PawsHome. All rights reserved.</p>
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 hover:bg-primary-50 hover:text-primary-500 transition-colors cursor-pointer"><Heart size={16} /></div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
