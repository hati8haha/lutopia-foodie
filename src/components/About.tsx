import { motion } from 'framer-motion';
import { Sprout, Heart, Home } from 'lucide-react';

export default function About() {
    return (
        <section className="py-16 px-4 bg-transparent">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-bold text-sunlight-100 mb-4">關於許律烏托邦</h2>
                    <div className="w-24 h-1 bg-sunlight-500 mx-auto rounded-full shadow-[0_0_10px_rgba(232,197,71,0.5)]"></div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="text-center group"
                    >
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10 group-hover:border-sunlight-500/30 transition-colors">
                            <Sprout className="text-sunlight-400" size={32} />
                        </div>
                        <h3 className="text-xl font-semibold text-sunlight-100 mb-2">慢活哲學</h3>
                        <p className="text-warmGray-400">
                            在鳳林國際慢城，我們相信生活不必匆忙，每個當下都值得細細品味。
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-center group"
                    >
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10 group-hover:border-sunlight-500/30 transition-colors">
                            <Heart className="text-sunlight-400" size={32} />
                        </div>
                        <h3 className="text-xl font-semibold text-sunlight-100 mb-2">韌性與希望</h3>
                        <p className="text-warmGray-400">
                            如同許律走過黑暗迎向光明，每次旅程都是重新定義自我的機會。
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-center group"
                    >
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10 group-hover:border-sunlight-500/30 transition-colors">
                            <Home className="text-sunlight-400" size={32} />
                        </div>
                        <h3 className="text-xl font-semibold text-sunlight-100 mb-2">溫暖的家</h3>
                        <p className="text-warmGray-400">
                            這裡不只是民宿，更是一個讓心靈休息、重新出發的溫暖烏托邦。
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-sunlight-500/20 transition-colors"
                >
                    <p className="text-warmGray-300 leading-relaxed text-center italic font-light tracking-wide">
                        「在這個小鎮，時間慢下來了，人與人之間的距離近了。
                        <br />
                        我想與你分享那些讓我感動的味道，那些用心烹煮的溫暖。」
                        <br />
                        <span className="text-sunlight-400 font-medium mt-6 block tracking-widest">— 許律</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
