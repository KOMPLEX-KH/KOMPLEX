'use client';

import { useEffect, useState } from 'react';
import type { Grade } from '@core-types/api-types/curriculum';
import { feedCurriculumsService } from '@/services';

/**
 * The list of grades, subjects, lessons and topics: the copy kept in this browser, else a fresh one.
 * It starts empty so the server and the first paint in the browser agree.
 */
export function useCurriculum() {
    const [curriculum, setCurriculum] = useState<Grade[]>([]);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let left = false;
        const load = async () => {
            try {
                const stored = localStorage.getItem('curriculum');
                const grades: Grade[] = stored ? JSON.parse(stored) : (await feedCurriculumsService.getCurriculum()).data;
                if (!stored) localStorage.setItem('curriculum', JSON.stringify(grades));
                if (!left) setCurriculum(grades);
            } catch (error) {
                console.error('Error fetching curriculum:', error);
                if (!left) setFailed(true);
            }
        };
        load();
        return () => { left = true; };
    }, []);

    return { curriculum, failed };
}
