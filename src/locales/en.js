export default {
  common: {
    themeLight: 'Light',
    themeDark: 'Dark',
    themeLightTitle: 'Switch to Light theme',
    themeDarkTitle: 'Switch to Dark theme',
    langAria: 'Language',
    gitHubRepo: 'GitHub Repository',
    footer: {
      live: 'Live (42ms)',
      station: 'Control Station:',
      stationName: 'Vung Tau Station (10°20\'N 107°04\'E)',
      sync: 'Synced:',
      syncAgo: '2s ago',
      vesselsOnline: 'Vessels Online:',
      coord: 'Coordinates:',
      quickSearch: 'Quick Search'
    },
    header: {
      tracking: 'Tracking:',
      weatherAlert: 'Gale Warning Scale 7 (Vung Tau)',
      weatherAlertShort: 'Gale Scale 7',
      utcTitle: 'Coordinated Universal Time (UTC)',
      officerName: 'Duty Officer',
      officerRole: 'Watch 1 (00:00 - 08:00)',
      openMenu: 'Open navigation sidebar',
      closeMenu: 'Close navigation sidebar',
      selectVesselAria: 'Select tracked vessel',
      accountMenuAria: 'Signed-in account',
      goToIntro: 'VTS Intro Page',
      switchPortal: 'Switch portal / account',
      logout: 'Sign out'
    }
  },
  nav: {
    overview: 'Overview',
    capabilities: 'Capabilities',
    features: 'Features',
    designSystem: 'Design System',
    standards: 'S-57 Standards',
    liveMap: 'Live ECDIS',
    twin3d: '3D Twin',
    more: 'More',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    navigationTitle: 'Navigation',
    preferencesTitle: 'Preferences',
    login: 'Sign in',
    enterVts: 'Enter VTS Live',
    workspace: 'Open Workspace'
  },
  hero: {
    kicker: 'SEAPULSE VTS · NATIONAL MARITIME TRAFFIC SERVICE',
    kickerNum: '01',
    kickerText: 'NATIONAL MARITIME VTS SYSTEM',
    titleLine1: 'From raw AIS telemetry to full,',
    titleLine2: 'safe & seamless fairway control',
    desc: 'Next-generation VTS platform engineered to digitize ECDIS electronic charts, coordinate vessel berthing, and deliver proactive collision detection across Vung Tau - Thi Vai - Saigon waterways.',
    exploreBtn: 'Explore Waypoints',
    vtsLiveBtn: 'Open VTS Live Center',
    cmdCopy: '$ vts connect --freq 161.975MHz',
    metric1Val: '100%',
    metric1Label: 'Fairway coverage',
    metric2Val: '< 3s',
    metric2Label: 'AIS update latency',
    metric3Val: 'S-57/S-63',
    metric3Label: 'International chart standards'
  },
  capabilities: {
    kickerNum: '03',
    kickerText: 'CORE ORBIT CAPABILITIES',
    title: 'One platform, multiple capabilities operating as a single unit.',
    desc: 'Every voyage requires real-time AIS telemetry, ENC digital charts, coastal radar, and vessel piloting to mesh seamlessly together. Subsystems integrate into a unified workflow, synchronized every second to eliminate blind spots across navigation channels.',
    quoteText: '“On narrow maritime fairways, a 0.1 nautical mile discrepancy or a 30-second delayed decision can cost an entire vessel. Sub-second accuracy is a matter of life.”',
    quoteAuthor: 'Watch Commander, Vung Tau VTS Station',
    hubTag: 'VTS SYSTEM',
    hubLabel: 'Safe fairway traffic control',
    cards: {
      web: {
        title: 'Web Software',
        desc: 'Real-time operations management, ECDIS digital chart interface, VTS telemetry server, and pilot dispatch portal.'
      },
      ais: {
        title: 'Positioning & Embedded',
        desc: 'AIS 161.975MHz transceiver, NMEA telegram decoder drivers, coastal radar tracking, and drift compensation algorithms.'
      },
      port: {
        title: 'Berths & Pilots',
        desc: 'Fairway navigation principles, Cat Lai - Cai Mep berth management, tugboat dispatch, and optimized cargo operations.'
      },
      safety: {
        title: 'Testing & Dossiers',
        desc: 'CPA/TCPA anti-collision trials, tropical depression zoning, maritime safety acceptance, and departure clearance.'
      }
    }
  },
  features: {
    kickerNum: '04',
    kickerText: 'VTS TRAFFIC DISPATCH',
    title: '3 tasks VTS watch officers perform the most',
    desc: 'High-efficiency operational tools tailored specifically for VTS watch officers, maritime pilots, and fairway coordinators.',
    card1: {
      title: 'Route dispatch like a pilot',
      desc: 'Pre-configured fairway scenarios for high-water, ebb tide, and storm season for direct pilot selection.',
      planLabel: 'Plan:',
      scenarioStorm: 'Storm Season',
      noteA: 'Scenario A: High Tide Vung Tau - Cat Lai (Priority SOG > 12 kn)',
      noteB: 'Scenario B: Ebb Tide Soai Rap (Draft constraint < 11m)',
      noteStorm: 'Storm Scenario: Departure ban at Pilot Buoy 0, anchor at Ganh Rai Bay'
    },
    card2: {
      title: 'Collision & CPA inspection',
      desc: 'Continuous radar sweep from 375m to 10 nautical miles generating proactive alerts. Officers simply execute tactical orders.',
      colWarning: 'FAIRWAY WARNING',
      colLevel: 'LEVEL',
      cpaWarning: 'CPA < 0.2 NM: Ever Given',
      urgent: 'Urgent',
      speedWarning: 'Speeding in Thi Vai narrows',
      warning: 'Warning',
      pilotLate: 'Delayed pilot boarding Buoy 0',
      waiting: 'Waiting'
    },
    card3: {
      title: 'Pilot Mobile App',
      badge: 'BETA',
      desc: 'Interactive mobile frame prototype. Designed for pilots operating aboard tugboats and pilot cutters.',
      pilotVoyage: 'Pilot Voyage',
      vessel1Sub: 'Berth B1 · 14 Knots',
      vessel2Sub: 'Buoy 0 · Channel Anchored'
    }
  },
  standards: {
    kickerNum: '06',
    kickerText: 'INTERNATIONAL TECHNICAL STANDARDS',
    title: 'Comprehensive compliance with IHO & IEC specifications',
    desc: 'SeaPulse VTS is architected in rigorous compliance with International Hydrographic Organization (IHO) and IALA standards for coastal VTS and ECDIS charting.',
    s57: {
      name: 'ENC Digital Chart Standard',
      info: 'Standardized vector format storing fairway depths, navigation aids, hazards, and national shipping channels.'
    },
    s63: {
      name: 'Security & Key Authentication',
      info: 'Encrypted chart telemetry preventing coordinate spoofing, OEM digital rights management, and real-time signature verification.'
    },
    iec: {
      name: 'ECDIS Symbology & Display',
      info: 'Standardized colors, day/night presentation contrasts, and AIS vessel symbology on radar displays.'
    },
    iala: {
      name: 'Coastal VTS Station Operation',
      info: 'Regulatory framework for vessel traffic management, narrow-channel navigation assistance, and CPA/TCPA early warning.'
    }
  },
  cta: {
    badge: 'READY FOR DEPLOYMENT',
    title: 'Start fairway monitoring watch shift',
    desc: 'Access the VTS command console for real-time vessel monitoring across Vung Tau - Saigon fairways.',
    btn: 'Open VTS Live Dashboard'
  },
  footer: {
    brandCopy: 'National Maritime VTS Traffic Management System · IHO S-57 / S-63 Compliant',
    version: 'Version v1.0.4 Maritime Pro'
  },
  sidebar: {
    collapse: 'Collapse Menu',
    dockExpand: 'Expand navigation drawer',
    dockCollapse: 'Collapse to Dock bar',
    menu: {
      intro: 'VTS Intro Page',
      map: 'Live ECDIS Map',
      pilot: 'Pilot Navigation Desk',
      twin3d: '3D Port Twin',
      fleet: 'Fleet Management',
      voyage: 'Voyage Planning',
      berths: 'Berths & Harbors',
      cargo: 'Cargo & Manifests',
      'design-system': 'Design System',
      crew: 'Crew & Watch Shifts',
      bunker: 'Bunker & Engineering',
      settings: 'System Settings'
    }
  },
  auth: {
    backToIntro: 'Back to overview',
    title: 'Sign in to system',
    portals: {
      groupLabel: 'Access portal',
      vts: 'VTS Station',
      pilot: 'Pilot',
      agent: 'Agent'
    },
    portalRoles: {
      vts: 'Regional radar monitoring',
      pilot: 'Fairway pilotage Buoy 0 – Cai Mep',
      agent: 'Cargo & manifest operations'
    },
    fields: {
      emailLabel: 'Email',
      emailPlaceholder: 'Enter email',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter password'
    },
    actions: {
      submit: 'Sign in',
      google: 'Sign in with Google',
      forgotPassword: 'Forgot password?',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      backToWorkspace: 'Go to workspace'
    },
    divider: 'or',
    footer: {
      noAccount: 'Need an account?',
      contactAdmin: 'Contact VTS admin'
    },
    errors: {
      emailRequired: 'Email is required',
      emailFormat: 'Email must include @ and a domain',
      passwordRequired: 'Password is required',
      invalidCredentials: 'Incorrect email or password'
    },
    status: {
      successRedirect: 'Signed in, opening workspace',
      redirectNotice: 'Please sign in to access "{tab}". You will be redirected automatically after signing in.',
      workspaceNotice: 'Please sign in and choose your portal (VTS Station / Pilot / Agent) to open the workspace.',
      googlePending: 'Google SSO is not connected yet: backend OAuth2 configuration is required.',
      forgotSentWithEmail: 'If {email} is registered, password reset instructions have been sent.',
      forgotPrompt: 'Cannot send reset link yet: enter your work email above first.',
      requestAccessInfo: 'Contact the VTS administrator (vts-admin@seapulse.vn) to request account access.'
    }
  },
  port3d: {
    kicker: 'SEAPULSE 3D DIGITAL TWIN',
    title: 'Cai Mep Terminal · VNS PACIFIC & STS-01',
    canvasAria: 'Interactive 3D maritime container port and vessel digital twin',
    viewsAria: '3D Camera preset views',
    loading: 'Initializing 3D scene & procedural PBR maps...',
    errorTitle: 'WebGL 3D Initialization Failed',
    hint: 'Left-drag to orbit · Scroll to zoom · Right-drag to pan · Click vessel, crane, or container to inspect',
    status: {
      running: 'Simulating',
      paused: 'Paused'
    },
    lighting: {
      dusk: 'Golden Dusk',
      daylight: 'Daylight',
      night: 'Night Watch'
    },
    renderMode: {
      pbr: 'PBR Realistic',
      cutaway: 'Hull Cutaway',
      wireframe: 'Wireframe'
    },
    views: {
      overview: 'Overview',
      vessel: 'VNS Pacific',
      crane: 'STS-01 Crane',
      quay: 'Quay & AGV',
      vts: 'VTS & Buoys',
      top: 'Top ECDIS'
    },
    controls: {
      title: '3D & Kinematics Controls',
      subtitle: '3Dviz Pro Max · Procedural PBR + Rigs',
      locked: 'Twistlock: Locked',
      unlocked: 'Twistlock: Open',
      lightingLabel: 'Lighting & Time of Day',
      renderLabel: 'Inspection Render Mode',
      cycleLabel: 'STS-01 Transfer Cycle',
      speedLabel: 'Playback Speed',
      swell: 'Sea Swell & Buoys'
    },
    inspector: {
      catalogTitle: 'Inspectable 3D Entities',
      catalogSubtitle: 'Click in 3D canvas or select an item below',
      objectsCount: 'objects'
    },
    actions: {
      play: 'Play',
      pause: 'Pause',
      reset: 'Reset',
      resetView: 'Reset View',
      focusCamera: 'Focus Camera',
      backToList: 'All Objects'
    }
  }
}
