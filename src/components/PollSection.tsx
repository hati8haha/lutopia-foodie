import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Vote, CheckCircle, AlertCircle } from 'lucide-react';
import type { Restaurant } from '../types';
import { fetchRestaurants } from '../utils/api';
import { submitVote } from '../utils/submitVote';

export default function PollSection() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [selectedRestaurant, setSelectedRestaurant] = useState('');
    const [voterName, setVoterName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    useEffect(() => {
        async function loadRestaurants() {
            const data = await fetchRestaurants();
            setRestaurants(data);
        }
        loadRestaurants();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedRestaurant) {
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('idle');

        const success = await submitVote(selectedRestaurant, voterName);

        setIsSubmitting(false);
        setSubmitStatus(success ? 'success' : 'error');

        if (success) {
            setSelectedRestaurant('');
            setVoterName('');

            // Reset success message after 3 seconds
            setTimeout(() => {
                setSubmitStatus('idle');
            }, 3000);
        }
    };

    return (
        <section className="py-16 px-4 bg-gradient-to-br from-sunlight-50 to-nature-50">
            <div className="max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="w-20 h-20 bg-sunlight-200 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Vote className="text-sunlight-700" size={40} />
                    </div>

                    <h2 className="text-4xl font-bold text-earth-800 mb-4 text-center">你最愛的鳳林美食？</h2>
                    <p className="text-lg text-warmGray-700 mb-8 text-center max-w-xl mx-auto leading-relaxed">
                        每個人心中都有一份特別的美食清單。
                        <br />
                        分享你在鳳林最難忘的味道，讓更多人發現這些寶藏！
                    </p>

                    {/* Voting Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        className="bg-white rounded-soft p-8 shadow-lg"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        {/* Restaurant Selection */}
                        <div className="mb-6">
                            <label htmlFor="restaurant" className="block text-earth-800 font-semibold mb-3 text-lg">
                                你推薦哪間餐廳？ <span className="text-sunlight-600">*</span>
                            </label>
                            <select
                                id="restaurant"
                                value={selectedRestaurant}
                                onChange={(e) => setSelectedRestaurant(e.target.value)}
                                required
                                className="w-full px-4 py-3 border-2 border-earth-200 rounded-lg focus:border-sunlight-400 focus:outline-none transition-colors text-warmGray-800 bg-white"
                            >
                                <option value="">請選擇餐廳...</option>
                                {restaurants.map((restaurant) => (
                                    <option key={restaurant.id} value={restaurant.name}>
                                        {restaurant.name} {restaurant.isOwnerChoice ? '⭐' : ''}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Voter Name (Optional) */}
                        <div className="mb-6">
                            <label htmlFor="voterName" className="block text-earth-800 font-semibold mb-3 text-lg">
                                你的名字（選填）
                            </label>
                            <input
                                type="text"
                                id="voterName"
                                value={voterName}
                                onChange={(e) => setVoterName(e.target.value)}
                                placeholder="匿名"
                                className="w-full px-4 py-3 border-2 border-earth-200 rounded-lg focus:border-sunlight-400 focus:outline-none transition-colors text-warmGray-800"
                            />
                        </div>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            disabled={isSubmitting || !selectedRestaurant}
                            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full py-4 rounded-lg font-bold text-lg shadow-md transition-all ${isSubmitting || !selectedRestaurant
                                    ? 'bg-warmGray-300 text-warmGray-500 cursor-not-allowed'
                                    : 'bg-sunlight-500 text-white hover:bg-sunlight-600'
                                }`}
                        >
                            {isSubmitting ? '投票中...' : '送出投票'}
                        </motion.button>

                        {/* Status Messages */}
                        <AnimatePresence>
                            {submitStatus === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="mt-4 p-4 bg-nature-100 border border-nature-300 rounded-lg flex items-center gap-3 text-nature-800"
                                >
                                    <CheckCircle size={24} className="text-nature-600 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold">投票成功！</p>
                                        <p className="text-sm">感謝你的分享，結果馬上就會更新 ✨</p>
                                    </div>
                                </motion.div>
                            )}

                            {submitStatus === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-800"
                                >
                                    <AlertCircle size={24} className="text-red-600 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold">投票失敗</p>
                                        <p className="text-sm">請稍後再試，或聯繫我們</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.form>

                    <p className="text-sm text-warmGray-500 text-center mt-6">
                        投票結果會即時顯示在下方排行榜
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
