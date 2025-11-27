import React, { useEffect, useState, memo, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import { divIcon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Restaurant, RestaurantWithVotes } from '../types';
import { fetchRestaurants, fetchVotes, mergeRestaurantsWithVotes } from '../utils/api';
import { submitVote } from '../utils/submitVote';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Navigation } from 'lucide-react';

// Map category to icon
const getCategoryIcon = (category: string): string => {
    const iconMap: Record<string, string> = {
        '客家料理': 'soup',
        '台式小吃': 'utensils-crossed',
        '冰品甜點': 'ice-cream-2',
        '甜品飲料': 'coffee',
        '麵食小吃': 'chef-hat',
        '美食': 'utensils-crossed'
    };

    return iconMap[category] || 'utensils-crossed';
};

// Icon marker with conditional glow
const createGlowingIcon = (isOwnerChoice: boolean, voteCount: number = 0, category: string = '美食') => {
    const hasVotes = voteCount >= 1;
    const iconSize = 24; // Icon size

    // Glow intensity based on vote count
    const intensity = Math.min(voteCount * 0.3, 5);
    const glowSize = hasVotes ? 80 + (intensity * 30) : iconSize;

    // Glow color based on owner choice
    const glowColor = isOwnerChoice
        ? 'rgba(255, 215, 0, 0.6)' // Golden glow for owner's choice
        : 'rgba(144, 238, 144, 0.5)'; // Green glow for regular

    const iconName = getCategoryIcon(category);

    return divIcon({
        className: 'custom-marker',
        html: `
            <div style="position: relative; width: ${glowSize}px; height: ${glowSize}px;">
                ${hasVotes ? `
                    <!-- Outer glow layer -->
                    <div style="
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: ${glowSize}px;
                        height: ${glowSize}px;
                        background: radial-gradient(circle, ${glowColor} 0%, transparent 70%);
                        filter: blur(20px);
                        opacity: ${0.5 + intensity * 0.15};
                        animation: pulse 2s ease-in-out infinite;
                    "></div>
                    
                    <!-- Mid glow layer -->
                    <div style="
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: ${glowSize * 0.6}px;
                        height: ${glowSize * 0.6}px;
                        background: radial-gradient(circle, ${glowColor} 0%, transparent 60%);
                        filter: blur(10px);
                        opacity: ${0.7 + intensity * 0.1};
                    "></div>
                ` : ''}
                
                <!-- Icon only -->
                <div style="
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5));
                ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        ${getIconSVGPath(iconName)}
                    </svg>
                </div>
            </div>
        `,
        iconSize: [glowSize, glowSize],
        iconAnchor: [glowSize / 2, glowSize / 2]
    });
};

// Get SVG path for each icon type
const getIconSVGPath = (iconName: string): string => {
    const paths: Record<string, string> = {
        'utensils-crossed': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
        'soup': '<path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"/>',
        'ice-cream-2': '<path d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3"/><path d="m15 2-1 7-1-7a2 2 0 1 1 2 0Z"/><path d="M11 2h2v0a2 2 0 1 0-2 0Z"/><path d="m10 9-1-7a2 2 0 1 0-2 0l1 7"/>',
        'coffee': '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
        'chef-hat': '<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"/><path d="M6 17h12"/>'
    };

    return paths[iconName] || paths['utensils-crossed'];
};

// Beautiful Firefly Particle with trailing glow
const Firefly = ({ start, end, onComplete }: { start: { x: number, y: number }, end: { x: number, y: number }, onComplete: () => void }) => {
    return (
        <>
            {/* Trailing glow effect */}
            <motion.div
                initial={{ x: start.x, y: start.y, opacity: 0 }}
                animate={{
                    x: end.x,
                    y: end.y,
                    opacity: [0, 0.6, 0.3, 0]
                }}
                transition={{ duration: 1.5, ease: "easeOut", times: [0, 0.3, 0.7, 1] }}
                className="fixed w-20 h-20 rounded-full z-[1999] pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(255,215,77,0.4) 0%, transparent 70%)',
                    filter: 'blur(15px)',
                    transform: 'translate(-50%, -50%)'
                }}
            />

            {/* Main firefly particle */}
            <motion.div
                initial={{ x: start.x, y: start.y, opacity: 1, scale: 1 }}
                animate={{
                    x: end.x,
                    y: end.y,
                    opacity: [1, 1, 1, 0],
                    scale: [0.8, 1.2, 1.5, 0.3]
                }}
                transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
                onAnimationComplete={onComplete}
                className="fixed z-[2000] pointer-events-none"
                style={{ transform: 'translate(-50%, -50%)' }}
            >
                <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,215,77,1) 50%, rgba(255,215,77,0.5) 100%)',
                    boxShadow: `
                        0 0 10px rgba(255,215,77,1),
                        0 0 20px rgba(255,215,77,0.8),
                        0 0 30px rgba(255,215,77,0.6)
                    `
                }}></div>
            </motion.div>
        </>
    );
};

