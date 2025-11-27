import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp } from 'lucide-react';
import type { RestaurantWithVotes } from '../types';
import { fetchRestaurants, fetchVotes, mergeRestaurantsWithVotes } from '../utils/api';

export default function PollResults() {
    const [topRestaurants, setTopRestaurants] = useState<RestaurantWithVotes[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const [restaurantData, voteData] = await Promise.all([
                    fetchRestaurants(),
                    fetchVotes(),
                ]);
                const merged = mergeRestaurantsWithVotes(restaurantData, voteData);
                // Sort by vote count and take top 5
                const sorted = merged
                    .filter(r => r.voteCount > 0)
                    .sort((a, b) => b.voteCount - a.voteCount)
                    .slice(0, 5);
                setTopRestaurants(sorted);
            } catch (error) {
                console.error('Failed to load poll results:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    if (loading) {
        return (
            <section className="py-16 px-4 bg-[#1C1917]">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-warmGray-400 animate-pulse">載入投票結果中...</p>
                </div>
            </section>
        );
    }

    if (topRestaurants.length === 0) {
        return (
            <section className="py-16 px-4 bg-[#1C1917]">
                <div className="max-w-4xl mx-auto text-center">
                    <TrendingUp className="mx-auto text-warmGray-600 mb-4" size={48} />
                    <p className="text-warmGray-500">還沒有投票結果，快來投下第一票！</p>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 px-4 relative overflow-hidden">
            {/* Ambient Background Glow - Softer & Warmer */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-100/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-100/5 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center justify-center p-4 mb-6 rounded-full bg-gradient-to-b from-white/5 to-transparent border border-white/10 shadow-[0_0_40px_rgba(255,237,213,0.1)]">
                        <Trophy className="text-orange-200/80" size={32} strokeWidth={1.5} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif text-orange-50/90 mb-4 tracking-wide font-light">
                        美好食光排行
                    </h2>
                    <p className="text-stone-400 font-light tracking-widest text-sm md:text-base">
                        Sharing the warmth of Fenglin
                    </p>
                </motion.div>

                <div className="space-y-6">
                    {topRestaurants.map((restaurant, index) => (
                        <motion.div
                            key={restaurant.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.8, ease: "easeOut" }}
                            className="group relative"
                        >
                            {/* Soft Card Background */}
                            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/[0.02] rounded-full blur-xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" />

                            <div className="relative bg-stone-900/40 backdrop-blur-md rounded-3xl p-6 border border-white/5 hover:border-orange-200/20 transition-all duration-500 group-hover:bg-stone-800/40 flex items-center gap-6 md:gap-8">
                                {/* Ranking Number - Soft Light */}
                                <div className={`
                                    w-12 h-12 rounded-full flex items-center justify-center font-serif text-xl transition-all duration-500
                                    ${index === 0 ? 'bg-orange-100/10 text-orange-100 shadow-[0_0_20px_rgba(255,237,213,0.2)]' : ''}
                                    ${index === 1 ? 'bg-stone-200/10 text-stone-200 shadow-[0_0_20px_rgba(231,229,228,0.1)]' : ''}
                                    ${index === 2 ? 'bg-amber-700/10 text-amber-200/80 shadow-[0_0_20px_rgba(251,191,36,0.1)]' : ''}
                                    ${index > 2 ? 'text-stone-600 font-light' : ''}
                                `}>
                                    {index + 1}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h3 className="text-xl font-medium text-stone-200 mb-2 group-hover:text-orange-100 transition-colors duration-300 font-serif tracking-wide truncate">
                                        {restaurant.name}
                                    </h3>
                                    <p className="text-sm text-stone-500 font-light tracking-wider group-hover:text-stone-400 transition-colors">
                                        {restaurant.category}
                                    </p>
                                </div>

                                {/* Vote Count - Gentle Glow */}
                                <div className="text-right px-4">
                                    <div className="text-2xl font-light text-orange-100/90 group-hover:text-orange-50 transition-colors duration-300 flex items-center gap-2 justify-end">
                                        {restaurant.voteCount}
                                        <span className="text-xs text-stone-600 font-normal uppercase tracking-widest mt-1">Lights</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
