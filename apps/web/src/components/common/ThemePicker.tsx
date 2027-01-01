'use client';

import { Popover, Transition } from '@headlessui/react';
import { Check, Moon, Palette, Sun } from 'lucide-react';
import { useTheme } from '@hooks/useTheme';
import { LOOKS } from '@/constants/looks';

/** The five looks and the light/dark switch. */
export function ThemeChoices() {
    const { look, setLook, theme, setTheme } = useTheme();

    return (
        <div>
            <div role="radiogroup" aria-label="រូបរាង" className="space-y-1">
                {LOOKS.map(({ id, name }) => (
                    <button
                        key={id}
                        type="button"
                        role="radio"
                        aria-checked={look === id}
                        onClick={() => setLook(id)}
                        className={`flex items-center gap-3 w-full text-left p-1.5 pr-3 rounded-xl text-sm font-semibold text-zinc-900 dark:text-white transition-colors ${look === id ? 'bg-indigo-100 dark:bg-indigo-900' : 'hover:bg-indigo-50 dark:hover:bg-indigo-900/40'}`}
                    >
                        <span data-look={id} className="look-picture w-16 h-10 rounded-lg shrink-0" />
                        <span className="flex-1">{name}</span>
                        {look === id && <Check size={18} className="text-indigo-600 dark:text-indigo-400" />}
                    </button>
                ))}
            </div>
            <div role="radiogroup" aria-label="ពន្លឺ" className="flex gap-1 mt-2 pt-2 border-t border-gray-200">
                {([['light', Sun, 'ភ្លឺ'], ['dark', Moon, 'ងងឹត']] as const).map(([id, Icon, name]) => (
                    <button
                        key={id}
                        type="button"
                        role="radio"
                        aria-checked={theme === id}
                        onClick={() => setTheme(id)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-zinc-900 dark:text-white transition-colors ${theme === id ? 'bg-indigo-100 dark:bg-indigo-900' : 'hover:bg-indigo-50 dark:hover:bg-indigo-900/40'}`}
                    >
                        <Icon size={18} /> {name}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default function ThemePicker() {
    return (
        <Popover className="relative ml-1">
            <Popover.Button
                aria-label="ប្ដូររូបរាង"
                className="theme-button flex items-center justify-center w-10 h-10 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-indigo-500/15 transition-colors"
            >
                <Palette size={20} />
            </Popover.Button>
            <Transition
                enter="transition duration-100 ease-out"
                enterFrom="scale-95 opacity-0"
                enterTo="scale-100 opacity-100"
                leave="transition duration-75 ease-out"
                leaveFrom="scale-100 opacity-100"
                leaveTo="scale-95 opacity-0"
            >
                <Popover.Panel className="theme-panel absolute right-0 mt-3 w-64 p-2 origin-top-right bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 z-50 focus:outline-none">
                    <ThemeChoices />
                </Popover.Panel>
            </Transition>
        </Popover>
    );
}