// Map Controller to handle fly-to animations
const MapController = ({ selectedId, restaurants }: { selectedId: string | null, restaurants: Restaurant[] }) => {
    const map = useMap();

    useEffect(() => {
        if (selectedId) {
            const restaurant = restaurants.find(r => r.id === selectedId);
            if (restaurant) {
                map.flyTo([restaurant.lat, restaurant.lng], 16, {
                    animate: true,
                    duration: 1.5
                });
            }
        }
    }, [selectedId, map, restaurants]);

    return null;
};

// Memoized Sidebar Item
const SidebarItem = memo(({
    restaurant,
    isSelected,
    onClick,
    index
}: {
    restaurant: RestaurantWithVotes,
    isSelected: boolean,
    onClick: () => void,
    index: number
}) => (
    <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ scale: 1.02, x: 4 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="w-full text-left group relative"
    >
        {/* Glass Card Item */}
        <div className={`
            relative overflow-hidden rounded-2xl p-4 transition-all duration-300 border
            ${isSelected
                ? 'bg-sunlight-500/20 border-sunlight-400/40 shadow-[0_0_25px_rgba(232,197,71,0.15)]'
                : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20 shadow-sm'}
            backdrop-blur-md
        `}>
            <div className="flex justify-between items-start mb-2 relative z-10">
                <h3 className={`font-bold text-lg tracking-wide transition-colors duration-300 ${isSelected ? 'text-sunlight-300 drop-shadow-md' : 'text-white/90 group-hover:text-sunlight-200'}`}>
                    {restaurant.name}
                </h3>
                {restaurant.isOwnerChoice && (
                    <div className="bg-sunlight-500/20 p-1.5 rounded-full shadow-[0_0_10px_rgba(232,197,71,0.2)]">
                        <Star size={12} className="text-sunlight-400" fill="currentColor" />
                    </div>
                )}
            </div>
            <p className="text-white/60 text-sm font-light tracking-wider group-hover:text-white/80 transition-colors relative z-10 line-clamp-1">
                {restaurant.category}
            </p>

            {/* Active Indicator */}
            {isSelected && (
                <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-sunlight-300 to-sunlight-500 shadow-[0_0_10px_rgba(232,197,71,0.5)]"
                />
            )}
        </div>
    </motion.button>
));

// Memoized Map Marker
const MapMarker = memo(({
    restaurant,
    isTop3,
    rank,
    onClick
}: {
    restaurant: RestaurantWithVotes,
    isTop3: boolean,
    rank: number,
    onClick: () => void
}) => (
    <React.Fragment>
        {/* @ts-ignore */}
        <Marker
            position={[restaurant.lat, restaurant.lng]}
            icon={createGlowingIcon(restaurant.isOwnerChoice, restaurant.voteCount || 0, restaurant.category)}
            eventHandlers={{ click: onClick }}
        />
        {isTop3 && (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className={`absolute z-[1000] -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm whitespace-nowrap
                    ${rank === 1
                        ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 shadow-[0_0_20px_rgba(234,179,8,0.6)]'
                        : rank === 2
                            ? 'bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800 shadow-[0_0_15px_rgba(156,163,175,0.5)]'
                            : 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-[0_0_15px_rgba(217,119,6,0.5)]'
                    }`}
                style={{
                    left: '50%',
                    top: '-40px',
                    border: '2px solid rgba(255,255,255,0.3)'
                }}
            >
                {rank === 1 ? '👑' : rank === 2 ? '🥈' : '🥉'} TOP {rank}
            </motion.div>
        )}
    </React.Fragment>
));

