export const LOOKS = [
    { id: 'villa', name: 'វីឡា' },
    { id: 'sbek', name: 'ស្បែកកញ្ចក់' },
    { id: 'deco', name: 'ផ្សារធំថ្មី' },
    { id: 'angkor', name: 'អង្គរ' },
    { id: 'silk', name: 'ហូល' },
] as const;

export type Look = (typeof LOOKS)[number]['id'];
export const DEFAULT_LOOK: Look = 'villa';
