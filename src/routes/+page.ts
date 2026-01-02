import type { PageLoad } from './$types';

export const load: PageLoad = () => {
    return {
        // Metadata unique to the landing page
        meta: {
            title: "Kirabo Payne // Creative Developer",
            description: "Portfolio of Kirabo Payne - Creative Developer specializing in high-end digital experiences."
        }
    };
};