/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import Admin from './pages/Admin';
import Analytics from './pages/Analytics';
import CRMSettings from './pages/CRMSettings';
import CardBuilder from './pages/CardBuilder';
import Checkout from './pages/Checkout';
import CheckoutSuccess from './pages/CheckoutSuccess';
import ClientDetails from './pages/ClientDetails';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import MyCards from './pages/MyCards';
import MyContacts from './pages/MyContacts';
import Pricing from './pages/Pricing';
import Products from './pages/Products';
import PublicCard from './pages/PublicCard';
import Settings from './pages/Settings';
import Store from './pages/Store';
import TeamManagement from './pages/TeamManagement';
import TemplateAnalytics from './pages/TemplateAnalytics';
import TemplateEditor from './pages/TemplateEditor';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Admin": Admin,
    "Analytics": Analytics,
    "CRMSettings": CRMSettings,
    "CardBuilder": CardBuilder,
    "Checkout": Checkout,
    "CheckoutSuccess": CheckoutSuccess,
    "ClientDetails": ClientDetails,
    "Dashboard": Dashboard,
    "Home": Home,
    "MyCards": MyCards,
    "MyContacts": MyContacts,
    "Pricing": Pricing,
    "Products": Products,
    "PublicCard": PublicCard,
    "Settings": Settings,
    "Store": Store,
    "TeamManagement": TeamManagement,
    "TemplateAnalytics": TemplateAnalytics,
    "TemplateEditor": TemplateEditor,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};