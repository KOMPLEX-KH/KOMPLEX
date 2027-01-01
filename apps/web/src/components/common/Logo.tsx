'use client';

import { useState } from "react";
import BetaDialog from "./BetaDialog";
import { MARKS } from "./mark";

interface LogoProps {
    isVertical?: boolean,
    size?: "xl" | "lg" | "md" | "sm",
    isLoading?: boolean,
    showText?: boolean,
    showBeta?: boolean
}

const SIZES = {
    sm: { mark: 'w-5 h-5', text: 'text-lg', gap: 'gap-1.5' },
    md: { mark: 'w-7 h-7', text: 'text-2xl', gap: 'gap-2' },
    lg: { mark: 'w-9 h-9', text: 'text-3xl', gap: 'gap-3' },
    xl: { mark: 'lg:w-24 lg:h-24 w-16 h-16', text: 'lg:text-[70px] text-[40px]', gap: 'gap-3' },
};

export const Mark = ({ className = '' }: { className?: string }) => (
    <span className={`mark inline-block shrink-0 ${className}`} dangerouslySetInnerHTML={{ __html: MARKS }} />
);

export const Logo = ({ isVertical = false, size = "md", isLoading = false, showText = true, showBeta = true }: LogoProps) => {
    const [isBetaDialogOpen, setIsBetaDialogOpen] = useState(false);
    const { mark, text, gap } = SIZES[size];

    return (
        <>
            <div className={`flex relative items-center justify-center ${gap} ${isVertical ? 'flex-col' : 'flex-row'} ${isLoading ? 'opacity-70 animate-pulse' : ''}`}>
                {showBeta && (
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            setIsBetaDialogOpen(true)
                        }}
                        className={`beta absolute flex items-center gap-1 ${isVertical ? '-top-4 right-0' : ' top-[6px] -right-14'} py-0.5 px-2 text-indigo-600 bg-indigo-500/10 border border-indigo-500 rounded-full hover:bg-indigo-500/20 transition-colors cursor-pointer dark:text-indigo-400 dark:border-indigo-800`}
                    >
                        <span className="text-xs font-bold">Beta</span>
                    </button>
                )}
                <Mark className={mark} />
                {showText && (
                    <div className={`wordmark ${text} font-extrabold tracking-tight`}>
                        <span className="text-indigo-600 dark:text-indigo-400">KOM</span>
                        <span className="text-zinc-900 dark:text-white">PLEX</span>
                    </div>
                )}
            </div>

            <BetaDialog isBetaDialogOpen={isBetaDialogOpen} setIsBetaDialogOpen={setIsBetaDialogOpen} />
        </>
    );
};
