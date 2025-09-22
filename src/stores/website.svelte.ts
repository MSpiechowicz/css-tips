import { WEBSITE_PAGES } from "../constants/website";

const websiteStore = $state({
  currentPage: WEBSITE_PAGES.HOME,
  searchQuery: '',
});

export default websiteStore;