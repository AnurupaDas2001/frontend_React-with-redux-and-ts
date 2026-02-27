export const API_URLS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
  },

  USERS: {
    PROFILE: "/users/profile",
  },

  COURSES: {
    GET_ALL: "/courses",
    GET_BY_ID: (id: string) => `/courses/${id}`,
    CREATE: "/courses",
    UPDATE: (id: string) => `/courses/${id}`,
    DELETE: (id: string) => `/courses/${id}`,
  },

  REVIEWS: {
    BASE: (courseId: string) => `/reviews/${courseId}`,
  },
  LECTURES: {
  GET: (courseId: string) => `/lectures/${courseId}`,
},

  ENROLLMENTS: {
    ENROLL: (courseId: string) => `/enrollments/${courseId}`,
    MY_COURSES: "/enrollments/my",
  },

  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    USERS: "/admin/users",
    UPDATE_ROLE: (id: string) => `/admin/users/${id}/role`,
    DELETE_USER: (id: string) => `/admin/users/${id}`,
  },
    WISHLIST: {
    ADD: (courseId: string) => `/wishlist/${courseId}`,
    REMOVE: (courseId: string) => `/wishlist/${courseId}`,
    GET: "/wishlist",
  },
  
};