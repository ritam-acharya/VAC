const API_BASE_URL = (import.meta.env.BE_URL || "").replace(/\/$/, "");

export const apiUrl = (path) => `${API_BASE_URL}${path}`;