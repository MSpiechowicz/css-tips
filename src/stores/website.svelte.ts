import { WEBSITE_PAGES } from "../constants/website";

const websiteStore = $state({
  currentPage: WEBSITE_PAGES.HOME,
  searchQuery: '',
  currentArticle: null as null | {
    title: string;
    description?: string;
    content?: string;
    tags?: string[];
    createdAt?: string;
    updatedAt?: string;
    html: string;
    css: string;
  },
});

export default websiteStore;
