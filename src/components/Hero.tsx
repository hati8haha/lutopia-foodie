import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0c0a09] via-[#1c1917] to-[#292524]">
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-10 left-10 w-64 h-64 bg-sunlight-500/30 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-earth-600/20 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-sunlight-100 mb-6 text-balance drop-shadow-lg tracking-tight">
                        鳳林美食地圖
                    </h1>
                    <p className="text-xl md:text-2xl text-sunlight-200/80 mb-4 font-serif tracking-wide">
                        許律烏托邦的慢活推薦
                    </p>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-lg text-warmGray-400 max-w-2xl mx-auto mb-8 leading-relaxed font-light"
                >
                    在花蓮鳳林這個慢城裡，每一口美食都是生活的溫度。
                    <br />
                    讓我們一起發現這個小鎮的美味故事。
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="flex items-center justify-center gap-2 text-sunlight-400"
                >
                    <Heart className="fill-current drop-shadow-[0_0_8px_rgba(232,197,71,0.5)]" size={20} />
                    <span className="text-sm font-medium tracking-widest uppercase">用心推薦，慢慢品味</span>
                </motion.div>
            </div>
        </section>
    );
}
