/**
 * Environment-specific settings (see .env.example).
 */

// Original Go Agents API (Node/Express on Render)
export const API_URL = (process.env.REACT_APP_API_URL || 'http://localhost:5000').replace(/\/$/, '');

// Go Agents is now sold and hosted on Whop (checkout, subscriptions, demo-call booking)
export const WHOP_URL = process.env.REACT_APP_WHOP_URL || 'https://go-agents.whop.site';

// Where new customers land after signing up
export const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || WHOP_URL;

/** Build a full API URL from a path that starts with "/". */
export const endpoint = (path) => `${API_URL}${path}`;
