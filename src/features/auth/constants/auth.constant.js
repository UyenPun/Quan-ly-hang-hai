export const AUTH_PORTAL = {
  VTS: 'vts',
  PILOT: 'pilot',
  AGENT: 'agent'
}

export const DEFAULT_AUTH_PORTAL = AUTH_PORTAL.VTS

export const AUTH_PORTALS = [
  {
    id: AUTH_PORTAL.VTS,
    labelKey: 'auth.portals.vts',
    fallbackLabel: 'Đài VTS',
    targetTab: 'map'
  },
  {
    id: AUTH_PORTAL.PILOT,
    labelKey: 'auth.portals.pilot',
    fallbackLabel: 'Hoa tiêu',
    targetTab: 'map'
  },
  {
    id: AUTH_PORTAL.AGENT,
    labelKey: 'auth.portals.agent',
    fallbackLabel: 'Đại lý',
    targetTab: 'cargo'
  }
]

export const AUTH_PORTAL_TARGET_MAP = {
  [AUTH_PORTAL.VTS]: 'map',
  [AUTH_PORTAL.PILOT]: 'pilot',
  [AUTH_PORTAL.AGENT]: 'cargo'
}

export const PUBLIC_TABS = ['intro', 'login', 'design-system']

export const TAB_PATH_MAP = {
  intro: '/',
  login: '/login',
  'design-system': '/design-system',
  map: '/dashboard',
  pilot: '/pilot',
  twin3d: '/twin3d',
  cargo: '/cargo',
  fleet: '/fleet',
  voyage: '/voyage',
  berths: '/berths',
  crew: '/crew',
  bunker: '/bunker',
  settings: '/settings'
}

export const PATH_TAB_MAP = Object.fromEntries(
  Object.entries(TAB_PATH_MAP).map(([tabId, routePath]) => [routePath, tabId])
)

export const isTabPublic = (tabId) => PUBLIC_TABS.includes(tabId)

export const getTabPath = (tabId) => TAB_PATH_MAP[tabId] || '/'

export const resolveTabFromLocation = (pathname = '/', hash = '') => {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/'
  if (hash === '#login') return 'login'
  return PATH_TAB_MAP[cleanPath] || 'intro'
}
