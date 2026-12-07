export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  focus: string;
  iconName: 'globe' | 'compass' | 'layers' | 'shield' | 'brain' | 'scale';
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  summary: string;
  featured?: boolean;
  coverImage: string;
  coverAlt: string;
  sampleLabel: string;
  keyTakeaways: string[];
  body: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  period: string;
  title: string;
  description: string;
  reflection: string;
}

export interface SocialPlatform {
  id: 'whatsapp' | 'telegram' | 'facebook';
  name: string;
  handle: string;
  ctaLabel: string;
  description: string;
  url: string;
}

export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const SITE_CONTENT = {
  brand: {
    name: 'SIMUL FX',
    wordmarkPrimary: 'SIMUL',
    wordmarkAccent: 'FX',
    kicker: 'Independent Forex Trader',
    tagline: 'Trade With Precision. Grow With Discipline.',
    supportingTagline: 'Understanding Markets. Mastering Discipline.',
    shortDescription:
      'Independent foreign exchange trader focused on market structure, measured risk management, and composed execution.',
    copyrightName: 'SIMUL FX',
    riskDisclaimer:
      'Forex trading involves significant financial risk and may not be suitable for everyone. Nothing on this website constitutes financial or investment advice. Past performance does not guarantee future results.',
  },

  /**
   * Personal & Editorial Media Paths
   * Replace any file path below with your own photograph stored in /public or /src/assets/images.
   */
  media: {
    heroWorkspace: '/src/assets/images/hero_trading_workspace_1796628051429.jpg',
    heroWorkspaceAlt:
      'Minimalist dark-navy trading studio overlooking a twilight city skyline with cool blue architectural lighting',
    aboutPortrait: '/src/assets/images/about_trader_silhouette_1796628052267.jpg',
    aboutPortraitAlt:
      'Atmospheric architectural silhouette in a modern glass study overlooking a midnight skyline',
    portraitPlaceholderNote:
      'Editorial studio visual · Replaceable with personal portrait in siteContent.ts',
    insightsCover: '/src/assets/images/insights_glass_architecture_1796628051870.jpg',
    insightsCoverAlt:
      'International financial district glass towers illuminated in cool cyan and navy at blue hour',
    journeyDesk: '/src/assets/images/journey_desk_detail_1796628053085.jpg',
    journeyDeskAlt:
      'Calm minimalist dark-slate trading workstation with matte hardware and indirect blue lighting',
  },

  hero: {
    eyebrow: 'Independent Forex Trader',
    headline: 'SIMUL FX',
    subheadline: 'Trade With Precision. Grow With Discipline.',
    intro:
      'A personal trading brand built on quiet preparation, structural clarity, and strict capital preservation across global currency markets.',
    primaryCta: 'About Me',
    secondaryCta: 'Connect With Me',
    focusNotes: [
      {
        label: 'Primary Market',
        value: 'Major & Cross Currency Pairs',
      },
      {
        label: 'Core Principle',
        value: 'Process Over Outcome',
      },
      {
        label: 'Operating Method',
        value: 'Structure & Risk First',
      },
    ],
  },

  about: {
    heading: 'Behind SIMUL FX',
    subtitle: 'Understanding Markets. Mastering Discipline.',
    lead:
      'SIMUL FX is an independent personal trading brand dedicated to treating foreign exchange as a craft of patience, probability, and self-governance rather than impulse.',
    blocks: [
      {
        title: 'Personal Introduction',
        content:
          'This section is structured as an editable personal profile for the founder behind SIMUL FX. Every decision in the currency markets begins away from the screen—through preparation, clear rules, and emotional neutrality. Rather than chasing noise or short-lived hype, the brand reflects a calm, methodical approach to reading global liquidity and price behavior.',
      },
      {
        title: 'Forex Trading Journey',
        content:
          'Like every serious market participant, the path began with curiosity about how global macroeconomic flows move exchange rates. Over time, trial and deliberate study replaced reactive habits with repeatable routines: logging observations, respecting invalidation levels, and accepting that inactivity is often the highest-conviction position.',
      },
      {
        title: 'Trading Philosophy',
        content:
          'Markets cannot be controlled, but exposure, sizing, and personal conduct always can. The SIMUL FX philosophy centers on asymmetrical thinking—defining maximum downside before ever considering potential reward, and letting consistency compound through disciplined execution.',
      },
      {
        title: 'Personal Approach to Financial Markets',
        content:
          'Analysis starts from higher-timeframe context to understand prevailing order flow and structural equilibrium, then narrows down to selective execution windows where liquidity and clarity align. Every session follows a written plan rather than spontaneous reaction.',
      },
      {
        title: 'Future Vision',
        content:
          'Looking ahead, SIMUL FX aims to grow as a transparent, respected independent trading identity—sharing thoughtful educational perspectives on market discipline, building meaningful professional connections, and continually refining analytical precision.',
      },
    ],
  },

  expertise: {
    heading: 'Trading Expertise',
    subtitle:
      'Six foundational pillars that guide daily preparation, analysis, and execution.',
    items: [
      {
        id: 'market-knowledge',
        number: '01',
        title: 'Forex Market Knowledge',
        summary:
          'Understanding currency session dynamics, central bank policy cycles, liquidity windows, and how macroeconomic drivers shape directional bias across major pairs.',
        focus: 'Session timing · Macro context · Liquidity behavior',
        iconName: 'globe',
      },
      {
        id: 'technical-analysis',
        number: '02',
        title: 'Technical Analysis',
        summary:
          'Reading clean price action, key inflection zones, and multi-timeframe confluence without cluttering charts with conflicting indicators.',
        focus: 'Price action · Inflection zones · Clean chart reading',
        iconName: 'compass',
      },
      {
        id: 'market-structure',
        number: '03',
        title: 'Market Structure',
        summary:
          'Mapping institutional swing highs, swing lows, range shifts, and structural breaks to separate high-probability environments from random chop.',
        focus: 'Trend alignment · Structural shifts · Range clarity',
        iconName: 'layers',
      },
      {
        id: 'risk-management',
        number: '04',
        title: 'Risk Management',
        summary:
          'Protecting capital first through fixed fractional risk sizing, predefined invalidation levels, and strict drawdown boundaries on every position.',
        focus: 'Position sizing · Capital protection · Asymmetric R:R',
        iconName: 'shield',
      },
      {
        id: 'trading-psychology',
        number: '05',
        title: 'Trading Psychology',
        summary:
          'Maintaining emotional equilibrium during both winning streaks and drawdowns—preventing hesitation, revenge execution, and overconfidence.',
        focus: 'Emotional neutrality · Self-awareness · Patience',
        iconName: 'brain',
      },
      {
        id: 'trading-discipline',
        number: '06',
        title: 'Trading Discipline',
        summary:
          'Executing only predefined setups within planned trading hours, followed by honest post-session journaling and continuous process review.',
        focus: 'Rule adherence · Trade journaling · Consistency',
        iconName: 'scale',
      },
    ] as ExpertiseItem[],
  },

  insights: {
    heading: 'Trading Insights',
    subtitle:
      'Educational perspectives on market structure, risk governance, and trader mindset. All articles below are editable sample content stored in the site data file.',
    articles: [
      {
        slug: 'why-risk-governance-outlasts-every-strategy',
        title: 'Why Risk Governance Outlasts Every Market Strategy',
        category: 'Risk Management',
        publishedDate: 'Sample Article · Editable Date',
        readTime: '4 min read',
        featured: true,
        sampleLabel: 'Sample Educational Essay · Editable in site data',
        coverImage: '/src/assets/images/insights_glass_architecture_1796628051870.jpg',
        coverAlt: 'Glass financial towers at blue hour representing structural discipline',
        summary:
          'Strategies evolve across market regimes, but strict position sizing and predefined invalidation remain the permanent foundation of longevity in currency trading.',
        keyTakeaways: [
          'Define maximum acceptable loss before evaluating any entry.',
          'Consistent risk per trade removes emotional distortion from outcomes.',
          'Capital preservation keeps you present for asymmetric market phases.',
        ],
        body: [
          {
            heading: 'Longevity Before Frequency',
            paragraphs: [
              'Most new participants focus almost exclusively on entry precision—searching for a pattern or timing signal that feels certain. Yet in foreign exchange, uncertainty is structural. Even a well-researched directional thesis will experience sequences of unfavorable outcomes.',
              'Risk governance shifts the focus from predicting individual candles to protecting the integrity of the trading account across hundreds of decisions. When downside is strictly bounded, no single session carries disproportionate weight.',
            ],
          },
          {
            heading: 'Standardizing Exposure',
            paragraphs: [
              'Treating position size as a variable tied to stop distance rather than conviction prevents oversized mistakes during volatile sessions. A clean framework asks one question before execution: if this structural level fails, is the resulting loss entirely routine?',
              'Note: This essay is provided as editable sample educational content. Replace the title, date, and body text in src/data/siteContent.ts with your own genuine market notes.',
            ],
          },
        ],
      },
      {
        slug: 'reading-multi-timeframe-market-structure',
        title: 'Reading Multi-Timeframe Market Structure Without Clutter',
        category: 'Market Structure',
        publishedDate: 'Sample Article · Editable Date',
        readTime: '5 min read',
        sampleLabel: 'Sample Educational Essay · Editable in site data',
        coverImage: '/src/assets/images/journey_desk_detail_1796628053085.jpg',
        coverAlt: 'Minimalist dark trading desk focused on clean structural analysis',
        summary:
          'How separating higher-timeframe narrative from lower-timeframe execution reduces chart noise and helps align trades with prevailing order flow.',
        keyTakeaways: [
          'Higher timeframes establish narrative and major liquidity zones.',
          'Lower timeframes refine entry location without overriding macro context.',
          'Fewer chart indicators often produce clearer structural decisions.',
        ],
        body: [
          {
            heading: 'Context First, Execution Second',
            paragraphs: [
              'Confusion often arises when a trader treats every short-term fluctuation with equal importance. A sharp 15-minute expansion may appear dramatic in isolation while sitting inside a routine higher-timeframe retracement.',
              'By mapping weekly and daily swing points first, execution timeframes become a tool for timing rather than guessing direction.',
            ],
          },
          {
            heading: 'Waiting for Alignment',
            paragraphs: [
              'Clarity comes from knowing when the chart has nothing to offer. When higher and lower structures conflict, stepping aside preserves both mental energy and capital.',
              'Note: This article is editable sample educational material intended for customization by the site owner.',
            ],
          },
        ],
      },
      {
        slug: 'quiet-discipline-and-the-post-session-journal',
        title: 'Quiet Discipline and the Role of Post-Session Review',
        category: 'Trading Psychology',
        publishedDate: 'Sample Article · Editable Date',
        readTime: '3 min read',
        sampleLabel: 'Sample Educational Essay · Editable in site data',
        coverImage: '/src/assets/images/hero_trading_workspace_1796628051429.jpg',
        coverAlt: 'Quiet glass trading studio overlooking twilight city skyline',
        summary:
          'Why meaningful improvement happens after the session closes—through objective review of rule adherence rather than emotional attachment to short-term results.',
        keyTakeaways: [
          'Separate execution quality from short-term P&L outcomes.',
          'Document emotional state alongside technical chart conditions.',
          'Build repeatable pre-session and post-session checklists.',
        ],
        body: [
          {
            heading: 'Measuring Process Integrity',
            paragraphs: [
              'A trade can follow every rule in a trading plan and still result in a controlled loss. Conversely, an impulsive entry can occasionally finish positive. Without an objective journal, the market reinforces bad habits and punishes good ones.',
              'Reviewing each session purely on rule compliance creates steady, measurable progress over time.',
            ],
          },
          {
            heading: 'Closing the Loop',
            paragraphs: [
              'Writing brief, factual observations after stepping away from the desk turns daily screen time into structured experience.',
              'Note: Replace this sample educational article anytime via src/data/siteContent.ts.',
            ],
          },
        ],
      },
    ] as InsightArticle[],
  },

  journey: {
    heading: 'Trading Journey',
    subtitle:
      'Key developmental milestones and guiding principles. All timeline entries are structured as editable placeholders for authentic personal history.',
    milestones: [
      {
        id: 'phase-1',
        phase: 'Phase 01',
        period: 'Editable Milestone · Foundation',
        title: 'Discovering Currency Markets & Core Mechanics',
        description:
          'Initial immersion into how global foreign exchange operates—studying currency pairs, pip mechanics, trading sessions, and the influence of macroeconomic releases.',
        reflection:
          'Lesson learned: Markets reward patient observation far more than constant participation.',
      },
      {
        id: 'phase-2',
        phase: 'Phase 02',
        period: 'Editable Milestone · Structure',
        title: 'Transitioning From Indicators to Pure Market Structure',
        description:
          'Removing redundant chart overlays to concentrate on price behavior, higher-timeframe directional bias, liquidity zones, and clean structural transitions.',
        reflection:
          'Lesson learned: Simplicity on the chart brings clarity to decision-making.',
      },
      {
        id: 'phase-3',
        phase: 'Phase 03',
        period: 'Editable Milestone · Governance',
        title: 'Formalizing Risk Rules & Psychological Routines',
        description:
          'Establishing strict position-sizing formulas, fixed daily risk limits, and structured pre-market checklists to eliminate impulsive execution.',
        reflection:
          'Lesson learned: Protecting capital is the primary responsibility of every session.',
      },
      {
        id: 'phase-4',
        phase: 'Phase 04',
        period: 'Editable Milestone · Identity',
        title: 'Building the SIMUL FX Personal Brand',
        description:
          'Consolidating a disciplined trading identity centered on professionalism, transparency, continuous refinement, and thoughtful connections within the trading community.',
        reflection:
          'Ongoing focus: Precision in analysis, restraint in execution, consistency over time.',
      },
    ] as JourneyMilestone[],
    workspaceGallery: [
      {
        id: 'ws-1',
        title: 'Primary Market Study Environment',
        caption: 'Focused multi-screen layout configured for clean higher-timeframe context.',
        image: '/src/assets/images/hero_trading_workspace_1796628051429.jpg',
        alt: 'SIMUL FX primary dark blue trading workspace environment',
      },
      {
        id: 'ws-2',
        title: 'Minimalist Execution & Review Desk',
        caption: 'Distraction-free desk setup dedicated to session planning and post-trade notes.',
        image: '/src/assets/images/journey_desk_detail_1796628053085.jpg',
        alt: 'Minimalist dark slate execution desk with notebook and keyboard',
      },
    ],
  },

  contact: {
    heading: "Let's Connect",
    subtitle:
      'For collaborations, professional inquiries and conversations, feel free to connect.',
    note: 'Direct communication happens exclusively through the verified official channels below.',
    platforms: [
      {
        id: 'whatsapp',
        name: 'WhatsApp',
        handle: '+880 1609-784540',
        ctaLabel: 'Contact on WhatsApp',
        description: 'Direct professional inquiries and one-on-one conversations.',
        url: 'https://wa.me/8801609784540',
      },
      {
        id: 'telegram',
        name: 'Telegram',
        handle: '@xsshimul99',
        ctaLabel: 'Connect on Telegram',
        description: 'Fast messaging, trading discussions, and community updates.',
        url: 'https://t.me/xsshimul99',
      },
      {
        id: 'facebook',
        name: 'Facebook',
        handle: 'fb.com/xssimul99',
        ctaLabel: 'Visit Facebook',
        description: 'Follow personal brand updates and public posts.',
        url: 'https://www.facebook.com/xssimul99',
      },
    ] as SocialPlatform[],
  },

  faq: {
    heading: 'Frequently Asked Questions',
    subtitle:
      'Clarity on how SIMUL FX approaches currency markets, risk governance, and the principles behind this personal brand.',
    items: [
      {
        id: 'methodology-approach',
        topic: 'Methodology',
        question: 'How does SIMUL FX analyze the Forex market?',
        answer:
          'Analysis begins with higher-timeframe market structure to understand directional context, key inflection levels, and session liquidity. Rather than relying on crowded indicators, decisions focus on clean price behavior, structural alignment, and waiting patiently for clear risk-to-reward conditions.',
      },
      {
        id: 'risk-before-entry',
        topic: 'Risk Governance',
        question: 'Why does risk management take priority over entry setups?',
        answer:
          'No individual trade outcome is guaranteed in financial markets. By defining maximum acceptable downside and calculating consistent position sizing before entering any position, capital preservation remains protected through both favorable and challenging market phases.',
      },
      {
        id: 'brand-scope',
        topic: 'Brand Philosophy',
        question: 'Does SIMUL FX sell trading signals or offer investment advice?',
        answer:
          'No. SIMUL FX is strictly an independent personal trading brand—not a signal provider, broker, or investment advisory service. All published essays and commentary are educational reflections on market structure and discipline, and should never be interpreted as financial advice.',
      },
      {
        id: 'trading-discipline',
        topic: 'Mindset',
        question: 'What defines "Trade With Precision. Grow With Discipline."?',
        answer:
          'Precision means preparing before the session opens, executing only when predefined criteria align, and respecting invalidation levels without hesitation. Discipline means stepping away when conditions are unclear and reviewing every session objectively through structured journaling.',
      },
      {
        id: 'how-to-connect',
        topic: 'Inquiries',
        question: 'How can someone reach out for collaborations or discussions?',
        answer:
          'All professional inquiries, collaborations, and market conversations are handled directly through the official WhatsApp, Telegram, and Facebook links listed in the Contact section.',
      },
    ] as FaqItem[],
  },
};
