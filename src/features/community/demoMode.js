// One switch for the whole app: is Community/Buddy running on made-up data?
// True when there are no Supabase keys, or when .env.local sets VITE_DEMO_MODE=true.
export const isDemoMode =
  !import.meta.env.VITE_SUPABASE_URL ||
  !import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_DEMO_MODE === 'true';

// The signed-in "student" used in demo mode. Nothing leaves the browser.
export const DEMO_USER_KEY = 'asep.demoUser';
export const DEMO_USER_ID = 'demo-you';

export function readDemoUser() {
  try {
    const raw = localStorage.getItem(DEMO_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.nickname ? parsed : null;
  } catch {
    return null;
  }
}

export function writeDemoUser(user) {
  try {
    if (user) localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(DEMO_USER_KEY);
  } catch {
    // storage blocked: demo identity just won't survive a reload
  }
}
