// Single configuration object for route-triggered Welcome & Course popups.
export const popupConfig = {
  homeDelayMs: 1200,
  courseDelayMs: 4000,
  courseScrollRatio: 0.5,
  cooldownMs: 45000,
  ignoredPrefixes: ['/login', '/admin'],
  storageKeys: {
    lastShownAt: 'yantrix_popup_last_at',
    submitted: 'yantrix_popup_submitted',
    homeCount: 'yantrix_popup_home_count',
    courseCount: 'yantrix_popup_course_count',
  },
};