export default function FoodMap() {
    const [restaurants, setRestaurants] = useState<RestaurantWithVotes[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [fireflies, setFireflies] = useState<{ id: number, start: { x: number, y: number }, end: { x: number, y: number } }[]>([]);
    const [showList, setShowList] = useState(true); // Default open on desktop
    const [voteStatus, setVoteStatus] = useState<string | null>(null);
    const [isVoting, setIsVoting] = useState(false);
    const [votingCooldowns, setVotingCooldowns] = useState<Record<string, number>>({});
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [restaurantsData, votesData] = await Promise.all([
                    fetchRestaurants(),
                    fetchVotes()
                ]);
                const merged = mergeRestaurantsWithVotes(restaurantsData, votesData);
                setRestaurants(merged);
            } catch (error) {
                console.error("Failed to load data:", error);
            }
        };

        loadData();
        // Poll for updates every 30 seconds
        const interval = setInterval(loadData, 30000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            if (mobile) setShowList(false);
            else setShowList(true);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleSendLight = useCallback(async (e: React.MouseEvent, restaurantId: string) => {
        e.stopPropagation();

        // Check cooldown
        const now = Date.now();
        if (votingCooldowns[restaurantId] && now < votingCooldowns[restaurantId]) {
            const remaining = Math.ceil((votingCooldowns[restaurantId] - now) / 1000);
            setVoteStatus(`⏳ 請等待 ${remaining} 秒後再投票`);
            setTimeout(() => setVoteStatus(null), 2000);
            return;
        }

        if (isVoting) return;
        setIsVoting(true);

        // Find restaurant and marker position
        const restaurant = restaurants.find(r => r.id === restaurantId);
        if (!restaurant) return;

        // Get marker element position (approximate - using map calculation)
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        const start = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };

        // Calculate approximate marker position on screen
        // This is a rough estimate - ideally we'd use Leaflet's latLngToContainerPoint
        const end = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

        const id = Date.now();
        setFireflies(prev => [...prev, { id, start, end }]);

        // Optimistic update
        setRestaurants(prev => prev.map(r =>
            r.id === restaurantId ? { ...r, voteCount: (r.voteCount || 0) + 1 } : r
        ));

        // Submit the vote
        const success = await submitVote(restaurantId); // Changed from restaurant.name to restaurantId
        if (success) {
            setVoteStatus('✨ 投票成功！');

            // Set cooldown (3 seconds)
            setVotingCooldowns(prev => ({
                ...prev,
                [restaurantId]: now + 3000
            }));

            // Refresh data to show updated vote count
            setTimeout(async () => {
                const restaurantsData = await fetchRestaurants();
                const votesData = await fetchVotes();
                const merged = mergeRestaurantsWithVotes(restaurantsData, votesData);
                setRestaurants(merged);
            }, 1000);
        } else {
            setVoteStatus('❌ 投票失敗，請稍後再試');
            // Revert optimistic update if submission fails
            setRestaurants(prev => prev.map(r =>
                r.id === restaurantId ? { ...r, voteCount: Math.max(0, (r.voteCount || 0) - 1) } : r
            ));
        }

        setTimeout(() => setVoteStatus(null), 3000);
        setIsVoting(false);
    }, [restaurants, isVoting, votingCooldowns]); // Added dependencies

    const handleRestaurantClick = useCallback((id: string) => {
        setSelectedId(id);
        if (isMobile) setShowList(false);
    }, [isMobile]);

    return (
        <div className="relative w-full h-screen bg-earth-900 flex">
            {/* Fireflies Layer */}
            {fireflies.map(f => (
                <Firefly
                    key={f.id}
                    start={f.start}
                    end={f.end}
                    onComplete={() => setFireflies(prev => prev.filter(firefly => firefly.id !== f.id))}
                />
            ))}

            {/* Sidebar List View - Mobile Overlay / Desktop Sidebar */}
            <AnimatePresence>
                {showList && (
                    <>
                        {/* Static backdrop blur layer - always in position */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed md:absolute left-0 top-0 bottom-0 w-full md:w-80 z-[1499] pointer-events-none"
                        >
                            <div className="w-full h-full backdrop-blur-xl backdrop-saturate-150" />
                        </motion.div>

                        {/* Sliding sidebar content */}
                        <motion.div
                            initial={{ x: -320, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -320, opacity: 0 }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed md:absolute left-0 top-0 bottom-0 w-full md:w-80 z-[1500] shadow-2xl"
                            style={{ overflow: 'hidden' }}
                        >
                            {/* Sidebar background and content */}
                            <div
                                className="w-full h-full bg-[#1C1917]/95 border-r border-sunlight-500/20 relative"
                                style={{ overflow: 'hidden' }}
                            >
                                {/* Noise Texture Overlay */}
                                <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

                                {/* Scroll container with performance optimizations */}
                                <div
                                    className="h-full overflow-y-auto relative z-10"
                                    style={{
                                        willChange: 'scroll-position',
                                        transform: 'translateZ(0)',
                                        WebkitOverflowScrolling: 'touch'
                                    }}
                                >
                                    <div className="p-6 pt-20 md:pt-24">
                                        <h2 className="text-3xl font-serif text-white mb-8 drop-shadow-lg tracking-wide border-b border-white/10 pb-4 flex items-baseline justify-between">
                                            <span>探索美食</span>
                                            <span className="text-xs font-sans text-sunlight-400 tracking-[0.2em] uppercase opacity-90 font-medium">Discover Fenglin</span>
                                        </h2>
                                        <div className="space-y-4 pb-24 md:pb-0">
                                            {restaurants.map((restaurant, index) => (
                                                <SidebarItem
                                                    key={restaurant.id}
                                                    restaurant={restaurant}
                                                    isSelected={selectedId === restaurant.id}
                                                    onClick={() => handleRestaurantClick(restaurant.id)}
                                                    index={index}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Map Container */}
            <div className="flex-1 relative h-full">
                <div className="absolute inset-0 z-0">
                    {/* @ts-ignore */}
                    <MapContainer
                        center={[23.7445, 121.4500]}
                        zoom={14}
                        scrollWheelZoom={true}
                        style={{ height: '100%', width: '100%', background: '#2c2824' }}
                        className="w-full h-full z-0"
                        zoomControl={false}
                    >
                        {/* @ts-ignore */}
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        />

                        <MapController selectedId={selectedId} restaurants={restaurants} />

                        {restaurants.map((restaurant) => {
                            // Calculate rank (top 3)
                            const sorted = [...restaurants].sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0));
                            const rank = sorted.findIndex(r => r.id === restaurant.id) + 1;
                            const isTop3 = rank <= 3 && (restaurant.voteCount || 0) > 0;

                            return (
                                <MapMarker
                                    key={restaurant.id}
                                    restaurant={restaurant}
                                    isTop3={isTop3}
                                    rank={rank}
                                    onClick={() => handleRestaurantClick(restaurant.id)}
                                />
                            );
                        })}
                    </MapContainer>
                </div>
            </div>

            {/* Mobile/Desktop List Toggle - Mobile First */}
            <button
                onClick={() => setShowList(!showList)}
                className="fixed bottom-20 left-4 z-[1600] bg-white/10 backdrop-blur-xl text-white rounded-full shadow-[0_0_20px_rgba(0,0,0,0.3)] border border-white/20 hover:bg-white/20 hover:scale-105 transition-all active:scale-95 flex items-center justify-center group hover:border-sunlight-500/30 hover:shadow-[0_0_20px_rgba(232,197,71,0.2)]"
                style={{ width: '56px', height: '56px' }}
            >
                {showList ? (
                    <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                )}
            </button>

            {/* Selected Restaurant Card Overlay - Mobile Optimized */}
            <AnimatePresence>
                {selectedId && (
                    <div className="fixed bottom-0 left-0 right-0 md:absolute md:bottom-8 md:left-4 md:right-4 md:left-[22rem] md:w-96 z-[1000] md:bottom-24 pointer-events-none">
                        {restaurants.filter(r => r.id === selectedId).map(restaurant => (
                            <motion.div
                                key={restaurant.id}
                                initial={{ y: 100, opacity: 0, scale: 0.95 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                exit={{ y: 100, opacity: 0, scale: 0.95 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                className="pointer-events-auto rounded-t-3xl md:rounded-[32px] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] max-h-[80vh] md:max-h-none border border-sunlight-500/20"
                            >
                                {/* Custom Liquid Glass Card - Dark Theme */}
                                <div className="w-full h-full bg-[#1C1917]/95 backdrop-blur-2xl backdrop-saturate-150 relative overflow-y-auto">
                                    {/* Noise Texture */}
                                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

                                    <div className="relative z-10">
                                        <div className="relative h-64 md:h-56 bg-earth-900 group">
                                            {restaurant.imageURL ? (
                                                <motion.img
                                                    initial={{ scale: 1.1 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ duration: 0.5 }}
                                                    src={restaurant.imageURL}
                                                    alt={restaurant.name}
                                                    className="w-full h-full object-cover opacity-90"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-earth-900 text-earth-700">
                                                    <span className="text-6xl md:text-5xl drop-shadow-lg opacity-50">🍲</span>
                                                </div>
                                            )}
                                            {/* Refined Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/60 to-transparent" />

                                            <motion.button
                                                whileHover={{ scale: 1.1, rotate: 90 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => setSelectedId(null)}
                                                className="absolute top-4 right-4 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full text-white/80 hover:text-white flex items-center justify-center transition-all backdrop-blur-md border border-white/10 shadow-lg z-20"
                                            >
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                                </svg>
                                            </motion.button>

                                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                                                <div className="flex justify-between items-end">
                                                    <h3 className="text-3xl md:text-4xl font-bold font-serif leading-tight text-sunlight-100 drop-shadow-lg tracking-wide">
                                                        {restaurant.name}
                                                    </h3>
                                                    {restaurant.isOwnerChoice && (
                                                        <div className="flex flex-col items-center text-sunlight-400 drop-shadow-[0_0_15px_rgba(232,197,71,0.4)]">
                                                            <Star fill="currentColor" size={24} />
                                                        </div>
                                                    )}
                                                </div>
                                                <span className="text-xs font-medium text-sunlight-300 bg-sunlight-500/10 backdrop-blur-md px-3 py-1 rounded-full inline-block mt-4 border border-sunlight-500/20 tracking-[0.1em] uppercase">
                                                    {restaurant.category}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-8 pt-4 pb-24 md:pb-8">
                                            <p className="text-warmGray-300 mb-10 leading-loose text-lg font-light tracking-wide">
                                                {restaurant.description}
                                            </p>

                                            <div className="flex gap-4">
                                                <motion.a
                                                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                                                    whileTap={{ scale: 0.98 }}
                                                    href={restaurant.mapLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 bg-white/5 text-warmGray-200 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all border border-white/10 hover:border-white/20"
                                                >
                                                    <Navigation size={18} />
                                                    <span className="tracking-widest text-sm">導航</span>
                                                </motion.a>
                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="flex-[2] bg-gradient-to-r from-sunlight-600 to-sunlight-500 hover:from-sunlight-500 hover:to-sunlight-400 text-earth-900 py-4 rounded-xl font-bold shadow-[0_0_20px_rgba(232,197,71,0.2)] hover:shadow-[0_0_30px_rgba(232,197,71,0.4)] transition-all flex items-center justify-center gap-2 relative overflow-hidden group"
                                                    onClick={(e) => handleSendLight(e, restaurant.id)}
                                                >
                                                    <span className="relative z-10 flex items-center gap-2">
                                                        <span className="text-lg">✨</span>
                                                        <span className="tracking-widest">點亮</span>
                                                        <span className="text-xs opacity-60 font-normal uppercase tracking-wider ml-1">Send Light</span>
                                                    </span>
                                                    {/* Shimmer Effect */}
                                                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-0" />
                                                </motion.button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </AnimatePresence>

            {/* Vote Status Toast */}
            <AnimatePresence>
                {voteStatus && (
                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -50, opacity: 0 }}
                        className="absolute top-24 left-1/2 -translate-x-1/2 z-[2000] bg-white/95 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl border border-earth-200"
                    >
                        <p className="text-earth-900 font-medium">{voteStatus}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Title Overlay - Hidden on mobile when sidebar open, animated with sidebar on desktop */}
            <motion.div
                animate={{
                    x: showList ? (window.innerWidth >= 768 ? 320 : 0) : 0,
                    opacity: showList && window.innerWidth < 768 ? 0 : 1,
                }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="absolute top-4 left-4 md:top-6 md:left-6 z-[1600] pointer-events-none"
            >
                <h1 className="text-3xl md:text-4xl lg:text-6xl font-serif text-white drop-shadow-lg tracking-wider">
                    鳳林食光
                </h1>
                <p className="text-white/80 text-sm md:text-lg mt-1 md:mt-2 font-light tracking-widest">
                    Lighting Up Fenglin
                </p>
            </motion.div>
        </div>
    );
}
