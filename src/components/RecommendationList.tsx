import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import RestaurantCard from './RestaurantCard';
import type { RestaurantWithVotes } from '../types';
import { fetchRestaurants, fetchVotes, mergeRestaurantsWithVotes } from '../utils/api';

export default function RecommendationList() {
    const [restaurants, setRestaurants] = useState<RestaurantWithVotes[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const [restaurantData, voteData] = await Promise.all([
                    fetchRestaurants(),
                    fetchVotes(),
                ]);
                const merged = mergeRestaurantsWithVotes(restaurantData, voteData);
                // Show owner's choices first
                const sorted = merged.sort((a, b) => {
                    if (a.isOwnerChoice && !b.isOwnerChoice) return -1;
                    if (!a.isOwnerChoice && b.isOwnerChoice) return 1;
                    return 0;
                });
                setRestaurants(sorted);
            } catch (error) {
                console.error('Failed to load data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    if (loading) {
        return (
            <section className="py-16 px-4 bg-earth-50">
                <div className="max-w-6xl mx-auto text-center">
                    <p className="text-warmGray-600">載入中...</p>
                </div>
            </section>
        );
    }

    const ownerChoices = restaurants.filter(r => r.isOwnerChoice);
    const otherPlaces = restaurants.filter(r => !r.isOwnerChoice);

    return (
        <section className="py-16 px-4 bg-earth-50">
            <div className="max-w-6xl mx-auto">
                {/* Owner's Recommendations */}
                {ownerChoices.length > 0 && (
                    <div className="mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-8"
                        >
                            <h2 className="text-4xl font-bold text-earth-800 mb-4">許律精選推薦</h2>
                            <p className="text-warmGray-600 max-w-2xl mx-auto">
                                這些是我最喜歡的地方，每一家都有獨特的故事和溫度
                            </p>
                            <div className="w-24 h-1 bg-sunlight-400 mx-auto mt-4 rounded-full"></div>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {ownerChoices.map((restaurant) => (
                                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                            ))}
                        </div>
                    </div>
                )}

                {/* All Places */}
                {otherPlaces.length > 0 && (
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-8"
                        >
                            <h2 className="text-3xl font-bold text-earth-800 mb-4">更多美食選擇</h2>
                            <div className="w-24 h-1 bg-nature-400 mx-auto rounded-full"></div>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {otherPlaces.map((restaurant) => (
                                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
