/// <reference types="vite/client" />

// Static content imports for pages
import aboutData from '../content/pages/about.json';
import homeData from '../content/pages/home.json';
import siteData from '../content/settings/site.json';
import prioritiesData from '../content/settings/priorities.json';

export const getAboutContent = () => aboutData;
export const getHomeContent = () => homeData;
export const getSiteSettings = () => siteData;
export const getPriorities = () => prioritiesData;
