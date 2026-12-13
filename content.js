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
      summary: 'Strategic advertising campaigns designed to reach the right audience, generate leads, and improve business performance.',
      description: 'We plan, launch and manage advertising campaigns designed to reach the right audience, generate qualified leads and improve business performance. Every campaign starts with a clear strategy and is refined using real performance data, so your budget works harder over time.',
      includes: ['Meta Ads campaign management', 'Google Ads campaigns', 'Audience research & targeting', 'Campaign strategy & funnel planning', 'Retargeting campaigns', 'Ad creative strategy', 'Performance tracking & optimization'],
      tools: ['Meta Ads Manager', 'Google Ads', 'Google Analytics 4', 'Google Sheets'],
      outcomes: ['Reach the people most likely to become customers', 'Generate more qualified leads and enquiries', 'See clearly what your ad spend is returning', 'Campaigns that keep improving through testing'],
    },
    {
      id: 'social-media-management',
      name: 'Social Media Management',
      summary: 'Helping businesses establish a consistent online presence through strategic content planning, account management, and audience engagement.',
      description: 'We help businesses build a consistent, professional presence on social media through strategic content planning, day-to-day account management and genuine audience engagement. Your pages stay active, on-brand and aligned with your business goals.',
      includes: ['Social media strategy', 'Monthly content calendars', 'Account setup & profile optimization', 'Post scheduling & publishing', 'Community & comment management', 'Brand voice & positioning', 'Monthly performance review'],
      tools: ['Meta Business Suite', 'Canva', 'CapCut', 'Google Sheets'],
      outcomes: ['A consistent, recognizable brand presence', 'Stronger engagement with your audience', 'More time to focus on running your business', 'Social channels that support your sales goals'],
    },
    {
      id: 'website-development',
      name: 'Website Development',
      summary: 'Building modern, responsive, and user-friendly websites that support business objectives and improve customer experience.',
      description: 'We build modern, responsive and user-friendly websites and online stores that support your business objectives. From focused landing pages to complete e-commerce stores, every site is built to work on every device and guide visitors toward action.',
      includes: ['Shopify store setup & design', 'WordPress websites', 'WooCommerce stores', 'Landing pages for campaigns', 'Mobile-responsive design', 'Speed & website optimization', 'Analytics & tracking setup'],
      tools: ['Shopify', 'WordPress', 'WooCommerce', 'Google Analytics 4'],
      outcomes: ['A professional website that builds trust', 'A smooth experience for customers on any device', 'Pages designed to turn visitors into enquiries and sales', 'A site you can manage and grow with your business'],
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
      id: 'content-creation',
      name: 'Content Creation',
      page: 'content-creative.html',
      summary: 'Developing creative and engaging content that communicates brand value and captures audience attention.',
      description: 'We develop creative, engaging content that communicates your brand’s value and captures attention. From ideas and scripts to finished visuals and videos, every piece is made with a clear purpose and a clear audience in mind.',
      includes: ['Content ideation', 'Video scripting', 'Storytelling & messaging', 'Short-form video & Reels content', 'Creative direction', 'Graphic design for social media', 'Repurposing content across platforms'],
      tools: ['Canva', 'Adobe Photoshop', 'CapCut'],
      outcomes: ['Content that stops the scroll', 'A clear, consistent brand voice', 'More engagement, saves and shares', 'A steady library of on-brand content'],
    },
    {
      id: 'content-marketing',
      name: 'Content Marketing',
      page: 'content-creative.html',
      summary: 'Building content strategies that attract the right audience, establish trust, generate engagement, and support long-term business growth.',
      description: 'We build content strategies that attract the right audience, establish trust and support long-term growth. Instead of posting at random, every piece of content has a job: to inform, to build credibility or to move people closer to buying.',
      includes: ['Content strategy', 'Audience research', 'Content planning & calendars', 'Content distribution across channels', 'Organic growth strategy', 'Content performance analysis'],
      tools: ['Google Analytics 4', 'Meta Business Suite', 'Google Sheets', 'Google Workspace'],
      outcomes: ['Steady organic audience growth', 'Trust and authority in your industry', 'Content that supports sales, not just likes', 'Less reliance on paid advertising over time'],
    },
    {
      id: 'creative-design',
      name: 'Creative & Design Solutions',
      summary: 'Creating visual identities and digital creatives that help brands communicate effectively and maintain a consistent image.',
      description: 'We create visual identities and digital creatives that help brands communicate clearly and look consistent everywhere they appear. Good design makes your message easier to understand and your brand easier to remember.',
      includes: ['Brand design & visual identity', 'Ad creatives for Meta & Google', 'Social media graphics', 'Visual communication & presentations', 'Creative strategy', 'Brand guidelines for consistency'],
      tools: ['Adobe Photoshop', 'Canva'],
      outcomes: ['A professional, consistent brand image', 'Ads and posts that communicate at a glance', 'Visuals that reflect your brand’s value', 'Design you can reuse across every channel'],
    },
    {
      id: 'growth-consulting',
      name: 'Business & Growth Consulting',
      summary: 'Helping businesses understand their challenges, identify growth opportunities, and develop practical strategies.',
      description: 'We help businesses understand their challenges, spot growth opportunities and turn them into practical, step-by-step strategies. It’s a focused, honest look at what’s working, what isn’t and what to do next.',
      includes: ['Business & marketing strategy', 'Marketing audits', 'E-commerce consulting', 'Growth planning & roadmaps', 'Conversion optimization', 'Pricing & unit economics review'],
      tools: ['Google Analytics 4', 'Google Sheets', 'Google Workspace'],
      outcomes: ['A clear picture of where your business stands', 'Prioritized growth opportunities', 'A practical plan you can act on', 'Better decisions backed by data'],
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
      ],
      outcomes: ['Explain how digital marketing supports business goals', 'Research and define a target audience', 'Plan a campaign from goal to launch', 'Set up campaigns on Meta Ads and Google Ads', 'Read campaign results and decide what to improve'],
      audience: ['Beginners starting a career in digital marketing', 'Business owners who want to market their own business', 'Students and recent graduates', 'Freelancers adding marketing to their skill set'],
      skills: ['Audience research', 'Campaign planning', 'Meta Ads', 'Google Ads', 'Social media marketing', 'Performance analysis'],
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
      ],
      outcomes: ['Generate a steady stream of content ideas', 'Write hooks that capture attention', 'Structure content with storytelling frameworks', 'Script short-form videos and Reels', 'Plan content with a clear creative direction'],
      audience: ['Aspiring content creators', 'Business owners creating their own content', 'Social media managers and marketers', 'Freelancers offering content services'],
      skills: ['Content ideation', 'Hook writing', 'Storytelling', 'Video scripting', 'Reels strategy', 'Creative direction'],
      details: blankDetails(),
    },
    {
      slug: 'freelancing',
      name: 'Freelancing & Digital Skills',
      inquiry: 'Freelancing & Digital Skills',
      tagline: 'Turn digital skills into professional opportunities.',
      intro: 'This course helps you turn digital skills into a professional freelancing practice: choosing and developing your skills, positioning yourself, building a portfolio, finding and winning clients, and working with them professionally.',
      modules: [
        { title: 'Getting Started', summary: 'How freelancing works and which skills to build first.', topics: ['Freelancing Fundamentals', 'Skill Development'] },
        { title: 'Positioning & Portfolio', summary: 'Presenting yourself and your work so clients understand your value.', topics: ['Personal Positioning', 'Portfolio Building'] },
        { title: 'Winning Clients', summary: 'Finding the right clients and writing proposals that get responses.', topics: ['Client Acquisition', 'Proposal Writing'] },
        { title: 'Working Professionally', summary: 'Communicating clearly and running projects smoothly.', topics: ['Client Communication', 'Professional Workflows'] },
      ],
      outcomes: ['Understand how freelancing works in practice', 'Choose and develop a marketable skill', 'Build a portfolio that shows your value', 'Find clients and write strong proposals', 'Communicate and manage projects professionally'],
      audience: ['Students and graduates', 'Professionals exploring freelance work', 'People building their first digital skills', 'Beginner freelancers who want more clients'],
      skills: ['Portfolio building', 'Client acquisition', 'Proposal writing', 'Client communication', 'Personal positioning', 'Workflow management'],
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
    { name: 'Laiqa', role: 'Content Strategist', initials: 'L', photo: '', bio: '' },
    { name: 'Zeeshan', role: 'IT Developer & Marketer', initials: 'Z', photo: '', bio: '' },
    { name: 'Hafsa Asif', role: 'Graphic Designer & Storyteller', initials: 'HA', photo: '', bio: '' },
    { name: 'Fatima Ashraf', role: 'Creative Strategist', initials: 'FA', photo: '', bio: '' },
  ];

  /* =================================================================
     7. PORTFOLIO  ✏️ approved client projects only (no personal/family brands)
     Each project: { title, category, industry, description, images: ['images/work/x.jpg'], services: [], results: '' }
     `category` must be one of PORTFOLIO_CATEGORIES.
     ================================================================= */
  const PORTFOLIO_CATEGORIES = ['Website Development', 'Performance Marketing', 'Social Media Management', 'Personal Branding', 'Graphic Design', 'Content Creation', 'Brand Strategy'];
  const PROJECTS = [];

  /* =================================================================
     8. TESTIMONIALS  ✏️ real feedback only
     Client: { quote, name, company, project, photo }   Student: { quote, name, course, photo }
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
              <p class="font-black text-slate">${pad(i + 1)} <span class="text-snow/30">/ ${pad(SERVICES.length)}</span></p>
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
  R.servicesOverview = () => out(`
    <ul data-stagger class="mx-auto mt-14 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
      ${SERVICES.map((s, i) => `
      <li>
        <a href="${u('services.html#' + s.id)}" data-spotlight
           class="group flex h-full flex-col rounded-2xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70 hover:shadow-xl hover:shadow-wine/20">
          <span class="text-sm font-black text-slate">${pad(i + 1)}</span>
          <span class="mt-3 text-lg font-bold">${s.name}</span>
          <span class="mt-2 flex-1 text-sm leading-relaxed text-snow/60">${s.summary}</span>
          <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-snow/80 transition group-hover:text-snow">Explore <span class="transition-transform duration-300 group-hover:translate-x-1">→</span></span>
        </a>
      </li>`).join('')}
    </ul>`);

  /* ---------- Courses: cards ---------- */
  R.courseCards = ({ compact = false } = {}) => out(`
    <ul data-stagger class="mx-auto mt-14 grid max-w-6xl gap-5 px-6 ${compact ? 'sm:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}">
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
    <ul data-stagger class="mx-auto mt-12 grid max-w-6xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
      ${TEAM.map((m) => `
      <li data-spotlight class="group flex flex-col rounded-3xl border border-slate/30 bg-ink/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70 hover:shadow-xl hover:shadow-wine/20">
        <div class="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-wine/70 to-slate/60">
          ${m.photo
            ? `<img src="${u(m.photo)}" alt="${esc(m.name)}, ${esc(m.role)}" loading="lazy" class="size-full object-cover transition duration-700 group-hover:scale-105" />`
            : `<span class="absolute inset-0 grid place-items-center text-5xl font-black text-snow/90">${m.initials}</span>
               <span class="absolute inset-x-3 bottom-3 text-center">${ph('Photo')}</span>`}
        </div>
        <h3 class="mt-5 text-xl font-bold">${m.name}</h3>
        <p class="text-sm text-slate">${m.role}</p>
        <p class="mt-3 text-sm leading-relaxed text-snow/70">${m.bio ? esc(m.bio) : ph('Short bio')}</p>
      </li>`).join('')}
    </ul>`);

  /* ---------- Testimonials ---------- */
  R.testimonials = ({ kind = 'client', slots = 3 } = {}) => {
    const list = kind === 'student' ? STUDENT_TESTIMONIALS : TESTIMONIALS;
    const card = (t) => `
      <li data-spotlight class="flex h-full flex-col rounded-3xl border border-slate/30 bg-ink/70 p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-wine/70">
        <span aria-hidden="true" class="text-5xl leading-none font-black text-wine">“</span>
        <blockquote class="mt-2 flex-1 text-snow/85">${esc(t.quote)}</blockquote>
        <div class="mt-6 flex items-center gap-3 border-t border-slate/20 pt-5">
          ${t.photo ? `<img src="${u(t.photo)}" alt="" class="size-11 rounded-full object-cover" loading="lazy" />` : ''}
          <div>
            <p class="font-bold">${esc(t.name)}</p>
            <p class="text-sm text-slate">${esc(kind === 'student' ? t.course : [t.company, t.project].filter(Boolean).join(' · '))}</p>
          </div>
        </div>
      </li>`;
    const empty = () => `
      <li class="flex h-full flex-col rounded-3xl border border-dashed border-slate/50 bg-ink/40 p-7">
        <span aria-hidden="true" class="text-5xl leading-none font-black text-slate/40">“</span>
        <p class="mt-2 flex-1">${ph(kind === 'student' ? 'Student testimonial' : 'Client testimonial')}</p>
        <div class="mt-6 space-y-2 border-t border-slate/20 pt-5">
          <p>${ph(kind === 'student' ? 'Student name' : 'Client name')}</p>
          <p>${ph(kind === 'student' ? 'Course' : 'Company & project')}</p>
        </div>
      </li>`;
    out(`<ul data-stagger class="mx-auto mt-12 grid max-w-6xl gap-5 px-6 md:grid-cols-3">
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

  /* ---------- Portfolio gallery with category filter ---------- */
  R.portfolio = ({ featured = false } = {}) => {
    const projects = featured ? PROJECTS.slice(0, 3) : PROJECTS;
    const projectCard = (p) => `
      <li data-category="${esc(p.category)}">
        <article data-spotlight data-tilt="5" class="group h-full overflow-hidden rounded-3xl border border-slate/30 bg-ink/70 backdrop-blur-xl transition-colors duration-300 hover:border-wine/70">
          <div class="aspect-[4/3] overflow-hidden bg-night">
            ${p.images && p.images[0] ? `<img src="${u(p.images[0])}" alt="${esc(p.title)}" loading="lazy" class="size-full object-cover transition duration-700 group-hover:scale-105" />` : `<div class="grid size-full place-items-center">${ph('Project image')}</div>`}
          </div>
          <div class="p-6">
            <p class="${EYEBROW}">${esc(p.category)}${p.industry ? ' · ' + esc(p.industry) : ''}</p>
            <h3 class="mt-2 text-xl font-bold">${esc(p.title)}</h3>
            <p class="mt-2 text-sm text-snow/70">${esc(p.description || '')}</p>
            ${p.services && p.services.length ? `<ul class="mt-4 flex flex-wrap gap-2">${p.services.map((s) => `<li class="${CHIP} text-xs">${esc(s)}</li>`).join('')}</ul>` : ''}
            ${p.results ? `<p class="mt-4 text-sm font-semibold text-snow">Result: ${esc(p.results)}</p>` : ''}
          </div>
        </article>
      </li>`;
    const slot = (cat) => `
      <li data-category="${esc(cat)}">
        <article class="flex h-full flex-col overflow-hidden rounded-3xl border border-dashed border-slate/50 bg-ink/40 transition duration-300 hover:border-wine/70">
          <div class="grid aspect-[4/3] place-items-center border-b border-dashed border-slate/40">${ph('Project screenshots')}</div>
          <div class="space-y-2.5 p-6">
            <p class="${EYEBROW}">${esc(cat)}</p>
            <p>${ph('Project title')}</p>
            <p>${ph('Description, services & results')}</p>
          </div>
        </article>
      </li>`;

    const items = projects.length
      ? projects.map(projectCard).join('')
      : (featured ? PORTFOLIO_CATEGORIES.slice(0, 3) : PORTFOLIO_CATEGORIES).map(slot).join('');

    out(`
      <div data-portfolio class="mx-auto max-w-6xl px-6">
        ${featured ? '' : `
        <div role="group" aria-label="Filter projects by category" class="flex flex-wrap justify-center gap-2.5 pb-10">
          ${['All', ...PORTFOLIO_CATEGORIES].map((c, i) => `
          <button type="button" data-filter="${esc(c)}" aria-pressed="${i === 0}"
                  class="rounded-full border border-slate/40 bg-ink/60 px-4 py-2 text-sm font-medium text-snow/70 transition duration-300 hover:border-snow/60 hover:text-snow aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-snow">${esc(c)}</button>`).join('')}
        </div>`}
        <ul data-stagger class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${items}</ul>
        <p data-empty hidden class="py-16 text-center text-snow/60">No projects in this category yet.</p>
      </div>`);

    if (featured || /[?&]prerender\b/.test(location.search)) return;
    R.portfolioFilters([...document.querySelectorAll('[data-portfolio]')].pop());
  };

  // Category buttons on the Portfolio page. Built pages (data-static) attach them once the page has loaded.
  R.portfolioFilters = (root) => {
    root.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => {
      const cat = b.dataset.filter;
      root.querySelectorAll('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let shown = 0;
      root.querySelectorAll('li[data-category]').forEach((li) => {
        const show = cat === 'All' || li.dataset.category === cat;
        if (show && li.hidden) {
          li.hidden = false;
          li.animate([{ opacity: 0, transform: 'translateY(16px) scale(0.98)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(0.19, 1, 0.22, 1)' });
        } else if (!show) li.hidden = true;
        if (show) shown++;
      });
      root.querySelector('[data-empty]').hidden = shown > 0;
    }));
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
  if (document.documentElement.hasAttribute('data-static')) {
    document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-portfolio]').forEach((root) => {
      if (root.querySelector('[data-filter]')) R.portfolioFilters(root);
    }));
  }
})();
