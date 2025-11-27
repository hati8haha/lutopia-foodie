import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';
import type { RestaurantWithVotes } from '../types';

interface RestaurantCardProps {
    restaurant: RestaurantWithVotes;
    showVotes?: boolean;
}

export default function RestaurantCard({ restaurant, showVotes = false }: RestaurantCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-soft shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
            {restaurant.imageURL && (
                <div className="h-48 overflow-hidden bg-earth-100">
                    <img
                        src={restaurant.imageURL}
                        alt={restaurant.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                </div>
            )}

            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-earth-800">{restaurant.name}</h3>
                    {restaurant.isOwnerChoice && (
                        <span className="px-3 py-1 bg-sunlight-100 text-sunlight-700 text-sm rounded-full font-medium">
                            許律推薦
                        </span>
                    )}
                </div>

                <p className="text-sm text-nature-600 mb-3">{restaurant.category}</p>
                <p className="text-warmGray-700 mb-4 line-clamp-3">{restaurant.description}</p>

                <div className="flex justify-between items-center">
                    {restaurant.mapLink && (
                        <a
                            href={restaurant.mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-earth-600 hover:text-earth-700 transition-colors"
                        >
                            <MapPin size={16} />
                            <span className="text-sm">地圖</span>
                            <ExternalLink size={12} />
                        </a>
                    )}

                    {showVotes && (
                        <div className="text-sm text-warmGray-600">
                            <span className="font-semibold text-sunlight-600">{restaurant.voteCount}</span> 票
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
