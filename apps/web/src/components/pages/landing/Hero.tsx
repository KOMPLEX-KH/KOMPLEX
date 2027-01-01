"use client";

import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";

// The picture comes from the current look: --art in themes.css.
export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-art" aria-hidden="true" />
            <div className="hero-text">
                <h1>ប្រព័ន្ធសិក្សា សម្រាប់សិស្សកម្ពុជា</h1>
                <p>យោងតាមកម្មវិធីសិក្សា ក្រសួងអប់រំ យុវជន និងកីឡា</p>
                <div className="flex gap-3 flex-wrap">
                    <Link href="/docs" className="hero-go px-7 py-4 rounded-full font-semibold transition-colors flex items-center gap-2">
                        <Play size={20} />
                        ចាប់ផ្តើមរៀន
                    </Link>
                    <a href="#features" className="hero-more px-7 py-4 rounded-full font-semibold transition-colors flex items-center gap-2">
                        <ArrowRight size={20} />
                        ស្វែងយល់បន្ថែម
                    </a>
                </div>
            </div>
        </section>
    );
}
