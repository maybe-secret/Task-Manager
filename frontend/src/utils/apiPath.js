export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
  AUTH: {
    REGISTER: "/api/auth/register", // Register a new user (Admin or Member)
    LOGIN: "/api/auth/login", // Authenticate user & return JWT token
    GET_PROFILE: "/api/auth/profile", // Get logged-in user details
  },

  USERS: {
    GET_ALL_USERS: "/api/users", // Get all users (Admin only)
    GET_USER_BY_ID: (userId) => `/api/users/${userId}`, // Get user details by ID (Admin only)
    CREATE_USER: "/api/users", // Create a new user (Admin only)
    UPDATE_USER: (userId) => `/api/users/${userId}`, // Update user details by ID 
    DELETE_USER: (userId) => `/api/users/${userId}`, // Delete users (Admin only)
  },

  TASKS: {
    GET_DASHBOARD_DATA: "/api/tasks/dashboard-data", // Get dashboard data
    GET_USER_DASHBOARD_DATA: "/api/tasks/user-dashboard-data", // User dashboard data
    GET_ALL_TASKS: "/api/tasks/", // Admin: all & User: assigned
    GET_TASK_BY_ID: (taskId) => `/api/tasks/${taskId}`,
    CREATE_TASK: "/api/tasks/", // Admin only
    UPDATE_TASK: (taskId) => `/api/tasks/${taskId}`,
    DELETE_TASK: (taskId) => `/api/tasks/${taskId}`, // Admin only
    UPDATE_TASK_STATUS: (taskId) => `/api/tasks/${taskId}/stauts`,
    UPDATE_TODO_CHECKLIST: (taskId) => `/api/tasks/${taskId}/todo`,
  },

  REPORTS: {
    EXPORT_TASKS: "api/reports/export/tasks", // Download all files as an excel file
    EXPORT_USERS: "/api/reports/export/users", //Download user task report
  },

  IMAGE: {
    UPLOAD_IMAGE: "/api/auth/upload-image",
  }
}