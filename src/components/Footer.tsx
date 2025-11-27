import { Instagram, Facebook, Link as LinkIcon } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-transparent text-warmGray-400 py-8 md:py-12 px-4 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-4 text-sunlight-100 tracking-wide">許律烏托邦</h3>
                        <p className="text-warmGray-400 leading-relaxed font-light">
                            鳳林慢城中的溫暖小站
                            <br />
                            與你分享生活的美好
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-sunlight-100 tracking-wider">聯絡資訊</h4>
                        <ul className="space-y-2 text-warmGray-400 font-light">
                            <li>花蓮縣鳳林鎮</li>
                            <li>
                                <a
                                    href="https://maps.app.goo.gl/htPPNsk9DEhfnnZD8"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-sunlight-400 transition-colors flex items-center justify-center md:justify-start gap-2"
                                >
                                    <span>📍</span> Google 地圖
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-sunlight-100 tracking-wider">追蹤我們</h4>
                        <div className="flex gap-4 justify-center md:justify-start">
                            <a
                                href="https://www.instagram.com/lutopia_settler/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-sunlight-500/20 hover:text-sunlight-400 transition-all border border-white/10 hover:border-sunlight-500/30"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="https://www.facebook.com/lueweigo/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-sunlight-500/20 hover:text-sunlight-400 transition-all border border-white/10 hover:border-sunlight-500/30"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                            <a
                                href="https://linktr.ee/luehsu"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-sunlight-500/20 hover:text-sunlight-400 transition-all border border-white/10 hover:border-sunlight-500/30"
                                aria-label="Linktree"
                            >
                                <LinkIcon size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-warmGray-500 text-xs font-light tracking-widest">
                    <p>© 2025 許律烏托邦 Lutopia. 用心推薦，慢慢品味。</p>
                </div>
            </div>
        </footer>
    );
}
