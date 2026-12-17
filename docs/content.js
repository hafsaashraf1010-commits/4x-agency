/* =====================================================================
   4X Agency — site content + page sections
   Load after site.js:  <script src="content.js"></script>

   ✏️  EDIT CONTENT HERE. Every page reads from these lists, so a change
   here shows up everywhere (Home, Services, Courses, footer, forms…).
   Any value left as '' shows a clearly labelled "to be added" placeholder.
   ===================================================================== */
(() => {
  const S = window.SITE;

  /* =================================================================
     1. SERVICES
     ================================================================= */
  const SERVICES = [
    {
      id: 'performance-marketing',
      name: 'Performance Marketing',
      summary: 'Advertising campaigns built around measurable business goals, including full Meta Ads management on Facebook and Instagram, plus Google Ads.',
      description: 'We plan, launch and manage advertising campaigns designed to reach the right audience, generate qualified leads and improve business performance. Meta Ads management (Facebook and Instagram) is at the core of this service: we set up your ad account and pixel, choose the right campaign objective, build audiences, direct the creatives and keep testing. Alongside Meta, we run Google Ads where it fits your goals. Every campaign starts with a clear strategy and is refined using real performance data, so your budget works harder over time.',
      includes: ['Campaign strategy & funnel planning', 'Meta Ads management (Facebook & Instagram)', 'Ad account & Meta Pixel setup', 'Google Ads campaigns', 'Audience research, custom & lookalike audiences', 'Ad creative & copy direction', 'A/B testing of creatives and audiences', 'Retargeting campaigns', 'Budget management & scaling', 'Conversion tracking setup', 'Performance tracking & optimization', 'Transparent reporting'],
      tools: ['Meta Ads Manager', 'Meta Business Suite', 'Google Ads', 'Google Analytics 4', 'Google Sheets'],
      outcomes: ['Reach the people most likely to become customers', 'Generate more qualified leads and enquiries', 'See clearly what your ad spend is returning', 'Budget moved toward what performs best', 'Campaigns that keep improving through testing'],
    },
    {
      id: 'personal-branding',
      name: 'Personal Branding',
      page: 'personal-branding.html',
      summary: 'Helping entrepreneurs, professionals, founders, and individuals build a recognizable personal brand through strategic positioning and consistent digital communication.',
      description: 'We help entrepreneurs, founders, professionals and creators build a recognizable personal brand through strategic positioning and consistent digital communication. Together we define what you stand for, who you speak to and how you show up online.',
      includes: ['Personal brand strategy', 'Positioning & niche definition', 'Target audience identification', 'Content pillars & content strategy', 'Instagram & LinkedIn profile optimization', 'Storytelling & authority building', 'A consistent social media presence'],
      tools: ['Canva', 'CapCut', 'Meta Business Suite', 'Google Workspace'],
      outcomes: ['Clarity on what you stand for and who you serve', 'A brand people recognize and remember', 'Authority and credibility in your field', 'New opportunities that come to you'],
    },
    {
      id: 'digital-marketing-strategy',
      name: 'Digital Marketing Strategy',
      summary: 'A clear, practical marketing plan built from your business goals, your audience and your market, before any budget is spent.',
      description: 'We build a digital marketing strategy around what your business actually needs to achieve. We look at your goals, your audience and your competitors, choose the channels worth your time and money, and turn it all into a step-by-step plan with clear ways to measure progress.',
      includes: ['Business & marketing goal review', 'Audience & competitor research', 'Channel selection & budget guidance', 'Customer journey & funnel planning', 'Content & campaign roadmap', 'KPIs & measurement plan', 'Marketing audit of what you run today'],
      tools: ['Google Analytics 4', 'Google Sheets', 'Google Workspace', 'Meta Ads Manager'],
      outcomes: ['A clear picture of where your marketing stands', 'Priorities you can act on, in the right order', 'Money and time spent on the channels that fit your goals', 'A plan you can measure and adjust'],
    },
    {
      id: 'ecommerce-growth',
      name: 'E-commerce Growth',
      summary: 'Helping online stores attract the right customers, convert more of their visitors and grow with healthy margins.',
      description: 'We help online stores grow by working on the whole path from first click to checkout. We review how your store converts, position your products and offers, run advertising that brings the right buyers, and keep an eye on pricing and profitability so growth makes business sense.',
      includes: ['Store & conversion review', 'Product & offer positioning', 'Shopify & WooCommerce guidance', 'Paid advertising for online stores', 'Retargeting for visitors and cart abandoners', 'Landing & product page recommendations', 'Analytics & tracking setup', 'Pricing & profitability review'],
      tools: ['Shopify', 'WooCommerce', 'Meta Ads Manager', 'Google Ads', 'Google Analytics 4'],
      outcomes: ['A store that is easier to buy from', 'More of the right visitors reaching your products', 'Clear numbers on what each sale is worth to you', 'Growth that is built on profitable sales'],
    },
    {
      id: 'it-management-support',
      name: 'IT Management & Technical Support',
      summary: 'Technical support from our in-house IT developers, so your accounts, website and platforms stay secure and working while you focus on growth.',
      description: 'Marketing only works when the technology behind it works. Our in-house IT developers support our clients whenever they face a technical problem: securing business accounts, helping when an account is hacked or compromised, guiding account recovery, and troubleshooting website and platform issues. You get one team for both your growth and the technology that supports it.',
      includes: ['Account security & protection', 'Help with hacked or compromised accounts', 'Account recovery guidance & support', 'Technical troubleshooting', 'Website & platform technical issues', 'General IT support for clients'],
      tools: ['Meta Business Suite', 'Google Workspace', 'WordPress', 'Shopify'],
      outcomes: ['Business accounts that are better protected', 'A clear plan of action when something goes wrong', 'Less downtime on your website and platforms', 'One team to call for marketing and technical help'],
    },
  ];

  /* =================================================================
     2. COURSES
     ✏️  Fill in `details` once confirmed. Leave '' to show "to be announced".
     ================================================================= */
  const blankDetails = () => ({ duration: '', format: '', schedule: '', fee: '', certificate: '', instructor: '' });

  const COURSES = [
    {
      slug: 'digital-marketing',
      name: 'Digital Marketing',
      inquiry: 'Digital Marketing Course',
      tagline: 'Learn how digital marketing works in the real business world.',
      intro: 'This course teaches how digital marketing actually works inside real businesses: how to understand an audience, plan a campaign, run ads on Meta and Google, and read the results to make better decisions. It’s built around practical skills you can use for your own business, your clients or your career.',
      modules: [
        { title: 'Digital Marketing Foundations', summary: 'How digital marketing fits into a business, and how to understand the people you’re trying to reach.', topics: ['Digital Marketing Fundamentals', 'Audience Research'] },
        { title: 'Social Media Marketing', summary: 'Using social platforms to build awareness, engagement and demand for a brand.', topics: ['Social Media Marketing'] },
        { title: 'Paid Advertising', summary: 'Setting up and running advertising campaigns on Meta and Google.', topics: ['Meta Ads', 'Google Ads Fundamentals'] },
        { title: 'Campaign Strategy & Management', summary: 'Planning campaigns around business goals and managing them from launch onward.', topics: ['Campaign Strategy', 'Campaign Management'] },
        { title: 'Measuring Results', summary: 'Reading campaign data, finding what works and deciding what to improve.', topics: ['Performance Analysis'] },
        { title: 'Freelancing with Digital Marketing', summary: 'Turning your marketing skills into freelance work: getting started, building a portfolio and winning your first clients.', topics: ['Freelancing Fundamentals', 'Portfolio Building', 'Client Acquisition', 'Proposal Writing'] },
      ],
      outcomes: ['Explain how digital marketing supports business goals', 'Research and define a target audience', 'Plan a campaign from goal to launch', 'Set up campaigns on Meta Ads and Google Ads', 'Read campaign results and decide what to improve', 'Offer your marketing skills as a freelance service'],
      audience: ['Beginners starting a career in digital marketing', 'Business owners who want to market their own business', 'Students and recent graduates', 'Freelancers adding marketing to their skill set'],
      skills: ['Audience research', 'Campaign planning', 'Meta Ads', 'Google Ads', 'Social media marketing', 'Performance analysis', 'Freelancing & client acquisition'],
      details: blankDetails(),
    },
    {
      slug: 'ecommerce',
      name: 'E-commerce & Online Business',
      inquiry: 'E-commerce & Online Business Course',
      tagline: 'Understand how to build and manage an online business.',
      intro: 'This course walks through how an online business really works: choosing a business model, researching products, setting up a store, pricing for profit and winning customers. It covers Shopify and WooCommerce along with dropshipping, private label and white label models.',
      modules: [
        { title: 'E-commerce Foundations', summary: 'How online businesses work and how to find products worth selling.', topics: ['E-commerce Fundamentals', 'Product Research'] },
        { title: 'Business Models', summary: 'Comparing the main ways to source and sell products online.', topics: ['Dropshipping', 'Private Label', 'White Label'] },
        { title: 'Building Your Store', summary: 'Setting up a working online store on the two most widely used platforms.', topics: ['Shopify', 'WooCommerce', 'Store Setup'] },
        { title: 'Pricing & Profitability', summary: 'Pricing products so every sale makes sense for the business.', topics: ['Pricing & Unit Economics'] },
        { title: 'Growth', summary: 'Bringing the first customers to your store and building from there.', topics: ['Customer Acquisition'] },
      ],
      outcomes: ['Choose the right business model for your goals', 'Research and evaluate product ideas', 'Set up a store on Shopify or WooCommerce', 'Price products using unit economics', 'Plan how to attract your first customers'],
      audience: ['Aspiring e-commerce entrepreneurs', 'Sellers who want to move their business online', 'People building a side business', 'Freelancers who want to offer store setup services'],
      skills: ['Product research', 'Shopify', 'WooCommerce', 'Store setup', 'Pricing & unit economics', 'Customer acquisition'],
      details: blankDetails(),
    },
    {
      slug: 'personal-branding',
      name: 'Personal Branding',
      inquiry: 'Personal Branding Course',
      tagline: 'Build a strong and recognizable personal brand.',
      intro: 'This course shows you how to build a personal brand with purpose: finding your niche, understanding your audience, shaping your identity and story, and showing up consistently on Instagram and LinkedIn in a way that builds trust and authority.',
      modules: [
        { title: 'Positioning', summary: 'Defining what you stand for, where you fit and who you’re speaking to.', topics: ['Personal Brand Positioning', 'Finding Your Niche', 'Target Audience Research'] },
        { title: 'Identity & Story', summary: 'Shaping how your brand looks, sounds and tells its story.', topics: ['Brand Identity', 'Storytelling'] },
        { title: 'Content System', summary: 'Turning your expertise into clear content themes and a plan you can keep up.', topics: ['Content Pillars', 'Content Planning'] },
        { title: 'Platforms', summary: 'Presenting your brand on the two platforms where it matters most.', topics: ['Instagram & LinkedIn Branding'] },
        { title: 'Authority & Trust', summary: 'Becoming a credible, trusted voice in your field.', topics: ['Authority Building', 'Building Trust & Credibility'] },
        { title: 'Personal Branding for Freelancers', summary: 'Using your personal brand to position yourself for clients and bring them to you.', topics: ['Personal Positioning for Clients', 'Attracting Clients Through Your Brand'] },
      ],
      outcomes: ['Define a clear personal brand position', 'Identify your niche and target audience', 'Create content pillars and a content plan', 'Optimize your Instagram and LinkedIn presence', 'Tell your story in a way that builds trust'],
      audience: ['Entrepreneurs and founders', 'Professionals growing their career', 'Freelancers who want to attract clients', 'Aspiring creators'],
      skills: ['Brand positioning', 'Niche selection', 'Audience research', 'Content strategy', 'Storytelling', 'LinkedIn & Instagram branding'],
      details: blankDetails(),
    },
    {
      slug: 'content-storytelling',
      name: 'Content Creation & Storytelling',
      inquiry: 'Content Creation & Storytelling Course',
      tagline: 'Create meaningful, engaging and strategic content.',
      intro: 'This course teaches how to create content people actually stop for: generating ideas, writing hooks, using storytelling frameworks, scripting short-form videos and planning content with a clear creative direction.',
      modules: [
        { title: 'Ideas & Psychology', summary: 'Where good content ideas come from and why people engage with them.', topics: ['Content Ideation', 'Content Psychology'] },
        { title: 'Hooks & Stories', summary: 'Capturing attention in the first seconds and keeping it with a story.', topics: ['Hook Writing', 'Storytelling Frameworks'] },
        { title: 'Video Content', summary: 'Scripting and planning short-form videos and Reels.', topics: ['Video Scripting', 'Short-Form Video Content', 'Reels Strategy'] },
        { title: 'Planning & Direction', summary: 'Organizing content and giving it a consistent creative direction.', topics: ['Content Planning', 'Creative Direction'] },
        { title: 'Freelancing as a Content Creator', summary: 'Working with clients professionally: building a content portfolio, communicating clearly and running projects smoothly.', topics: ['Content Portfolio Building', 'Client Communication', 'Professional Workflows'] },
      ],
      outcomes: ['Generate a steady stream of content ideas', 'Write hooks that capture attention', 'Structure content with storytelling frameworks', 'Script short-form videos and Reels', 'Plan content with a clear creative direction'],
      audience: ['Aspiring content creators', 'Business owners creating their own content', 'Social media managers and marketers', 'Freelancers offering content services'],
      skills: ['Content ideation', 'Hook writing', 'Storytelling', 'Video scripting', 'Reels strategy', 'Creative direction'],
      details: blankDetails(),
    },
  ];

  const COURSE_DETAIL_LABELS = [
    ['duration', 'Duration'], ['format', 'Format'], ['schedule', 'Schedule'],
    ['fee', 'Course fee'], ['certificate', 'Certificate'], ['instructor', 'Instructor'],
  ];

  /* =================================================================
     3. PROCESS (5 steps)
     ================================================================= */
  const PROCESS = [
    { title: 'Discovery & Understanding', text: 'Understanding the client’s business, goals, audience, and challenges.', points: ['A discovery conversation about your goals', 'A review of your current marketing and online presence', 'A clear definition of the problem to solve'] },
    { title: 'Research & Strategy', text: 'Developing a strategy based on research and business objectives.', points: ['Audience and competitor research', 'A strategy built around your business objectives', 'Clear priorities and ways to measure success'] },
    { title: 'Planning & Execution', text: 'Turning strategies into actionable solutions.', points: ['A step-by-step action plan', 'Content, campaigns or builds produced', 'Launch with tracking in place'] },
    { title: 'Testing & Optimization', text: 'Monitoring performance and identifying improvements.', points: ['Ongoing performance monitoring', 'Testing ideas to find what works best', 'Adjustments based on real data'] },
    { title: 'Growth & Reporting', text: 'Reviewing progress, sharing insights, and planning the next steps.', points: ['Clear progress reports', 'Insights explained in plain language', 'A plan for the next phase of growth'] },
  ];

  /* =================================================================
     4. WHY CHOOSE US
     ================================================================= */
  const WHY_US = [
    { title: 'Strategy Before Execution', text: 'Every project starts with understanding your business and goals, so the work has a clear purpose from day one.' },
    { title: 'Data-Driven Decisions', text: 'We use real performance data, not guesswork, to decide what to keep, what to change and what to try next.' },
    { title: 'Creative Thinking', text: 'Fresh ideas and strong storytelling that help your brand stand out in a crowded feed.' },
    { title: 'Performance-Focused Approach', text: 'We measure our work against the outcomes that matter to your business, not vanity metrics.' },
    { title: 'Practical Industry Experience', text: 'Hands-on experience across e-commerce, paid advertising, brand positioning and content strategy.' },
    { title: 'Dedicated Team', text: 'Specialists in content, development, design and creative strategy working together on your goals.' },
    { title: 'Transparent Communication', text: 'Clear updates and honest reporting, so you always know what’s happening and why.' },
    { title: 'Continuous Optimization', text: 'We keep testing and refining, so your results have room to grow over time.' },
  ];

  /* =================================================================
     5. TOOLS (only tools the team actually uses)
     `icon` is the Simple Icons name. '' shows initials (Canva, Photoshop and CapCut aren't in that library).
     ================================================================= */
  const TOOLS = [
    { group: 'Marketing & Analytics', items: [
      { name: 'Meta Ads Manager', icon: 'meta', use: 'Facebook & Instagram ad campaigns' },
      { name: 'Google Ads', icon: 'googleads', use: 'Search, display & YouTube campaigns' },
      { name: 'Google Analytics 4', icon: 'googleanalytics', use: 'Website traffic & conversion tracking' },
      { name: 'Meta Business Suite', icon: 'meta', use: 'Managing Facebook & Instagram pages' },
    ] },
    { group: 'Website & E-commerce', items: [
      { name: 'Shopify', icon: 'shopify', use: 'E-commerce stores' },
      { name: 'WordPress', icon: 'wordpress', use: 'Business websites' },
      { name: 'WooCommerce', icon: 'woocommerce', use: 'Online stores on WordPress' },
    ] },
    { group: 'Creative & Design', items: [
      { name: 'Canva', icon: '', use: 'Social graphics & quick creatives' },
      { name: 'Adobe Photoshop', icon: '', use: 'Advanced design & image editing' },
      { name: 'CapCut', icon: '', use: 'Short-form video editing' },
    ] },
    { group: 'Productivity & Strategy', items: [
      { name: 'Google Sheets', icon: 'googlesheets', use: 'Reporting, planning & analysis' },
      { name: 'Google Workspace', icon: 'google', use: 'Documents, collaboration & communication' },
    ] },
  ];

  /* =================================================================
     6. TEAM  ✏️ add `photo` (e.g. 'images/laiqa.jpg') and `bio` when ready
     ================================================================= */
  const TEAM = [
    { name: 'Hafsa Ashraf', role: 'Founder', initials: 'HA', photo: 'images/hafsa-ashraf.jpg', bio: '' },
    { name: 'Laiqa', role: 'Content Strategist', initials: 'L', photo: 'images/team/laiqa.jpg', bio: '' },
    { name: 'Fatima', role: 'Creative Strategist', initials: 'F', photo: 'images/team/fatima.jpg', bio: '' },
    { name: 'Hafsa Asif', role: 'Graphic Designer', initials: 'HA', photo: 'images/team/hafsa-asif.jpg', bio: '' },
    { name: 'Zeeshan', role: 'Marketer', initials: 'Z', photo: 'images/team/zeeshan.jpg', bio: '' },
  ];

  /* =================================================================
     7. PORTFOLIO  ✏️ approved client projects only (no personal/family brands)
     PRIVACY: never show a client's name, personal details or dates. Proof images are cropped/pixelated first.
     Each project: { id, type (section it appears in), title, client (generic, e.g. 'Real estate agency'), industry,
       services: [], highlights: [{ value, label }], overview, objective, challenge, strategy, execution, results
       (text or list; empty shows "to be confirmed"), proofs: [{ src, full (optional larger image), caption }],
       stackProofs (true = one proof per row, for wide screenshots), cover (home card images) }
     Every number below is read from the client's own ad-account screenshots.
     ================================================================= */
  const PORTFOLIO_CATEGORIES = ['Lead Generation', 'E-commerce Sales', 'Content & Reels'];
  const PROJECTS = [
    {
      id: 'real-estate-lead-generation',
      visuals: [
        { kind: 'bars', title: 'Conversations started per boost', sub: '8 boosts aimed at conversations · about PKR 23,800 in total ad spend', unit: 'conversations',
          items: [
            { label: 'Boost 1', value: 80, note: 'PKR 2,830 spent' }, { label: 'Boost 2', value: 43, note: 'PKR 1,479 spent' },
            { label: 'Boost 3', value: 40, note: 'PKR 2,764 spent' }, { label: 'Boost 4', value: 26, note: 'PKR 4,219 spent' },
            { label: 'Boost 5', value: 21, note: 'PKR 4,238 spent' }, { label: 'Boost 6', value: 16, note: 'PKR 4,249 spent' },
            { label: 'Boost 7', value: 13, note: 'PKR 2,676 spent' }, { label: 'Boost 8', value: 10, note: 'PKR 1,324 spent' },
          ],
          footer: 'Each bar is one boost. Figures are read from the screenshots below.' },
      ],
      cover: ['images/work/real-estate/past-ads-2.jpg', 'images/work/real-estate/past-ads-1.jpg'],
      type: 'Lead Generation',
      title: 'Turning property posts into buyer and tenant conversations',
      client: 'Real estate agency',
      industry: 'Real estate',
      services: ['Performance Marketing', 'Meta Ads', 'Content & Reels'],
      highlights: [
        { value: '249', label: 'Messaging conversations started' },
        { value: '~PKR 95', label: 'Average cost per conversation' },
        { value: '80', label: 'Conversations from one boost of PKR 2,830' },
        { value: '8.7M', label: 'Views on the top reel created by 4X' },
      ],
      overview: 'A real estate agency with homes for sale, homes for rent, plots and commercial property. Its listings are shared on Instagram, where interested buyers and tenants get in touch by message.',
      objective: 'Get interested buyers and tenants to start a conversation by message, straight from individual property posts, while keeping the cost of each conversation low.',
      challenge: 'The agency’s ad spend was high. It needed more enquiries from property posts without spending more on every new conversation.',
      strategy: [
        'Promote each property as its own ad, so every ad speaks to one specific listing.',
        'Optimise the ads for messaging conversations, so an interested person can enquire in one tap.',
        'Choose audiences through targeting, with a separate audience for rental listings.',
        'Use one boost for profile visits, to bring new people to the account itself.',
        'Create short-form property reels to build reach and attention alongside the ads.',
      ],
      execution: [
        'Nine boosted property posts covering houses for sale, houses for rent, a plot and a commercial plaza.',
        'Budgets of roughly PKR 2,800 to 4,250 per boost.',
        'A rental-specific audience for the house-for-rent listing.',
        'Short-form property reels created by 4X for the account.',
        'Results tracked per boost: views, conversations started and spend.',
      ],
      results: [
        '249 messaging conversations started across eight boosts, for about PKR 23,800 in total ad spend.',
        'An average of about PKR 95 per conversation.',
        'The best boost started 80 conversations for PKR 2,830, about PKR 35 each.',
        '88K+ views across the boosted posts, and 75 profile visits from a separate boost.',
        'Reels created by 4X reached 8.7M, 5.5M and 1.1M views.',
      ],
      proofs: [
        { src: 'images/work/real-estate/boost-2.jpg', label: 'Boost result', caption: 'The best boost: 80 conversations started for PKR 2,830.' },
        { src: 'images/work/real-estate/past-ads-1.jpg', label: 'Past ads', caption: 'Completed boosts with views, conversations and spend.' },
        { src: 'images/work/real-estate/past-ads-2.jpg', label: 'Past ads', caption: 'More completed boosts, including the profile-visits boost.' },
        { src: 'images/work/real-estate/reels.jpg', label: 'Instagram reels', caption: 'Property reels created by 4X, with their view counts.' },
      ],
    },
    {
      id: 'skincare-sales-funnel',
      visuals: [
        { kind: 'funnel', title: 'Purchases at each stage of the funnel', unit: 'purchases',
          items: [
            { label: 'Top of funnel · new audiences', value: 923, note: 'Rs 147,862 spent · Rs 160 per purchase · 411,236 people reached' },
            { label: 'Retargeting · interested visitors', value: 607, note: 'Rs 97,214 spent · Rs 160 per purchase · 248,502 people reached' },
            { label: 'Bottom of funnel · repeat buyers', value: 313, note: 'Rs 50,326 spent · Rs 161 per purchase · 137,918 people reached' },
          ],
          footer: 'In total: 1,843 purchases for Rs 295,402, an average of about Rs 160 per purchase.' },
      ],
      type: 'E-commerce Sales',
      title: 'A three-stage sales funnel for a skincare brand',
      client: 'Skincare brand',
      industry: 'Skincare',
      services: ['Performance Marketing', 'Meta Ads', 'E-commerce Growth'],
      highlights: [
        { value: '1,843', label: 'Purchases from three campaigns' },
        { value: '~Rs 160', label: 'Average cost per purchase' },
        { value: '653K+', label: 'People reached' },
        { value: '313', label: 'Purchases from repeat buyers' },
      ],
      overview: 'A skincare brand that sells its products online.',
      objective: 'Drive online purchases from both first-time buyers and returning customers, at a controlled cost per purchase.',
      challenge: 'Sales were low. The brand needed a steady flow of online orders, from new customers and from people who had already bought.',
      strategy: [
        'Build a full funnel of three sales campaigns instead of relying on a single ad.',
        'Top of funnel (TOF): reach new people who have not bought yet.',
        'Retargeting: bring back people who have already shown interest.',
        'Bottom of funnel (BOF): sell again to existing customers.',
        'Optimise every campaign for purchases, so the budget follows real buying behaviour.',
      ],
      execution: [
        'Three Meta sales campaigns running side by side: TOF, Retargeting and Repeat Buyers.',
        'Budget split across the stages: about Rs 147.9K on new audiences, Rs 97.2K on retargeting and Rs 50.3K on repeat buyers.',
        'Cost per purchase tracked for each campaign.',
      ],
      results: [
        '1,843 purchases from three campaigns, for Rs 295,402 in total ad spend.',
        'An average of about Rs 160 per purchase, held almost level across all three stages.',
        '923 purchases from new audiences, 607 from retargeting and 313 from repeat buyers.',
        '653,982 people reached, with 2.29M impressions.',
      ],
      proofs: [
        { src: 'images/work/skincare/sales-funnel.jpg', caption: 'The three sales campaigns in Meta Ads Manager, with purchases, reach, cost per purchase and spend.' },
      ],
    },
    {
      id: 'clothing-website-sales',
      visuals: [
        { kind: 'return', title: 'What every PKR 1 of ad spend brought back', spentLabel: 'PKR 1', backLabel: 'about PKR 5.30', back: 5.3,
          note: 'Purchase ROAS of 5.30, as reported in Meta Ads Manager.' },
      ],
      type: 'E-commerce Sales',
      title: 'Website sales for a clothing brand at a 5.3x return on ad spend',
      client: 'Clothing brand',
      industry: 'Clothing',
      services: ['Performance Marketing', 'Meta Ads', 'E-commerce Growth'],
      highlights: [
        { value: '5.30', label: 'Purchase ROAS (return on ad spend)' },
        { value: '19', label: 'Website purchases' },
        { value: '~PKR 217', label: 'Cost per website purchase' },
        { value: '2.24%', label: 'Link click-through rate' },
      ],
      overview: 'A clothing brand that sells through its own website.',
      objective: 'Drive purchases on the brand’s website, so that ad spend comes back as more sales.',
      challenge: 'The brand’s website had zero sales. It needed to start getting online orders.',
      strategy: [
        'Run a sales campaign optimised for website purchases.',
        'Keep the daily budget controlled at Rs 600.',
        'Keep ad frequency low (1.22), so the ads kept reaching new people instead of showing the same people the same ad again and again.',
        'Use ads that earn clicks, measured by click-through rate and cost per click.',
      ],
      execution: [
        'A Meta sales campaign at Rs 600 per day, with about PKR 4,119 spent in total.',
        'Ads shown to 14,154 people, with 17,251 impressions.',
        'Clicks, cost per click and website purchases tracked in Ads Manager.',
      ],
      results: [
        '19 website purchases at about PKR 217 each.',
        'A purchase ROAS of 5.30: every PKR 1 spent on ads brought back about PKR 5.30 in sales.',
        '386 link clicks at a 2.24% link click-through rate, about PKR 10.67 per click.',
        '14,154 people reached for about PKR 4,119.',
      ],
      proofs: [
        { src: 'images/work/clothing/campaign-results.jpg', whole: true, caption: 'Campaign results in Meta Ads Manager: purchases, cost per purchase, reach, clicks and ROAS.' },
      ],
    },
    {
      id: 'tech-website-sales',
      visuals: [
        { kind: 'return', title: 'What every Rs 1 of ad spend brought back', spentLabel: 'Rs 1', backLabel: 'about Rs 12.56', back: 12.56,
          note: 'Overall purchase ROAS of 12.56, as reported in Meta Ads Manager.' },
        { kind: 'bars', title: 'Return on ad spend by campaign line', unit: 'ROAS',
          items: [
            { label: 'Line 1', value: 16.46, note: 'Rs 38,186 in purchase value' },
            { label: 'Line 2', value: 12.64, note: 'Rs 161,691 in purchase value' },
            { label: 'Line 3', value: 9.35, note: 'Rs 28,995 in purchase value' },
            { label: 'All lines combined', value: 12.56, note: 'Rs 228,872 in purchase value' },
          ] },
      ],
      stackProofs: true,
      type: 'E-commerce Sales',
      title: 'A 12.56x return on ad spend for a tech business',
      client: 'Tech business',
      industry: 'Tech',
      services: ['Performance Marketing', 'Meta Ads', 'E-commerce Growth'],
      highlights: [
        { value: '12.56', label: 'Purchase ROAS (return on ad spend)' },
        { value: 'Rs 228K+', label: 'In purchase value' },
        { value: '77', label: 'Website purchases' },
        { value: '~Rs 237', label: 'Average cost per purchase' },
      ],
      overview: 'A tech business that sells online through its website.',
      objective: 'Drive purchases on the website, with a strong return on every rupee spent on ads.',
      challenge: 'The business was getting only 1 to 2 orders. It needed a steady flow of online sales.',
      strategy: [
        'Run Meta sales campaigns optimised for website purchases.',
        'Judge every line of the account by its return on ad spend (ROAS) and purchase value, not only by clicks.',
      ],
      execution: [
        'Three campaign lines tracked side by side in Ads Manager: purchases, cost per purchase, ROAS and purchase value.',
        'About Rs 18.2K spent in total (77 purchases at about Rs 237 each).',
      ],
      results: [
        '77 website purchases at about Rs 237 each.',
        'Rs 228,872 in purchase value.',
        'An overall ROAS of 12.56: every Rs 1 spent on ads brought back about Rs 12.56 in sales.',
        'The strongest line reached a ROAS of 16.46, and the largest one brought in Rs 161,691 at a ROAS of 12.64.',
      ],
      proofs: [
        { src: 'images/work/tech/purchases-and-roas.jpg', caption: 'Website purchases, cost per purchase and ROAS in Meta Ads Manager.' },
        { src: 'images/work/tech/purchase-value.jpg', caption: 'Purchase value for each line and in total.' },
      ],
    },
    {
      id: 'cosmetics-website-sales',
      stackProofs: true,
      type: 'E-commerce Sales',
      title: 'A 3.22x return on ad spend for a cosmetics business',
      client: 'Cosmetics business',
      industry: 'Cosmetics',
      services: ['Performance Marketing', 'Meta Ads', 'E-commerce Growth'],
      visuals: [
        { kind: 'return', title: 'What every AED 1 of ad spend brought back', spentLabel: 'AED 1', backLabel: 'about AED 3.22', back: 3.22,
          note: 'Overall purchase ROAS of 3.22, as reported in Meta Ads Manager.' },
        { kind: 'bars', title: 'Return on ad spend by campaign line', sub: 'The ten lines visible in the screenshot', unit: 'ROAS',
          items: [
            { label: 'Line 1', value: 4.73, note: '15 website purchases' },
            { label: 'Line 2', value: 8.06, note: '11 website purchases' },
            { label: 'Line 3', value: 4.84, note: '11 website purchases' },
            { label: 'Line 4', value: 4.29, note: '10 website purchases' },
            { label: 'Line 5', value: 3.31, note: '10 website purchases' },
            { label: 'Line 6', value: 4.05, note: '10 website purchases' },
            { label: 'Line 7', value: 3.31, note: '10 website purchases' },
            { label: 'Line 8', value: 3.77, note: '9 website purchases' },
            { label: 'Line 9', value: 4.93, note: '9 website purchases' },
            { label: 'Line 10', value: 2.99, note: '9 website purchases' },
          ],
          footer: 'The total row in Ads Manager covers every line: 199 website purchases.' },
      ],
      highlights: [
        { value: '3.22', label: 'Purchase ROAS (return on ad spend)' },
        { value: '199', label: 'Website purchases' },
        { value: 'AED 17.1K', label: 'In purchase value' },
        { value: '8.06', label: 'ROAS on the strongest visible line' },
      ],
      overview: 'A cosmetics business that sells online through its website.',
      objective: 'Drive website purchases, with every line of the account earning back more than it spends.',
      challenge: 'The business had been struggling for a long time to get online sales. It needed a steady flow of website orders.',
      strategy: [
        'Run Meta sales campaigns optimised for website purchases.',
        'Split the account into many campaign lines, and judge each one by its return on ad spend (ROAS) and purchase value.',
      ],
      execution: [
        'Many campaign lines running side by side, each with its own daily budget.',
        'Purchases, purchase value and ROAS tracked for every line in Ads Manager.',
      ],
      results: [
        '199 website purchases in total.',
        'AED 17,112.90 in purchase value.',
        'An overall ROAS of 3.22: every AED 1 spent on ads brought back about AED 3.22 in sales.',
        'Every one of the ten visible lines returned more than it cost, with the strongest reaching a ROAS of 8.06.',
      ],
      proofs: [
        { src: 'images/work/cosmetics/purchases-and-roas.jpg', caption: 'Website purchases, purchase value and ROAS for each line, with the total row.' },
      ],
    },
  ];

  /* =================================================================
     8. TESTIMONIALS  ✏️ real feedback only
     Client: { quote, name, company, project, photo, logo, video }   Student: { quote, name, course, photo }
     ================================================================= */
  const TESTIMONIALS = [];
  const STUDENT_TESTIMONIALS = [];

  /* =================================================================
     9. RESULTS  ✏️ real numbers only, e.g. value: '50+'
     ================================================================= */
  const STATS = [
    { label: 'Projects Completed', value: '' },
    { label: 'Clients Served', value: '' },
    { label: 'Campaigns Managed', value: '' },
    { label: 'Years of Experience', value: '' },
    { label: 'Industries Served', value: '' },
  ];

  /* =================================================================
     10. CONSULTATION PACKAGES  ✏️ prices and features
     ================================================================= */
  const PACKAGES = [
    {
      id: '30-min',
      label: 'Package 01',
      name: '30-Minute Consultation',
      duration: '30 Minutes',
      price: 'PKR 2,000',
      features: ['Personalized One-to-One Consultation', 'Focused Discussion', 'Practical Guidance', 'Actionable Recommendations'],
    },
    {
      id: '60-min',
      label: 'Package 02',
      name: '60-Minute Consultation',
      duration: '60 Minutes',
      price: 'PKR 3,000',
      featured: true,
      features: ['Extended One-to-One Consultation', 'Detailed Discussion', 'Personalized Strategy & Guidance', 'Deeper Problem Analysis', 'Actionable Growth Roadmap'],
    },
  ];

  /* =================================================================
     11. PAYMENT DETAILS  ✏️ shown on the Consultation page
     ================================================================= */
  const PAYMENT_METHODS = [
    { id: 'easypaisa', name: 'EasyPaisa', rows: [['Account Title', 'Hafsa Ashraf', false], ['Account Number', '03292988844', true]] },
    { id: 'bank-alfalah', name: 'Bank Alfalah', subtitle: 'Bank Transfer', rows: [['Bank Name', 'Bank Alfalah', false], ['Account Title', 'Hafsa Ashraf', false], ['IBAN', 'PK42ALFH5526005003100730', true]] },
  ];

  Object.assign(S, { CONTENT: { SERVICES, COURSES, PROCESS, WHY_US, TOOLS, TEAM, PORTFOLIO_CATEGORIES, PROJECTS, TESTIMONIALS, STUDENT_TESTIMONIALS, STATS, PACKAGES, PAYMENT_METHODS } });

  /* =================================================================
     SECTION RENDERERS
     Use in a page as:  <script>R.servicesDetail()</script>
     Each call replaces its own <script> tag with the finished HTML.
     ================================================================= */
  const u = (href) => S.ROOT + href;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ph = (what, suffix = 'to be added') => `<span class="ph"><span aria-hidden="true">✎</span> ${what} — ${suffix}</span>`;
  const out = (html) => document.currentScript.replaceWith(document.createRange().createContextualFragment(html));
  const pad = (n) => String(n).padStart(2, '0');
  const contactFor = (service) => u('contact.html?service=' + encodeURIComponent(service));

  const CARD = 'rounded-3xl border border-slate/30 bg-ink/70 backdrop-blur-xl';
  const EYEBROW = 'text-xs font-medium tracking-[0.25em] text-slate uppercase';
  const CHIP = 'inline-flex items-center rounded-full border border-slate/40 bg-night/50 px-3 py-1 text-sm text-snow/80';

  const masked = (title, shimmerLast = false) => {
    const words = title.split(' ');
    return words.map((w, i) => {
      const inner = shimmerLast && i === words.length - 1
        ? `<span class="inline-block pb-[0.2em] -mb-[0.2em] bg-[linear-gradient(110deg,var(--color-snow)_35%,var(--color-slate)_50%,var(--color-snow)_65%)] bg-[length:200%_auto] bg-clip-text text-transparent [animation:shimmer_6s_linear_1.2s_infinite] motion-reduce:animate-none">${w}</span>`
        : w;
      return `<span class="m-mask"><span class="m-word">${inner}</span></span>`;
    }).join(' ');
  };

  const btn = (href, label, arrow = '→', extra = '') => `
    <a href="${href}" data-magnetic ${extra}
       class="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-wine px-7 py-3 font-semibold text-snow shadow-lg shadow-wine/30 transition duration-300 hover:shadow-xl hover:shadow-wine/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-snow">
      <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-snow/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
      <span class="relative">${label}</span>
      <span class="relative transition-transform duration-300 group-hover:translate-x-1">${arrow}</span>
    </a>`;

  const ghost = (href, label) => `
    <a href="${href}" class="group inline-flex items-center gap-2 rounded-full border border-slate/50 px-6 py-3 font-semibold text-snow/90 transition duration-300 hover:border-snow hover:bg-snow/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-snow">
      ${label} <span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </a>`;

  const check = (text) => `
    <li class="flex gap-3 text-snow/85">
      <span aria-hidden="true" class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-wine/40 text-[11px] text-snow ring-1 ring-wine">✓</span>
      <span>${text}</span>
    </li>`;

  const sectionHead = ({ eyebrow, title, intro = '', center = true }) => `
    <div class="${center ? 'mx-auto text-center' : ''} max-w-3xl">
      ${eyebrow ? `<p class="${EYEBROW}">${eyebrow}</p>` : ''}
      <h2 data-split class="mt-4 text-4xl font-black tracking-tight sm:text-5xl">${masked(title)}</h2>
      <div data-draw class="${center ? 'mx-auto' : ''} mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-wine to-slate"></div>
      ${intro ? `<p class="mt-6 text-lg leading-relaxed text-snow/70">${intro}</p>` : ''}
    </div>`;

  const R = {};

  /* ---------- Page background ---------- */
  R.background = () => out(`
    <div aria-hidden="true" class="pointer-events-none fixed inset-0">
      <div data-depth="40" class="absolute inset-0"><div class="absolute -top-32 -left-32 size-[32rem] rounded-full bg-wine/60 blur-3xl animate-float motion-reduce:animate-none"></div></div>
      <div data-depth="-30" class="absolute inset-0"><div class="absolute -right-40 -bottom-40 size-[36rem] rounded-full bg-slate/40 blur-3xl animate-float-2 motion-reduce:animate-none"></div></div>
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#58707A14_1px,transparent_1px),linear-gradient(to_bottom,#58707A14_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"></div>
    </div>`);

  /* ---------- Page intro (top of every inner page) ---------- */
  R.intro = ({ eyebrow, title, intro = '', actions = '' }) => out(`
    <section class="mx-auto max-w-5xl px-6 pt-36 pb-12 text-center">
      ${S.badge(eyebrow, 0, 'animate-fade motion-reduce:animate-none')}
      <h1 data-split data-split-delay="0.15" class="mt-8 text-5xl font-black tracking-tight sm:text-7xl">${masked(title, true)}</h1>
      <div data-draw style="--draw-delay: 0.6s" class="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-wine to-slate"></div>
      ${intro ? `<p class="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-snow/70 animate-fade [animation-delay:500ms] motion-reduce:animate-none">${intro}</p>` : ''}
      ${actions ? `<div class="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade [animation-delay:700ms] motion-reduce:animate-none">${actions}</div>` : ''}
    </section>`);

  R.btn = btn;
  R.ghost = ghost;
  R.contactFor = contactFor;
  R.u = u;

  /* ---------- Generic section heading ---------- */
  R.head = (opts) => out(`<div class="mx-auto max-w-6xl px-6">${sectionHead(opts)}</div>`);

  /* ---------- Call to action band ---------- */
  R.cta = (o) => out(ctaHtml(o));
  function ctaHtml({ title = 'Ready to think 4X?', text = 'Tell us where you want to grow, and we’ll help you plan the next step.', href = u('contact.html'), label = 'Let’s talk', eyebrow = 'Next step', iconSlot = 1 } = {}) {
    return `
    <section class="mx-auto max-w-6xl px-6 py-24">
      <div data-stack data-spotlight class="${CARD} relative overflow-hidden px-8 py-16 text-center sm:px-16">
        <div aria-hidden="true" class="absolute -top-24 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-wine/30 blur-3xl"></div>
        <div class="relative mb-8">${S.badge(eyebrow, iconSlot)}</div>
        <h2 data-split class="relative text-4xl font-black tracking-tight sm:text-6xl">${masked(title, true)}</h2>
        <p class="relative mx-auto mt-6 max-w-xl text-lg text-snow/70">${text}</p>
        <div class="relative mt-10 flex flex-wrap justify-center gap-4">${btn(href, label)}</div>
        <p class="relative mt-10 text-sm font-semibold tracking-wide text-snow/50">Don’t Think <span class="line-through decoration-wine decoration-2">2X</span>. Think 4X.</p>
      </div>
    </section>`;
  }

  /* ---------- Services: quick jump links ---------- */
  R.serviceNav = () => out(`
    <nav aria-label="Services on this page" class="mx-auto max-w-5xl px-6 pb-8">
      <ul data-stagger class="flex flex-wrap justify-center gap-2.5">
        ${SERVICES.map((s, i) => `<li><a href="#${s.id}" class="${CHIP} gap-2 transition hover:border-wine hover:bg-wine/20 hover:text-snow"><span class="text-xs text-slate">${pad(i + 1)}</span>${s.name}</a></li>`).join('')}
      </ul>
    </nav>`);

  /* ---------- Services: full detail ---------- */
  R.servicesDetail = () => out(`
    <div class="mx-auto max-w-6xl space-y-10 px-6 py-10">
      ${SERVICES.map((s, i) => `
      <section id="${s.id}" class="scroll-mt-28" aria-labelledby="${s.id}-title">
        <article data-stack data-spotlight class="${CARD} p-8 sm:p-12">
          <div class="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
            <div class="max-w-3xl">
              <div class="flex items-center gap-4"><span class="grid size-14 place-items-center rounded-2xl bg-wine/30 text-snow ring-1 ring-wine/70">${serviceIcon(s.id, "size-7")}</span><p class="font-black text-slate">${pad(i + 1)} <span class="text-snow/30">/ ${pad(SERVICES.length)}</span></p></div>
              <h2 id="${s.id}-title" data-split class="mt-3 text-3xl font-black tracking-tight sm:text-5xl">${masked(s.name)}</h2>
              <p class="mt-6 text-lg leading-relaxed text-snow/75">${s.description}</p>
            </div>
            <div class="flex flex-wrap gap-3 lg:flex-col lg:items-end">
              ${btn(contactFor(s.name), 'Get started')}
              ${s.page ? ghost(u(s.page), 'Learn more') : ''}
            </div>
          </div>

          <div class="mt-10 grid gap-10 border-t border-slate/20 pt-10 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <h3 class="${EYEBROW}">What’s included</h3>
              <ul data-stagger class="mt-5 grid gap-3.5 sm:grid-cols-2">${s.includes.map(check).join('')}</ul>
            </div>
            <div class="space-y-9">
              <div>
                <h3 class="${EYEBROW}">Tools & platforms</h3>
                <ul data-stagger class="mt-4 flex flex-wrap gap-2">${s.tools.map((t) => `<li class="${CHIP}">${t}</li>`).join('')}</ul>
              </div>
              <div>
                <h3 class="${EYEBROW}">What it aims to achieve</h3>
                <ul data-stagger class="mt-4 space-y-2.5">${s.outcomes.map((o) => `<li class="flex gap-3 text-snow/80"><span aria-hidden="true" class="text-slate">→</span>${o}</li>`).join('')}</ul>
              </div>
            </div>
          </div>
        </article>
      </section>`).join('')}
    </div>`);

  /* ---------- Services: compact overview (Home) ---------- */
  // Simple line icons, one per service (stroke follows the text colour).
  const SERVICE_ICONS = {
    'performance-marketing': '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    'personal-branding': '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    'digital-marketing-strategy': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    'ecommerce-growth': '<path d="M3 4h2l2.4 11h11.2L21 8H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>',
    'it-management-support': '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  };
  const serviceIcon = (id, cls = 'size-6') => `<svg aria-hidden="true" class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${SERVICE_ICONS[id] || SERVICE_ICONS['digital-marketing-strategy']}</svg>`;
  R.serviceIcon = serviceIcon;
  R.servicesOverview = () => out(`
    <ul data-stagger class="mx-auto mt-14 flex max-w-6xl flex-wrap justify-center gap-4 px-6">
      ${SERVICES.map((s, i) => `
      <li class="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]">
        <a href="${u('services.html#' + s.id)}" data-spotlight
           class="group flex h-full flex-col rounded-2xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70 hover:shadow-xl hover:shadow-wine/20">
          <span class="flex items-center justify-between">
            <span class="grid size-12 place-items-center rounded-xl bg-wine/30 text-snow ring-1 ring-wine/70 transition duration-300 group-hover:bg-wine">${serviceIcon(s.id)}</span>
            <span class="text-sm font-black text-slate">${pad(i + 1)}</span>
          </span>
          <span class="mt-5 text-lg leading-snug font-bold">${s.name}</span>
          <span class="mt-2 flex-1 text-sm leading-relaxed text-snow/60">${s.summary}</span>
          <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-snow/80 transition group-hover:text-snow">Explore <span class="transition-transform duration-300 group-hover:translate-x-1">→</span></span>
        </a>
      </li>`).join('')}
    </ul>`);

  /* ---------- Trust / value strip (Home, under the hero) ---------- */
  const TRUST = ['Performance-Driven Marketing', 'Strategic Brand Building', 'Data-Backed Decisions', 'Transparent Reporting'];
  R.trust = () => out(`
    <ul data-stagger aria-label="What we stand for" class="mx-auto grid max-w-6xl gap-3 px-6 sm:grid-cols-2 lg:grid-cols-4">
      ${TRUST.map((t) => `
      <li class="flex items-center gap-3.5 rounded-2xl border border-slate/30 bg-ink/70 px-5 py-4 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-wine/70">
        <span aria-hidden="true" class="grid size-9 shrink-0 place-items-center rounded-full bg-wine/40 text-sm text-snow ring-1 ring-wine">✓</span>
        <span class="font-semibold leading-snug">${t}</span>
      </li>`).join('')}
    </ul>`);

  /* ---------- Our approach: typical agency vs 4X Agency (Home) ---------- */
  const APPROACH = [
    { topic: 'Strategy', other: 'One-size-fits-all packages and generic plans', ours: 'Strategies built around your actual business objectives' },
    { topic: 'Marketing', other: 'Busy activity measured in posts, likes and impressions', ours: 'Performance-focused marketing that aims at leads and sales' },
    { topic: 'Decisions', other: 'Choices made on instinct or habit', ours: 'Data-driven decisions, backed by what the numbers show' },
    { topic: 'Optimization', other: 'Set it up and hope it works', ours: 'Continuous campaign optimization, week after week' },
    { topic: 'Reporting', other: 'Vague updates and jargon-heavy reports', ours: 'Transparent reporting and insights you can act on' },
    { topic: 'Horizon', other: 'Quick wins and short-term thinking', ours: 'Brands built with a long-term growth perspective' },
  ];
  R.approach = () => out(`
    <div class="mx-auto mt-14 max-w-5xl px-6">
      <p data-scrub class="mx-auto max-w-3xl text-center text-xl leading-relaxed font-semibold text-snow/85 sm:text-2xl">
        Many agencies offer a broad range of services. Our primary focus is
        <span class="underline decoration-wine decoration-4 underline-offset-4">performance marketing, personal branding and business growth</span>.
      </p>
      <div class="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
        <div class="hidden rounded-2xl border border-dashed border-slate/50 px-6 py-4 text-center text-sm font-semibold tracking-[0.2em] text-slate uppercase md:block">A typical agency</div>
        <div class="hidden rounded-2xl border border-wine bg-wine/30 px-6 py-4 text-center text-sm font-semibold tracking-[0.2em] text-snow uppercase md:block">4X Agency</div>
      </div>
      <ul data-stagger class="mt-4 space-y-4 md:mt-4">
        ${APPROACH.map((a) => `
        <li class="grid gap-3 md:grid-cols-2 md:gap-6">
          <div class="flex gap-4 rounded-2xl border border-dashed border-slate/40 bg-ink/40 p-5 text-snow/60">
            <span aria-hidden="true" class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-slate/50 text-xs text-slate">✕</span>
            <div><p class="${EYEBROW} md:hidden">A typical agency · ${a.topic}</p><p class="mt-1 md:mt-0">${a.other}</p></div>
          </div>
          <div data-spotlight class="flex gap-4 rounded-2xl border border-wine/70 bg-wine/20 p-5 shadow-lg shadow-wine/10 backdrop-blur-xl">
            <span aria-hidden="true" class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-wine text-xs text-snow ring-1 ring-snow/30">✓</span>
            <div><p class="text-xs font-medium tracking-[0.25em] text-snow/70 uppercase md:hidden">4X Agency · ${a.topic}</p><p class="mt-1 font-semibold text-snow md:mt-0">${a.ours}</p></div>
          </div>
        </li>`).join('')}
      </ul>
    </div>`);

  /* ---------- Courses: cards ---------- */
  R.courseCards = ({ compact = false } = {}) => out(`
    <ul data-stagger class="mx-auto mt-14 grid max-w-6xl gap-5 px-6 ${compact ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2'}">
      ${COURSES.map((c, i) => {
        const topics = c.modules.flatMap((m) => m.topics);
        const shown = topics.slice(0, compact ? 3 : 5);
        return `
      <li>
        <article data-spotlight class="group flex h-full flex-col rounded-3xl border border-slate/30 bg-ink/70 p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70 hover:shadow-xl hover:shadow-wine/20 sm:p-8">
          <p class="${EYEBROW}">Course ${pad(i + 1)}</p>
          <h3 class="mt-3 text-2xl font-black tracking-tight">${c.name}</h3>
          <p class="mt-3 text-snow/70">${compact ? c.tagline : c.intro}</p>
          <p class="mt-5 text-sm font-semibold text-slate">${c.modules.length} modules · ${topics.length} topics</p>
          ${c.modules.some((m) => /freelanc/i.test(m.title)) ? `<p class="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-wine/70 bg-wine/20 px-3 py-1 text-xs font-semibold text-snow"><span aria-hidden="true">✓</span>Includes a freelancing module</p>` : ""}
          <ul class="mt-3 flex flex-wrap gap-2">
            ${shown.map((t) => `<li class="${CHIP} text-xs">${t}</li>`).join('')}
            ${topics.length > shown.length ? `<li class="${CHIP} text-xs text-slate">+${topics.length - shown.length} more</li>` : ''}
          </ul>
          <div class="mt-auto flex flex-wrap gap-3 pt-7">
            ${btn(u('courses/' + c.slug + '.html'), 'View course')}
            ${compact ? '' : ghost(contactFor(c.inquiry), 'Enquire')}
          </div>
        </article>
      </li>`;
      }).join('')}
    </ul>`);

  /* ---------- Course detail page ---------- */
  R.courseDetail = (slug) => {
    const i = COURSES.findIndex((c) => c.slug === slug);
    const c = COURSES[i];
    const topics = c.modules.flatMap((m) => m.topics);
    const enquire = contactFor(c.inquiry);

    const faqs = [
      { q: 'What will I learn in this course?', a: `The course has ${c.modules.length} modules: ${c.modules.map((m) => m.title).join(', ')}. Together they cover ${topics.length} topics, listed in full in the curriculum above.` },
      { q: 'Who is this course for?', a: `It’s designed for ${c.audience.map((a) => a.charAt(0).toLowerCase() + a.slice(1)).join(', ').replace(/, ([^,]*)$/, ' and $1')}.` },
      { q: 'What skills will I build?', a: `You’ll practise ${c.skills.map((s) => s.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')}.` },
      { q: 'What are the fees, duration and schedule?', a: 'These details haven’t been announced yet. Send us an inquiry and we’ll share them as soon as they’re confirmed.' },
      { q: 'Will I receive a certificate?', a: 'This will be confirmed when the full course details are announced.' },
      { q: 'How do I enroll?', a: 'Use the “Enquire to enroll” button on this page to send us an inquiry about this course, and we’ll get in touch with the next steps.' },
    ];

    out(`
      <section class="mx-auto max-w-5xl px-6 pt-36 pb-12 text-center">
        <a href="${u('courses.html')}" class="inline-flex items-center gap-2 text-sm text-slate transition hover:text-snow">← All courses</a>
        <div class="mt-6">${S.badge(`Course ${pad(i + 1)} of ${pad(COURSES.length)}`, 0, 'animate-fade motion-reduce:animate-none')}</div>
        <h1 data-split data-split-delay="0.15" class="mt-6 text-5xl font-black tracking-tight sm:text-7xl">${masked(c.name, true)}</h1>
        <div data-draw style="--draw-delay: 0.6s" class="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-wine to-slate"></div>
        <p class="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-snow/75 animate-fade [animation-delay:500ms] motion-reduce:animate-none">${c.intro}</p>
        <div class="mt-10 flex flex-wrap justify-center gap-4 animate-fade [animation-delay:700ms] motion-reduce:animate-none">
          ${btn(enquire, 'Enquire to enroll')}
          ${ghost('#curriculum', 'View curriculum')}
        </div>
      </section>

      <section aria-label="Course details" class="mx-auto max-w-5xl px-6 py-8">
        <dl data-stagger class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          ${COURSE_DETAIL_LABELS.map(([k, label]) => `
          <div class="rounded-2xl border border-slate/30 bg-ink/70 p-5 backdrop-blur-xl">
            <dt class="${EYEBROW}">${label}</dt>
            <dd class="mt-2 font-semibold">${c.details[k] ? esc(c.details[k]) : ph(label, 'to be announced')}</dd>
          </div>`).join('')}
        </dl>
      </section>

      <section class="mx-auto max-w-6xl px-6 py-20">
        ${sectionHead({ eyebrow: 'What you’ll learn', title: 'Topics covered', intro: `${topics.length} practical topics across ${c.modules.length} modules.` })}
        <ul data-stagger class="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          ${topics.map((t) => `<li class="${CHIP} px-4 py-2 text-base transition hover:border-wine hover:bg-wine/20">${t}</li>`).join('')}
        </ul>
      </section>

      <section id="curriculum" class="mx-auto max-w-4xl scroll-mt-28 px-6 py-20">
        ${sectionHead({ eyebrow: 'Curriculum', title: 'Module by module' })}
        <div data-stagger class="mt-12 space-y-4">
          ${c.modules.map((m, mi) => `
          <details data-acc ${mi === 0 ? 'open' : ''} class="group rounded-2xl border border-slate/30 bg-ink/70 backdrop-blur-xl transition open:border-wine/60">
            <summary class="flex items-center gap-5 p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow">
              <span class="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-wine to-slate text-sm font-black">${pad(mi + 1)}</span>
              <span class="flex-1">
                <span class="block text-xs tracking-[0.2em] text-slate uppercase">Module ${mi + 1}</span>
                <span class="block text-lg font-bold sm:text-xl">${m.title}</span>
              </span>
              <span data-acc-icon aria-hidden="true" class="text-2xl text-slate">+</span>
            </summary>
            <div class="border-t border-slate/20 px-6 pt-5 pb-6 sm:pl-[5.5rem]">
              <p class="text-snow/70">${m.summary}</p>
              <ul class="mt-4 space-y-2.5">${m.topics.map(check).join('')}</ul>
            </div>
          </details>`).join('')}
        </div>
      </section>

      <section class="mx-auto max-w-6xl px-6 py-20">
        <div class="grid gap-6 lg:grid-cols-2">
          <div data-stack data-spotlight class="${CARD} p-8 sm:p-10">
            <h2 class="${EYEBROW}">Learning outcomes</h2>
            <p class="mt-3 text-2xl font-black tracking-tight">By the end, you’ll be able to:</p>
            <ul data-stagger class="mt-6 space-y-3.5">${c.outcomes.map(check).join('')}</ul>
          </div>
          <div class="grid gap-6">
            <div data-stack data-spotlight class="${CARD} p-8 sm:p-10">
              <h2 class="${EYEBROW}">Who should take this course</h2>
              <ul data-stagger class="mt-5 space-y-3">${c.audience.map((a) => `<li class="flex gap-3 text-snow/85"><span aria-hidden="true" class="text-slate">→</span>${a}</li>`).join('')}</ul>
            </div>
            <div data-stack data-spotlight class="${CARD} p-8 sm:p-10">
              <h2 class="${EYEBROW}">Skills you’ll develop</h2>
              <ul data-stagger class="mt-5 flex flex-wrap gap-2">${c.skills.map((s) => `<li class="${CHIP}">${s}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-4xl px-6 py-20">
        ${sectionHead({ eyebrow: 'FAQ', title: 'Questions about this course' })}
        <div class="mt-12">${faqList(faqs)}</div>
      </section>

      ${ctaHtml({ title: `Start learning ${c.name}`, text: 'Send us an inquiry and we’ll share course details and next steps as soon as they’re confirmed.', href: enquire, label: 'Enquire to enroll' })}

      <section class="mx-auto max-w-6xl px-6 pb-24">
        <h2 class="text-center ${EYEBROW}">Other courses</h2>
        <ul data-stagger class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${COURSES.filter((o) => o.slug !== slug).map((o) => `
          <li><a href="${u('courses/' + o.slug + '.html')}" data-spotlight class="group flex h-full flex-col rounded-2xl border border-slate/30 bg-ink/70 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70">
            <span class="font-bold">${o.name}</span>
            <span class="mt-1 flex-1 text-sm text-snow/60">${o.tagline}</span>
            <span class="mt-3 text-sm font-semibold text-snow/70 transition group-hover:text-snow">View course →</span>
          </a></li>`).join('')}
        </ul>
      </section>`);
  };

  /* ---------- FAQ list ---------- */
  function faqList(items) {
    return `<div data-stagger data-faq class="space-y-3">
      ${items.map((f) => `
      <details data-acc class="rounded-2xl border border-slate/30 bg-ink/70 backdrop-blur-xl transition open:border-wine/60">
        <summary class="flex items-center justify-between gap-6 p-5 font-semibold sm:p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow">
          ${f.q}<span data-acc-icon aria-hidden="true" class="text-2xl text-slate">+</span>
        </summary>
        <div class="px-5 pb-6 text-snow/70 sm:px-6">${f.a}</div>
      </details>`).join('')}
    </div>`;
  }
  R.faq = (items) => out(faqList(items));


  /* ---------- Process timeline ---------- */
  R.process = ({ compact = false } = {}) => out(compact ? `
    <ol data-stagger class="mx-auto mt-14 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-5">
      ${PROCESS.map((p, i) => `
      <li data-spotlight class="relative rounded-2xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70">
        <span class="grid size-10 place-items-center rounded-full bg-gradient-to-br from-wine to-slate text-sm font-black">${pad(i + 1)}</span>
        <h3 class="mt-4 font-bold">${p.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-snow/60">${p.text}</p>
      </li>`).join('')}
    </ol>` : `
    <div class="relative mx-auto max-w-4xl px-6 py-10">
      <div aria-hidden="true" class="absolute top-10 bottom-10 left-[2.75rem] w-0.5 bg-slate/25 sm:left-1/2 sm:-translate-x-1/2">
        <div data-fill class="absolute inset-0 origin-top bg-gradient-to-b from-wine to-slate"></div>
      </div>
      <ol class="relative space-y-14">
        ${PROCESS.map((p, i) => `
        <li class="relative grid gap-6 pl-16 sm:grid-cols-2 sm:pl-0">
          <span class="absolute top-0 left-0 z-10 grid size-11 place-items-center rounded-full bg-gradient-to-br from-wine to-slate text-sm font-black ring-8 ring-night sm:left-1/2 sm:-translate-x-1/2">${pad(i + 1)}</span>
          <div class="${i % 2 ? 'sm:col-start-2 sm:pl-14' : 'sm:pr-14 sm:text-right'}">
            <article data-stack data-spotlight class="${CARD} p-7 text-left">
              <p class="${EYEBROW}">Step ${i + 1}</p>
              <h2 class="mt-2 text-2xl font-black tracking-tight">${p.title}</h2>
              <p class="mt-3 text-snow/75">${p.text}</p>
              <ul class="mt-5 space-y-2.5 text-sm">${p.points.map(check).join('')}</ul>
            </article>
          </div>
        </li>`).join('')}
      </ol>
    </div>`);

  /* ---------- Why choose us ---------- */
  R.whyUs = ({ compact = false } = {}) => out(`
    <ul data-stagger class="mx-auto mt-14 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
      ${WHY_US.map((w, i) => `
      <li data-spotlight data-tilt="6" class="rounded-2xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-wine/70 ${compact ? '' : 'sm:p-8'}">
        <span class="text-3xl font-black text-snow/15">${pad(i + 1)}</span>
        <h3 class="mt-3 text-lg font-bold">${w.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-snow/65">${w.text}</p>
      </li>`).join('')}
    </ul>`);

  /* ---------- Tools ---------- */
  R.tools = () => out(`
    <div class="mx-auto max-w-6xl space-y-16 px-6 py-10">
      ${TOOLS.map((g) => `
      <section aria-labelledby="tools-${g.group.replace(/\W+/g, '-').toLowerCase()}">
        <h2 id="tools-${g.group.replace(/\W+/g, '-').toLowerCase()}" class="${EYEBROW}">${g.group}</h2>
        <ul data-stagger class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${g.items.map((t) => {
            const initials = t.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
            return `
          <li data-spotlight data-tilt="8" class="group rounded-2xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-wine/70">
            <span class="grid size-14 place-items-center rounded-2xl bg-night/70 ring-1 ring-slate/30 transition duration-500 group-hover:scale-110 group-hover:ring-wine/70">
              ${t.icon ? `<img src="https://cdn.simpleicons.org/${t.icon}/ffffff" alt="" width="28" height="28" loading="lazy" class="size-7"
                   onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${initials}',className:'text-sm font-black'}))" />`
                : `<span class="text-sm font-black" aria-hidden="true">${initials}</span>`}
            </span>
            <h3 class="mt-5 text-lg font-bold">${t.name}</h3>
            <p class="mt-1 text-sm text-snow/60">${t.use}</p>
          </li>`;
          }).join('')}
        </ul>
      </section>`).join('')}
    </div>`);

  /* ---------- Team ---------- */
  R.team = () => out(`
    <ul data-stagger class="mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-5 px-6">
      ${TEAM.map((m) => `
      <li data-spotlight class="group flex w-full flex-col rounded-3xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70 hover:shadow-xl hover:shadow-wine/20 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]">
        <div class="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-wine/70 to-slate/60">
          ${m.photo
            ? `<img src="${u(m.photo)}" alt="${esc(m.name)}, ${esc(m.role)}" loading="lazy" class="size-full object-cover object-top transition duration-700 group-hover:scale-105" />`
            : `<span class="absolute inset-0 grid place-items-center text-5xl font-black text-snow/90">${m.initials}</span>`}
        </div>
        <h3 class="mt-5 text-xl font-bold">${m.name}</h3>
        <p class="text-sm text-slate">${m.role}</p>
        ${m.bio ? `<p class="mt-3 text-sm leading-relaxed text-snow/70">${esc(m.bio)}</p>` : ''}
      </li>`).join('')}
    </ul>`);

  /* ---------- Testimonials ---------- */
  R.testimonials = ({ kind = 'client', slots = 3 } = {}) => {
    const list = kind === 'student' ? STUDENT_TESTIMONIALS : TESTIMONIALS;
    const initialsOf = (n) => String(n || '').split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const avatar = (t) => t.photo
      ? `<img src="${u(t.photo)}" alt="${esc(t.name)}" class="size-12 shrink-0 rounded-full object-cover ring-2 ring-wine/60" loading="lazy" />`
      : `<span aria-hidden="true" class="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-wine to-slate text-sm font-black">${esc(initialsOf(t.name))}</span>`;
    const card = (t) => `
      <li data-spotlight class="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate/30 bg-ink/70 p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70 hover:shadow-xl hover:shadow-wine/20">
        <span aria-hidden="true" class="pointer-events-none absolute -top-3 right-5 text-[8rem] leading-none font-black text-wine/20 select-none">”</span>
        ${t.video ? `<div class="relative mb-5 overflow-hidden rounded-2xl bg-night ring-1 ring-slate/30">${/\.(mp4|webm|mov)(\?|$)/i.test(t.video)
          ? `<video src="${u(t.video)}" controls preload="metadata" playsinline class="aspect-video w-full"></video>`
          : `<iframe src="${esc(t.video)}" title="Video testimonial from ${esc(t.name)}" loading="lazy" allowfullscreen class="aspect-video w-full"></iframe>`}</div>` : ''}
        <blockquote class="relative flex-1 text-lg leading-relaxed text-snow/90">${esc(t.quote)}</blockquote>
        <div class="relative mt-7 flex items-center gap-4 border-t border-slate/20 pt-5">
          ${avatar(t)}
          <div class="min-w-0">
            <p class="font-bold">${esc(t.name)}</p>
            <p class="text-sm text-slate">${esc(kind === 'student' ? t.course : [t.company, t.project].filter(Boolean).join(' · '))}</p>
          </div>
          ${t.logo ? `<img src="${u(t.logo)}" alt="${esc(t.company || '')} logo" class="ml-auto h-8 max-w-24 object-contain" loading="lazy" />` : ''}
        </div>
      </li>`;
    const empty = () => `
      <li class="relative flex h-full flex-col overflow-hidden rounded-3xl border border-dashed border-slate/50 bg-ink/40 p-7 transition duration-300 hover:border-wine/70">
        <span aria-hidden="true" class="pointer-events-none absolute -top-3 right-5 text-[8rem] leading-none font-black text-slate/15 select-none">”</span>
        ${kind === 'student' ? '' : `<div class="relative mb-5 grid aspect-video place-items-center rounded-2xl border border-dashed border-slate/40"><span class="text-center">${ph('Video testimonial', 'optional')}</span></div>`}
        <p class="relative flex-1">${ph(kind === 'student' ? 'Student feedback' : 'Client feedback')}</p>
        <div class="relative mt-7 flex items-center gap-4 border-t border-slate/20 pt-5">
          <span aria-hidden="true" class="grid size-12 shrink-0 place-items-center rounded-full border border-dashed border-slate/50 text-slate">▣</span>
          <div class="min-w-0 space-y-1.5">
            <p>${ph(kind === 'student' ? 'Student name' : 'Client name')}</p>
            <p>${ph(kind === 'student' ? 'Course' : 'Business / brand')}</p>
          </div>
        </div>
      </li>`;
    out(`<ul data-stagger class="mx-auto mt-12 grid max-w-6xl gap-5 px-6 md:grid-cols-2 lg:grid-cols-3">
      ${list.length ? list.map(card).join('') : Array.from({ length: slots }, empty).join('')}
    </ul>`);
  };

  /* ---------- Stats ---------- */
  R.stats = () => out(`
    <dl data-stagger class="mx-auto mt-12 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-5">
      ${STATS.map((s) => `
      <div data-spotlight class="rounded-2xl border border-slate/30 bg-ink/70 p-6 text-center backdrop-blur-xl">
        <dd class="text-4xl font-black tracking-tight">${s.value ? esc(s.value) : ph('Number')}</dd>
        <dt class="mt-3 text-sm text-snow/60">${s.label}</dt>
      </div>`).join('')}
    </dl>`);

  /* ---------- Portfolio: case studies ---------- */
  // Every case study tells the story in six steps, with the real screenshots beside it as proof.
  // Client names, personal details and dates are never shown (proof images are cropped/pixelated first).
  const STEPS = [['overview', 'Project overview'], ['objective', 'The objective'], ['challenge', 'The challenge'], ['strategy', 'Our strategy'], ['execution', 'Execution'], ['results', 'Results']];
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []);
  const stepBody = (v, key) => {
    const list = asList(v);
    if (!list.length) return `<p class="mt-2">${ph('Details', 'to be confirmed')}</p>`;
    if (list.length === 1 && key !== 'results') return `<p class="mt-2 leading-relaxed text-snow/75">${esc(list[0])}</p>`;
    return `<ul class="mt-3 space-y-2.5">${list.map((t) => `<li class="flex gap-3 leading-relaxed ${key === 'results' ? 'font-semibold text-snow' : 'text-snow/75'}"><span aria-hidden="true" class="${key === 'results' ? 'text-wine' : 'text-slate'}">${key === 'results' ? '✓' : '→'}</span><span>${esc(t)}</span></li>`).join('')}</ul>`;
  };
  const highlightTiles = (p, n = 4) => `
    <ul class="grid gap-3 ${n > 2 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-2'}">
      ${(p.highlights || []).slice(0, n).map((h) => `
      <li class="rounded-2xl border border-wine/60 bg-wine/15 p-5">
        <p class="text-3xl font-black tracking-tight sm:text-4xl">${esc(h.value)}</p>
        <p class="mt-1.5 text-sm leading-snug text-snow/70">${esc(h.label)}</p>
      </li>`).join('')}
    </ul>`;
  // Designed charts built from the real numbers in each case (never invented values).
  const fmtNum = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const dataVisual = (v) => {
    if (!v) return '';
    const head = `<p class="${EYEBROW}">${esc(v.title)}</p>${v.sub ? `<p class="mt-1 text-xs text-snow/50">${esc(v.sub)}</p>` : ''}`;
    let body = '';
    if (v.kind === 'funnel') {
      const max = Math.max(...v.items.map((i) => i.value));
      body = `<ul class="mt-5 space-y-2.5">${v.items.map((i) => `
        <li>
          <div class="mx-auto rounded-xl bg-gradient-to-r from-wine to-slate px-4 py-3 text-center shadow-lg shadow-wine/20" style="width:${Math.max(58, Math.round((i.value / max) * 100))}%">
            <p class="text-xl font-black tracking-tight">${fmtNum(i.value)}<span class="ml-1.5 text-xs font-semibold text-snow/80">${esc(v.unit || '')}</span></p>
            <p class="text-xs font-semibold text-snow/85">${esc(i.label)}</p>
          </div>
          ${i.note ? `<p class="mt-1.5 text-center text-xs text-snow/50">${esc(i.note)}</p>` : ''}
        </li>`).join('')}</ul>`;
    } else if (v.kind === 'return') {
      body = `<div class="mt-5 space-y-3">
        <div><div class="flex justify-between text-sm"><span class="text-snow/70">Spent on ads</span><span class="font-bold">${esc(v.spentLabel)}</span></div>
          <div class="mt-1.5 h-3 rounded-full bg-night/70"><div class="h-full rounded-full bg-slate/70" style="width:${Math.max(6, Math.round(100 / v.back))}%"></div></div></div>
        <div><div class="flex justify-between text-sm"><span class="text-snow/70">Came back in sales</span><span class="font-bold">${esc(v.backLabel)}</span></div>
          <div class="mt-1.5 h-3 rounded-full bg-night/70"><div class="h-full rounded-full bg-gradient-to-r from-wine to-slate" style="width:100%"></div></div></div>
        ${v.note ? `<p class="text-xs text-snow/50">${esc(v.note)}</p>` : ''}
      </div>`;
    } else {
      const max = Math.max(...v.items.map((i) => i.value));
      body = `<ul class="mt-5 space-y-3.5">${v.items.map((i) => `
        <li>
          <div class="flex items-baseline justify-between gap-3 text-sm"><span class="text-snow/75">${esc(i.label)}</span><span class="font-black">${fmtNum(i.value)}<span class="ml-1 text-xs font-semibold text-snow/55">${esc(v.unit || '')}</span></span></div>
          <div class="mt-1.5 h-2.5 rounded-full bg-night/70"><div class="h-full rounded-full bg-gradient-to-r from-wine to-slate" style="width:${Math.max(4, Math.round((i.value / max) * 100))}%"></div></div>
          ${i.note ? `<p class="mt-1 text-xs text-snow/45">${esc(i.note)}</p>` : ''}
        </li>`).join('')}</ul>`;
    }
    return `<div class="rounded-2xl border border-slate/30 bg-ink/60 p-5 sm:p-6">${head}${body}${v.footer ? `<p class="mt-5 border-t border-slate/20 pt-3 text-xs leading-relaxed text-snow/50">${esc(v.footer)}</p>` : ''}</div>`;
  };

  // Source screenshots sit in one consistent frame, as supporting evidence under the designed chart.
  const proofFigure = (pr, title) => `
    <li>
      <div
         class="block h-full overflow-hidden rounded-xl border border-slate/30 bg-night">
        <div class="flex items-center gap-1.5 border-b border-slate/20 bg-ink px-3 py-1.5">
          <span aria-hidden="true" class="size-1.5 rounded-full bg-wine"></span><span aria-hidden="true" class="size-1.5 rounded-full bg-slate/60"></span><span aria-hidden="true" class="size-1.5 rounded-full bg-slate/30"></span>
          <span class="ml-1.5 truncate text-[10px] font-semibold tracking-[0.18em] text-slate uppercase">${esc(pr.label || 'Meta Ads')}</span>
        </div>
        <div class="overflow-hidden bg-night"><img src="${u(pr.src)}" alt="${esc(pr.caption || 'Result screenshot')}" loading="lazy" class="${pr.whole ? 'mx-auto max-h-80 w-auto object-contain' : 'max-h-40 w-full object-cover object-top'}" /></div>
        ${pr.caption ? `<p class="px-3 py-2.5 text-xs leading-relaxed text-snow/55">${esc(pr.caption)}</p>` : ''}
      </div>
    </li>`;

  const caseStudy = (p) => `
    <article id="${esc(p.id)}" data-spotlight class="${CARD} scroll-mt-28 p-6 sm:p-10">
      <header>
        <ul class="flex flex-wrap gap-2">
          ${[p.type, p.industry, ...(p.services || [])].filter(Boolean).map((t, i) => `<li class="${CHIP} text-xs ${i === 0 ? 'border-wine bg-wine/30 text-snow' : ''}">${esc(t)}</li>`).join('')}
        </ul>
        <h3 data-split class="mt-5 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">${masked(p.title)}</h3>
        <p class="mt-4 text-sm text-slate">Client: ${esc(p.client || 'Confidential')} · name kept confidential</p>
      </header>
      <div class="mt-8">${highlightTiles(p)}</div>
      <div class="mt-10 grid gap-10 border-t border-slate/20 pt-10 lg:grid-cols-[1.15fr_1fr]">
        <ol class="relative space-y-8 border-l border-slate/30 pl-8">
          ${STEPS.map(([key, label], i) => `
          <li class="relative">
            <span aria-hidden="true" class="absolute top-0 -left-[2.85rem] grid size-7 place-items-center rounded-full text-xs font-black ring-4 ring-night ${key === 'results' ? 'bg-wine text-snow' : 'bg-ink text-slate border border-slate/40'}">${pad(i + 1)}</span>
            <h4 class="${EYEBROW}">${label}</h4>
            ${stepBody(p[key], key)}
          </li>`).join('')}
        </ol>
        <div class="space-y-8">
          ${(p.visuals || []).map(dataVisual).join('')}
          <div>
            <p class="${EYEBROW}">Source screenshots</p>
            <p class="mt-2 text-sm text-snow/55">Taken straight from the ad accounts. Names, logos and dates are hidden for privacy.</p>
            <ul class="mt-4 grid gap-3 ${(p.proofs || []).length > 1 ? 'grid-cols-2' : 'max-w-xs'}">${(p.proofs || []).map((pr) => proofFigure(pr, p.title)).join('')}</ul>
          </div>
        </div>
      </div>
    </article>`;

  const featuredCard = (p) => `
    <li>
      <a href="${u('portfolio.html#' + p.id)}" data-spotlight
         class="group grid h-full gap-8 overflow-hidden rounded-3xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70 hover:shadow-xl hover:shadow-wine/20 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p class="${EYEBROW}">${esc(p.type || '')}${p.industry ? ' · ' + esc(p.industry) : ''}</p>
          <h3 class="mt-3 text-2xl font-black tracking-tight sm:text-4xl">${esc(p.title)}</h3>
          <div class="mt-6">${highlightTiles(p, 2)}</div>
          <span class="mt-7 inline-flex items-center gap-1.5 font-semibold text-snow/85 transition group-hover:text-snow">Read the case study <span class="transition-transform duration-300 group-hover:translate-x-1">→</span></span>
        </div>
        ${((covers) => covers.length > 1
          ? `<div class="grid grid-cols-2 gap-3">${covers.slice(0, 2).map((src, i) => `<img src="${u(src)}" alt="" loading="lazy" class="max-h-44 w-full rounded-2xl border border-slate/30 object-cover object-top ${i ? 'mt-8' : ''} aspect-[3/4] transition duration-500 group-hover:scale-[1.02]" />`).join('')}</div>`
          : covers.length ? `<img src="${u(covers[0])}" alt="" loading="lazy" class="max-h-44 w-full rounded-2xl border border-slate/30 bg-snow object-cover object-top transition duration-500 group-hover:scale-[1.02]" />` : '')(p.cover || (p.proofs || []).map((pr) => pr.src))}
      </a>
    </li>`;

  const slot = () => `
    <li>
      <article class="flex h-full flex-col overflow-hidden rounded-3xl border border-dashed border-slate/50 bg-ink/40 transition duration-300 hover:border-wine/70">
        <div class="grid aspect-[4/3] place-items-center border-b border-dashed border-slate/40">${ph('Project screenshots')}</div>
        <div class="flex-1 space-y-4 p-6">
          <p>${ph('Project / brand')}</p>
          ${['Objective', 'Strategy', 'Execution'].map((l) => `<div><p class="${EYEBROW}">${l}</p><p class="mt-1.5">${ph(l)}</p></div>`).join('')}
          <div class="rounded-2xl border border-dashed border-slate/50 p-4"><p class="${EYEBROW}">Actual results</p><p class="mt-1.5">${ph('Verified results')}</p></div>
        </div>
      </article>
    </li>`;

  R.portfolio = ({ featured = false } = {}) => {
    if (featured) {
      out(PROJECTS.length
        ? `<ul data-stagger class="mx-auto grid max-w-6xl gap-5 px-6">${PROJECTS.slice(0, 2).map(featuredCard).join('')}</ul>`
        : `<ul data-stagger class="mx-auto grid max-w-6xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-3">${Array.from({ length: 3 }, slot).join('')}</ul>`);
      return;
    }
    if (!PROJECTS.length) {
      out(`<ul data-stagger class="mx-auto grid max-w-6xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-3">${Array.from({ length: 3 }, slot).join('')}</ul>`);
      return;
    }
    // One section per type of work, in the order the projects are listed.
    const types = [...new Set(PROJECTS.map((p) => p.type || 'Client work'))];
    out(`
      <div class="mx-auto max-w-6xl px-6">
        ${types.length > 1 ? `
        <nav aria-label="Types of work" class="flex flex-wrap justify-center gap-2.5 pb-12">
          ${types.map((t) => `<a href="#work-${slug(t)}" class="${CHIP} transition hover:border-wine hover:bg-wine/20 hover:text-snow">${esc(t)}</a>`).join('')}
        </nav>` : ''}
        <div class="space-y-20">
          ${types.map((t) => {
            const list = PROJECTS.filter((p) => (p.type || 'Client work') === t);
            return `
          <section id="work-${slug(t)}" class="scroll-mt-28" aria-label="${esc(t)}">
            <div class="mb-8 flex items-end justify-between gap-4 border-b border-slate/20 pb-4">
              <h2 class="text-2xl font-black tracking-tight sm:text-3xl">${esc(t)}</h2>
              <p class="text-sm text-slate">${list.length} case ${list.length === 1 ? 'study' : 'studies'}</p>
            </div>
            <div class="space-y-10">${list.map(caseStudy).join('')}</div>
          </section>`;
          }).join('')}
        </div>
        <p class="mx-auto mt-16 max-w-2xl rounded-2xl border border-slate/30 bg-ink/60 px-6 py-5 text-center text-snow/70">
          We only publish results we can show proof for. New case studies are added as client projects are completed.
        </p>
      </div>`);
  };


  /* ---------- Gallery placeholders (Content & Creative) ---------- */
  R.mediaSlots = (slots) => out(`
    <ul data-stagger class="mx-auto mt-12 grid max-w-6xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-3">
      ${slots.map((s) => `
      <li class="${s.tall ? 'sm:row-span-2' : ''}">
        <div class="grid h-full min-h-56 place-items-center rounded-3xl border border-dashed border-slate/50 bg-ink/40 p-6 text-center transition duration-300 hover:border-wine/70">
          <div>
            <span aria-hidden="true" class="mx-auto grid size-12 place-items-center rounded-full border border-slate/40 text-slate">${s.type === 'video' ? '▶' : '▣'}</span>
            <p class="mt-4 font-semibold text-snow/80">${s.label}</p>
            <p class="mt-2">${ph(s.type === 'video' ? 'Video' : 'Image')}</p>
          </div>
        </div>
      </li>`).join('')}
    </ul>`);

  /* ---------- Feature grid (generic icon-less cards) ---------- */
  R.features = (items, { cols = 'sm:grid-cols-2 lg:grid-cols-3' } = {}) => out(`
    <ul data-stagger class="mx-auto mt-12 grid max-w-6xl gap-4 px-6 ${cols}">
      ${items.map((f, i) => `
      <li data-spotlight class="rounded-2xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70 sm:p-7">
        <span class="text-sm font-black text-slate">${pad(i + 1)}</span>
        <h3 class="mt-3 text-lg font-bold">${f.title}</h3>
        ${f.text ? `<p class="mt-2 text-sm leading-relaxed text-snow/65">${f.text}</p>` : ''}
      </li>`).join('')}
    </ul>`);

  /* ---------- Simple numbered steps (horizontal) ---------- */
  R.steps = (items) => out(`
    <ol data-stagger class="mx-auto mt-12 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-${items.length}">
      ${items.map((s, i) => `
      <li data-spotlight class="relative rounded-2xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70">
        <span class="grid size-10 place-items-center rounded-full bg-gradient-to-br from-wine to-slate text-sm font-black">${pad(i + 1)}</span>
        <h3 class="mt-4 font-bold">${s.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-snow/60">${s.text}</p>
      </li>`).join('')}
    </ol>`);

  /* ---------- Consultation packages ----------
     On the Consultation page the buttons open the booking form (data-book).
     Elsewhere (e.g. Home) they link to consultation.html?package=… */
  R.packages = (o) => out(packagesHtml(o));
  function packagesHtml({ onPage = false } = {}) {
    return `
    <ul data-stagger class="mx-auto mt-12 grid max-w-5xl gap-6 px-6 md:grid-cols-2">
      ${PACKAGES.map((p) => `
      <li>
        <article data-spotlight data-tilt="4" class="relative flex h-full flex-col overflow-hidden rounded-3xl border ${p.featured ? 'border-wine/70 shadow-2xl shadow-wine/20' : 'border-slate/30'} bg-ink/70 p-8 backdrop-blur-xl transition-colors duration-300 hover:border-wine sm:p-10">
          ${p.featured ? '<div aria-hidden="true" class="absolute -top-20 -right-20 size-56 rounded-full bg-wine/30 blur-3xl"></div>' : ''}
          <div class="relative flex items-center justify-between gap-4">
            <p class="${EYEBROW}">${p.label}</p>
            ${p.featured ? '<span class="rounded-full bg-wine px-3 py-1 text-xs font-semibold tracking-wide">Extended session</span>' : ''}
          </div>
          <h3 class="relative mt-4 text-3xl font-black tracking-tight sm:text-4xl">${p.duration}</h3>
          <p class="relative mt-1 text-snow/60">One-to-one session</p>
          <p class="relative mt-6 flex items-baseline gap-2">
            <span class="text-5xl font-black tracking-tight">${p.price.replace(/^PKR\s*/, '')}</span>
            <span class="text-lg font-semibold text-slate">PKR</span>
          </p>
          <dl class="relative mt-6 grid grid-cols-2 gap-3 border-y border-slate/20 py-4 text-sm">
            <div><dt class="text-slate">Duration</dt><dd class="font-semibold">${p.duration}</dd></div>
            <div><dt class="text-slate">Price</dt><dd class="font-semibold">${p.price}</dd></div>
          </dl>
          <ul class="relative mt-6 flex-1 space-y-3">${p.features.map(check).join('')}</ul>
          <div class="relative mt-8">
            ${onPage
              ? `<button type="button" data-book="${p.id}" data-magnetic
                   class="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-wine px-7 py-3.5 font-semibold tracking-wide text-snow uppercase shadow-lg shadow-wine/30 transition duration-300 hover:shadow-xl hover:shadow-wine/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-snow">
                   <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-snow/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
                   <span class="relative">Book this session</span>
                   <span class="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
                 </button>`
              : btn(u('consultation.html?package=' + p.id + '#booking'), 'Book this session')}
          </div>
        </article>
      </li>`).join('')}
    </ul>`;
  }

  /* ---------- Payment method cards with copy buttons ---------- */
  R.paymentCards = () => out(`
    <div data-stagger class="grid gap-5 lg:grid-cols-2">
      ${PAYMENT_METHODS.map((m) => `
      <article data-spotlight class="rounded-3xl border border-slate/30 bg-night/60 p-6 sm:p-7">
        <div class="flex items-center gap-4">
          <span aria-hidden="true" class="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-wine to-slate text-lg font-black">${m.name === 'EasyPaisa' ? 'EP' : 'BA'}</span>
          <div>
            <h3 class="text-xl font-bold">${m.name}</h3>
            ${m.subtitle ? `<p class="text-sm text-slate">${m.subtitle}</p>` : ''}
          </div>
        </div>
        <dl class="mt-6 space-y-4">
          ${m.rows.map(([label, value, copy]) => `
          <div class="flex items-center justify-between gap-3 border-b border-slate/20 pb-4 last:border-0 last:pb-0">
            <div class="min-w-0">
              <dt class="text-xs tracking-[0.2em] text-slate uppercase">${label}</dt>
              <dd class="mt-1 text-base font-semibold tracking-wide break-all tabular-nums sm:text-lg">${esc(value)}</dd>
            </div>
            ${copy ? `<button type="button" data-copy="${esc(value)}" aria-label="Copy ${label.toLowerCase()} ${esc(value)}"
                 class="shrink-0 rounded-full border border-slate/50 px-4 py-2 text-sm font-semibold text-snow/90 transition duration-300 hover:border-snow hover:bg-snow/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow">
                 <span data-copy-label>Copy</span></button>` : ''}
          </div>`).join('')}
        </dl>
      </article>`).join('')}
    </div>`);

  /* ---------- Home: consultation teaser ---------- */
  R.consultationTeaser = () => out(`
    <section class="py-20">
      <div class="mx-auto max-w-6xl px-6">${sectionHead({ eyebrow: 'Consultation', title: 'One-to-One Consultation & Mentorship', intro: 'Get personalized guidance, practical insights and strategic direction based on your business goals, challenges and current situation.' })}</div>
      ${packagesHtml()}
      <div class="mt-10 text-center">${ghost(u('consultation.html'), 'Learn about consultations')}</div>
    </section>`);

  /* ---------- Course inquiry form (Courses page) ---------- */
  R.courseInquiry = () => out(`
    <section id="enquire" class="mx-auto max-w-3xl scroll-mt-28 px-6 py-20">
      <div data-stack data-spotlight class="${CARD} p-8 sm:p-10">
        ${S.badge('Ask us', 1, 'mb-6')}
        <h2 data-split class="text-3xl font-black tracking-tight">${masked('Course inquiry')}</h2>
        <p class="mt-2 text-snow/60">Ask about any course, and we’ll share the details as soon as they’re confirmed.</p>
        <form id="course-form" data-subject="New course inquiry" data-stagger class="mt-8 grid gap-5 sm:grid-cols-2" novalidate onsubmit="return false">
          <div class="sm:col-span-2">
            <label for="c-name" class="mb-1.5 block text-sm font-medium text-snow/80">Full name</label>
            <input id="c-name" name="name" type="text" autocomplete="name" required placeholder="Your full name" class="field" />
            <p class="error mt-1.5 hidden text-sm text-[#ff6b8f]" data-for="name"></p>
          </div>
          <div>
            <label for="c-email" class="mb-1.5 block text-sm font-medium text-snow/80">Email address</label>
            <input id="c-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com" class="field" />
            <p class="error mt-1.5 hidden text-sm text-[#ff6b8f]" data-for="email"></p>
          </div>
          <div>
            <label for="c-phone" class="mb-1.5 block text-sm font-medium text-snow/80">Phone number</label>
            <input id="c-phone" name="phone" type="tel" autocomplete="tel" required placeholder="+92 300 1234567" class="field" />
            <p class="error mt-1.5 hidden text-sm text-[#ff6b8f]" data-for="phone"></p>
          </div>
          <div class="sm:col-span-2">
            <label for="c-service" class="mb-1.5 block text-sm font-medium text-snow/80">Course</label>
            <div class="relative">
              <select id="c-service" name="service" required class="field appearance-none pr-10 invalid:text-slate">
                <option value="" disabled selected>Choose a course…</option>
                ${COURSES.map((c) => `<option>${esc(c.inquiry)}</option>`).join('')}
              </select>
              <span aria-hidden="true" class="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-slate">▾</span>
            </div>
            <p class="error mt-1.5 hidden text-sm text-[#ff6b8f]" data-for="service"></p>
          </div>
          <div class="sm:col-span-2">
            <label for="c-message" class="mb-1.5 block text-sm font-medium text-snow/80">Message</label>
            <textarea id="c-message" name="message" rows="4" required placeholder="What would you like to know?" class="field resize-y"></textarea>
            <p class="error mt-1.5 hidden text-sm text-[#ff6b8f]" data-for="message"></p>
          </div>
          <button type="submit" data-magnetic class="group relative mt-2 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-wine px-8 py-3.5 font-semibold text-snow shadow-lg shadow-wine/30 transition duration-300 hover:shadow-xl hover:shadow-wine/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-snow sm:col-span-2">
            <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-snow/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
            <span class="relative" data-label>Send inquiry</span>
            <span class="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </form>
        <div data-form-status role="status" aria-live="polite" hidden></div>
      </div>
    </section>`);

  window.R = R;
})();
