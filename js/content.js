(function () {
  const CV_DOC = 'https://docs.google.com/document/d/16hYXhtY2CBdwjQpA6dj5gnDKi_yFCQS3c0NxfGC1zIo';
  const HMCTS_PRS = 'https://github.com/search?q=org%3Ahmcts+author%3Aalectronic0&amp;type=pullrequests';
  const EMAIL = 'alec@alectronic.co';
  const PR_COUNT = 176;

  // The only value to edit when my job search changes: 'off', 'amber' or 'green'.
  const status = 'amber';

  const statuses = {
    off: {
      label: 'Not looking',
      sentence: "Senior full-stack engineer at Deliveroo, working on how fees and pricing reach customers. I'm not looking at the moment, but I'm always glad to keep in touch.",
      pay: "I'm not looking at the moment. If that changes, this is what a move would need."
    },
    amber: {
      label: 'Passively looking',
      sentence: "Senior full-stack engineer at Deliveroo, building the systems behind fees and pricing. I'm not job hunting, but a role that fits what's below would get a proper reply.",
      pay: "I'm not job hunting, but this is what a move would need."
    },
    green: {
      label: 'Actively looking',
      sentence: 'Senior full-stack engineer looking for my next role: fully remote, consumer products, Go and TypeScript. Details&nbsp;below.',
      pay: "This is what I'm looking for in my next role."
    }
  };

  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#0b6b3a"/><path d="m6.5 12.5 3.8 3.8 7.4-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const WAVE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#8a4b00"/><path d="M6 13c2-4 4-4 6-1s4 3 6-1" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
  const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1d4fa8"/><path d="M12 6v12M6 12h12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
  const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#b3240f"/><path d="m7.5 7.5 9 9m0-9-9 9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';

  const compensation = {
    updated: '22 December 2026',
    intro: 'Figures first, so nobody loses time. Rounded, and all gross per year.',
    // Now may only repeat what Deliveroo publishes, never my own terms. Both pages checked 22 December 2026.
    // UK page: pension, holiday, healthcare, life assurance, gym, share awards, RooLearn. Rewards page: flexible hours.
    sources: {
      uk: 'https://careers.deliveroo.co.uk/locations/united-kingdom/',
      rewards: 'https://careers.deliveroo.co.uk/rewards-and-benefits/'
    },
    comparison: [
      { item: 'Base salary', now: "Can't disclose right now", want: '£125k minimum, happier nearer £140k' },
      { item: 'Total package', now: "Can't disclose right now", want: '£160k or more, with wiggle room on the mix' },
      { item: 'Equity or bonus', now: 'Share awards for some roles', want: 'Enough to reach that total' },
      { item: 'Pension', now: 'Up to 5% matched', want: 'A good, clear pension scheme' },
      { item: 'Holiday', now: '25 days plus bank holidays', want: 'A good allowance, plus bank holidays' },
      { item: 'Health insurance', now: 'Funded healthcare, single cover', want: 'Good health insurance' },
      { item: 'Life and job insurance', now: 'Life assurance', want: 'Good cover for both' },
      { item: 'Gym', now: 'Discounted gym membership', want: 'Membership or money towards it' },
      { item: 'Remote work', now: 'Ask me', want: 'Fully remote. Occasional visits, preferably with hotel costs covered' },
      { item: 'Flexibility', now: 'Flexible hours where practical', want: 'A clear, flexible 40-hour week' },
      { item: 'Training and AI tools', now: 'RooLearn, an online learning platform', want: 'Time and a budget for both' },
      { item: 'Notice', now: '5 weeks, rising to 6 on 15 March 2027', want: 'A start date that allows for it' }
    ],
    // Slider in the pay section: days a week, and what that does to the base salary I'd want.
    days: {
      4: 'Four days: £110k minimum base, £150k or more in total.',
      5: 'Five days: £125k minimum base, happier nearer £140k, and £160k or more in total.'
    },
    basket_row: { name: '£125k to £140k base', tag: 'target', why: "Because money. I like money, and I need to put food on the table. 🦀💰<br><em>In all seriousness, you get what you pay for, and I think I'm worth it. That's £160k or more in total.</em>" }
  };

  const basket = {
    // 'pay' marks where app.js adds compensation.basket_row.
    wants: [
      { name: 'Fully remote', tag: 'must have', why: "I'm based in Welwyn Garden City. London is about an hour door to door, with 45 minutes on the train, and getting home again is always a nightmare. I don't want that stress every day, or two or three days a week. I'm happy to visit occasionally or on request, and stay over if the hotel is covered. I don't mind paying my own travel to London, but would want it covered for anywhere else." },
      { name: 'A clear, flexible 40-hour week', tag: 'must have', why: "I'll be there for the team inside and outside normal hours, and I don't really clock out. I'd like to have the flexibility to go to the dentist, or help my family when they need it." },
      { name: 'Good pension, holiday and insurance', tag: 'must have', why: 'A clear pension scheme, a good holiday allowance plus bank holidays, and health, life and job insurance. Gym membership, or money towards it, would be nice too.' },
      { name: 'Time and money for training and AI tools', tag: 'must have', why: "Give me the time and the money, and I'll strike gold for you. Claude and Antigravity are the AI tools I like using most." },
      'pay',
      { name: 'A permanent role', tag: 'must have', why: "I'm not ready to become a contractor just yet." },
      { name: 'Working from anywhere', tag: 'bonus points', why: "I'd love to travel more, so being able to pack up my laptop and go is really tempting. If that could work at your company, I'd love to hear more." },
      { name: 'A 4-day work week', tag: 'bonus points', why: "A bit cheeky, I know, but it would be a very nice option to have. I'd be more negotiable on salary for it." },
      { name: 'A consumer product', tag: 'prefer', why: 'Technology that makes everyday life better. Helping people buy a home, get dinner and deal with the courts all mattered to me for that reason.' }
    ],
    nos: [
      { name: 'Not insurtech' },
      { name: 'Not gambling' },
      { name: 'Not a big bank', value: "Not a big bank (or we're Monzo)", note: `Unless you're <img class="w-monzo" src="assets/logo/monzo-wordmark.svg" alt="Monzo" width="1452" height="253">. I'd love to join you.` },
      { name: 'Not big oil', value: "Not big oil (or we're Octopus Energy)", note: `Unless you're <img class="w-octo" src="assets/logo/octopus-wordmark.png" alt="Octopus Energy" width="560" height="77">. I'd love to join you.` }
    ]
  };

  const favourites = [
    { name: 'Monzo', logo: '<img src="assets/logo/monzo-wordmark.svg" alt="Monzo" width="1452" height="253">', text: "It started as a prepaid card with an app and shook up banking. Now it does current accounts, credit, loans and pensions, all in one clear place on your phone. I use it myself, and it's the one bank I'd love to work for." },
    { name: 'Octopus Energy', logo: '<img src="assets/logo/octopus-wordmark.png" alt="Octopus Energy" width="560" height="77">', text: "It took on the big energy suppliers and grew into the UK's largest. What interests me most is the tech: connecting smart homes and helping to balance the grid. It's my own supplier, and the one energy company I'd love to work for." }
  ];

  // Smaller names under the two big cards.
  const also_love = [
    ['Google', 'google.svg', "My house runs on Nest and Google Home. Google has probably changed a lot over the years, but it's the one giant I'd still love to join."],
    ['Rightmove', 'rightmove.jpg', "I worked here from 2018 to 2021, helping people find a home. I'm always open to working with a past company again."],
    ['Home Assistant', 'homeassistant.svg', 'It ties my lights, solar and Octopus data together at home. Smart homes are my kind of thing.'],
    ['Spotify', 'spotify.svg', 'It plays my music and podcasts, and a lot of video game soundtracks when I need to focus.'],
    ['Anthropic', 'anthropic.svg', "I write my code with Claude these days, so I'd love to help build it."],
    ['Nintendo', 'nintendo.svg', "The odds are close to zero, but I'm putting it here anyway."]
  ];

  // Name, logo file, and one of the page's own icons when there is no free logo.
  const calibre = [
    ['Ocado', null, 'shopping-bag'],
    ['Trainline', null, 'train'],
    ['BBC', 'bbc.svg', 'laptop'],
    ['Skyscanner', null, 'airplane-tilt'],
    ['Booking.com', 'bookingdotcom.svg', 'laptop'],
    ['Government', null, 'scales']
  ];

  const honest = {
    great: [
      "Honesty got me my job at Rightmove, when I still didn't know how to write unit tests. I've been a stickler for quality testing ever since.",
      'I know my systems well, and I like helping others understand them.',
      'I go the extra mile, a habit from my Waitrose days.'
    ],
    improving: [
      'Communication can sometimes be my downfall. I can get bogged down in the details, and my passion can be a bit overzealous.',
      "I'm neurodivergent, and that's part of it.",
      "I'm working on putting the point first, with AI helping."
    ],
    close: 'No one is perfect, but I aim for 1% better every day. I like to be clear, honest and straight to the point, and I expect the same back.'
  };

  const industries = {
    yes: [
      ['device-mobile', 'Consumer apps', 'Things people use every day'],
      ['house-line', 'Smart homes', 'Homes that look after themselves'],
      ['stethoscope', 'Health', 'Helping people live better'],
      ['leaf', 'Greener energy', 'Like Octopus']
    ],
    no: [
      ['shield-check', 'Insurtech'],
      ['dice-five', 'Gambling'],
      ['bank', 'Big banks', "Monzo doesn't count"],
      ['fire', 'Big oil', "Octopus doesn't count"]
    ]
  };

  // The guide near the top of the page: anchor, icon, name, what the section is.
  const guide = [
    ['getting', 'lightbulb', "What you'd be getting", 'How I think, work and treat people'],
    ['honest', 'seal-check', 'The honest bit', "What I'm great at, and what I'm working on"],
    ['ai', 'brain', 'How I work with AI', 'Memory, agents and reusable parts'],
    ['industries', 'heart', "Where I'd love to work", 'Companies and industries, yes and no'],
    ['tech', 'laptop', 'My tech stack', 'What I love, want to learn and would rather avoid'],
    ['cv', 'graduation-cap', 'CV', 'The short version, with the full one to download'],
    ['pay', 'coins', 'Pay', "What I'd want, next to what Deliveroo publishes"],
    ['history', 'shopping-bag', 'Past orders', 'My jobs, study and the gaps between'],
    ['side', 'hand-heart', 'On the side', 'Volunteering and things I build for people'],
    ['projects', 'puzzle-piece', 'Projects', 'Work you can look at, with before and after'],
    ['contact', 'envelope-simple', 'Contact', 'How to reach me']
  ];

  const side_now = [
    { tone: 'pink', icon: 'heart', title: 'My boyfriend application', meta: 'date.alec.today, live', text: 'Dating apps suck, so I decided to stand out by building my own winning application. It uses what I know about tech and business to pitch me as a wonderful boyfriend.', link: ['https://date.alec.today', 'See the pitch'] },
    { tone: 'green', icon: 'barbell', title: 'Raminta Coaching', meta: 'Website, live', text: 'A website for a friend\'s online fitness and nutrition coaching business.', link: ['https://raminta.coach', 'See the site'] },
    { tone: 'purple', icon: 'music-note', title: 'London Video Game Orchestra', meta: 'A new website, in planning', text: "An orchestra that plays video game music. We're working through the specs for a new website together.", link: ['https://lvgo.co.uk', 'See the orchestra'] }
  ];
  const side_before = {
    tone: 'amber', icon: 'chat-circle-dots', title: 'Goblins, community volunteer', meta: 'May 2025 to May 2026',
    text: 'Looking after people in my spare time, in a Discord community for meeting friends and playing games. I welcomed new members, gave people a safe place to talk when something was wrong, and ran in-person meet-ups.'
  };

  const getting = [
    { icon: 'lightbulb', title: 'I look for the better way', text: 'If something is slow, manual or fiddly, I want to automate it or make it simpler.', proof: 'Fee changes at Deliveroo went from days of careful checking to minutes.' },
    { icon: 'users-three', title: 'I look after people', text: "I'm supportive, I care, and I like helping others get better at what they do.", proof: 'Mentoring and pairing at Rightmove, on-call training at Deliveroo.' },
    { icon: 'smiley-wink', title: 'I start with who it helps', text: "I'm always thinking about how the work makes someone's life better.", proof: 'Finding a home, getting dinner, dealing with the courts.' },
    { icon: 'leaf', title: 'I care about where it all goes', text: "I'm passionate and driven, and I'd like to leave the world a bit better than I found it.", proof: "It's why I want to work on consumer tech, smart homes and health." }
  ];

  const ai_ways = [
    { icon: 'brain', title: 'Give it a good memory', text: 'I keep a clear set of notes my AI tools can read, so they start with the right background.' },
    { icon: 'arrows-clockwise', title: 'Keep it up to date', text: 'I keep adding to those notes as things change and as we learn.' },
    { icon: 'users-three', title: 'Share the work out', text: 'Where I can, I use several agents and give each one its own job.' },
    { icon: 'puzzle-piece', title: 'Build small, use again', text: 'I turn repeated work into small scripts and skills, so the next job starts further ahead.' }
  ];

  const tech = {
    love: [['Go', 'go.svg', 'Love it'], ['TypeScript', 'typescript.svg', 'Love it']],
    use: [['Claude', 'claude.svg', 'for AI work'], ['Antigravity', 'antigravity.png', 'for AI work'], ['AWS*', 'aws.svg'], ['Cloudflare*', 'cloudflare.svg'], ['Terraform*', 'terraform.svg']],
    also: [
      ['Front end', [['JavaScript', 'javascript.svg'], ['React', 'react.svg'], ['Next.js', 'nextjs.svg'], ['Node.js', 'nodejs.svg']]],
      ['APIs and events', [['gRPC', null, 'lightning'], ['GraphQL', 'graphql.svg'], ['Kafka', 'kafka.svg']]],
      ['Data', [['Postgres', 'postgresql.svg'], ['Redis', 'redis.svg'], ['DynamoDB', 'dynamodb.svg'], ['Snowflake', 'snowflake.svg']]],
      ['Pipelines and release', [['GitHub', 'github.svg'], ['GitHub Actions', 'githubactions.svg'], ['CircleCI', 'circleci.svg'], ['Docker', 'docker.svg']]],
      ['Monitoring and on-call', [['Datadog', 'datadog.svg'], ['Sentry', 'sentry.svg'], ['PagerDuty', 'pagerduty.svg'], ['Rootly', null, 'siren']]],
      ['Planning', [['Jira', 'jira.svg'], ['Atlassian tools', 'atlassian.svg']]]
    ],
    learn: [['Android', 'android.svg'], ['Kotlin', 'kotlin.svg'], ['Kubernetes', 'kubernetes.svg'], ['Bun', 'bun.svg'], ['Deno', 'deno.svg']],
    rusty: [
      ['Java (8 to 10)', 'java.svg', "I used it for years, but I'm very much a Go person now"],
      ['Python and Django', 'python.svg', "Not my favourite, but with AI helping I'd give it a go"],
      ['Ruby', 'ruby.svg', "I've used it at work, but it's not one I'd pick"]
    ],
    rusty_also: [['Elasticsearch', 'elasticsearch.svg'], ['Kibana', 'kibana.svg'], ['Pact', null, 'handshake'], ['Jenkins', 'jenkins.svg']],
    nos: [['Ruby on Rails', 'rails.svg']],
    dusty: ['Angular', 'Ansible', 'Azure', 'Groovy', 'Meteor', 'VBA', 'SharePoint (never again)'].map(name => [name, null, 'ghost'])
  };

  const cv_rows = [
    ['Tech stack', '<a href="#tech">Everything I use, by how I feel about it</a>'],
    ['Ways of working', 'Agile and Scrum, TDD, A/B and multivariate testing, code review, mentoring, cross-team collaboration, on-call, leading production incidents'],
    ['Right to work', 'UK, Ireland, Australia and New Zealand, with no sponsorship needed. I have British and New Zealand citizenship.'],
    ['Based in', 'Welwyn Garden City, Hertfordshire']
  ];

  const main_jobs = [
    {
      from: '2021-03', to: 'now', org: 'Deliveroo, Consumer Pricing', role: 'Senior Software Engineer since May 2023, Software Engineer before that', logo: 'deliveroo.jpg',
      points: [
        'Led the architecture of the internal pricing tools that cut fee configuration from days of careful manual checking to minutes',
        'Designed and coordinated a core microservice for fees, benefits and pricing across home, menu, basket and checkout',
        'Supporting the migration of pricing systems to the shared Wolt, DoorDash and Deliveroo platform, advising the team and working on fees',
        'Work with Product, Data Science, Strategy and Machine Learning, and look after the backlog, PR reviews and on-call training'
      ],
      tech: 'Go, TypeScript, Ruby, gRPC, GraphQL, Postgres, Redis, Kafka, AWS, Terraform',
      note: 'Deliveroo joined the DoorDash group in 2025.'
    },
    {
      from: '2018-11', to: '2021-03', org: 'Rightmove', role: 'Full-stack Software Engineer, Vendor and Evaluate teams', logo: 'rightmove.jpg',
      points: [
        'Worked across React front ends and Java back ends',
        'Worked with the Vendor team on the Sold Property web, API and search services, then built the Property Details page, front end and API, with the Evaluate team',
        'Upgraded services to Spring Boot 2 and Elasticsearch 6 and 7',
        "Helped build Kanso, Rightmove's frontend component library, and sat on the committee that prioritised it",
        'Mentored and pair programmed with engineers to broaden their full-stack skills'
      ],
      tech: 'Java, Spring Boot, Elasticsearch, React, GraphQL, Node.js, Kafka, Docker, Jenkins'
    },
    {
      from: '2016-09', to: '2018-11', org: 'Solirius Consulting, for HMCTS and HMPPS', role: 'Software Developer, junior level', logo: 'solirius.avif',
      points: [
        `HMCTS Reform: helped build common components for document and evidence management and acted as Scrum Master. ${external(HMCTS_PRS, `${PR_COUNT} merged open-source PRs`)}`,
        'HMPPS: delivered the Strategic Partner Gateway'
      ]
    }
  ];

  const earlier = [
    { from: '2016-02', to: '2016-08', org: 'Sky', role: 'VB Analyst', kind: 'Work', logo: 'sky.jpg', text: 'Gathered requirements with stakeholders and built scalable VBA tools, bringing better engineering practices to the team.' },
    { from: '2015-11', to: '2016-01', org: 'GLEAT', role: 'Product and Mobile Developer', kind: 'Work', logo: 'gleat.webp', text: 'Learned JavaScript and Meteor on the job and shipped first features within two days.' },
    { from: '2015-03', to: '2016-02', org: 'Welcome Break and Waitrose', role: 'Team Leader', kind: 'Work', logo: 'welcome-break.jpg', text: "Ran the shop floor on shift, mentored staff and owned a store section's sales analysis and ordering. Taught myself VBA to automate the store's stock macros." },
    { from: '2015-02', to: '2015-08', org: 'Food Startup School', role: 'Social Marketing Intern', kind: 'Work', text: 'Generated leads and partnerships for a London food-tech events startup and ran events on the day.' },
    { from: '2014-12', to: '2015-02', org: 'Back to the UK from Sydney', kind: 'Between jobs' },
    { from: '2014-04', to: '2014-06', org: 'General Assembly, Sydney', kind: 'Education', logo: 'general-assembly.jpg', text: 'Part-time Product Management course.' },
    { from: '2014-03', to: '2014-12', org: 'Good for Nothing, Sydney', kind: 'Volunteering', logo: 'good-for-nothing.jpg', text: 'Project manager and technical consultant on hackathon-style projects for social enterprises.' },
    { from: '2013-09', to: '2014-12', org: 'IVSTEL, Sydney', role: 'Technical Product Manager and Support Engineer', kind: 'Work', logo: 'ivestel.jpg', text: 'Owned features for a Java EE VoIP routing platform and rebuilt its OS image, cutting setup from hours to minutes. Also ran the Glebe backpacker community as a volunteer, from Dec 2013 to Aug 2014.' },
    { from: '2013-07', to: '2013-09', org: 'Glebe Computer Project, Sydney', kind: 'Volunteering', text: 'Repaired community centre computers and explained technical problems in plain terms to older users.' },
    { from: '2013-02', to: '2013-09', org: 'Backpacking in Australia', kind: 'Travel' },
    { from: '2009-05', to: '2013-02', org: 'Waitrose', role: 'Senior Customer Sales Assistant', kind: 'Work', logo: 'waitrose.jpg', text: "Nearly four years of customer service, training partners, managing shifts and owning a store section's ordering, stock and wastage. Represented the store at Partnership Council." },
    { from: '2009-09', to: '2012-07', org: 'University of Hertfordshire', role: 'BSc (Hons) Computer Science, First Class', kind: 'Education', logo: 'university-of-hertfordshire.jpg', text: 'Specialised in system architecture and networking. Cisco CCNA, 2012.' },
    { from: '2007', to: '2009', org: 'Oaklands College', role: 'BTEC National Diploma for IT Practitioners', kind: 'Education', logo: 'oaklands.svg', text: 'IT and Business. Distinction, Merit, Merit (DMM).' }
  ];

  const featured_project = {
    title: 'Consumer pricing and fees', meta: 'Deliveroo, 2021 to now',
    text: 'Changing a fee took days of careful manual work, and pricing needed to scale across every step of an order. I led the architecture of the internal tools that cut configuration to minutes, designed and coordinated the core service behind fees, benefits and pricing, and now support its move to the shared Wolt, DoorDash and Deliveroo platform.',
    tech: 'Go, gRPC, GraphQL, AWS, Terraform',
    images: [
      { file: 'deliveroo-basket.webp', width: 390, height: 584, alt: 'Deliveroo basket on a test order listing each fee', caption: 'Every fee on one test order' },
      { file: 'deliveroo-service-fee.webp', width: 425, height: 170, alt: 'Deliveroo app sheet explaining that the service fee is a fixed amount or a percentage of the basket', caption: 'How the app explains the service fee' }
    ]
  };

  // A project with two images gets a Before and After switch.
  const projects = [
    {
      title: 'Property Details page', meta: 'Rightmove, Evaluate team, 2020 to 2021',
      text: 'The page people read before booking a viewing lived in an ageing legacy codebase. With the Evaluate team I built its replacement, front end and API, using Spring Boot, React and GraphQL.',
      tech: 'Java, Spring Boot, Kafka, React, GraphQL',
      images: [
        { file: 'old-propty-details-page-web.jpg', width: 1280, height: 646, alt: 'The legacy Rightmove property details page', caption: 'Before: legacy page' },
        { file: 'new-propty-details-page-web.jpg', width: 1280, height: 647, alt: 'The replatformed Rightmove property details page', caption: 'After: live by December 2020' }
      ]
    },
    {
      title: 'Sold Property pages', meta: 'Rightmove, Vendor team, 2019 to 2020',
      text: 'Sold prices lived in the same legacy codebase. I worked on the web, API and search services that replaced it, using Spring Boot and React: refactoring, load testing, UI work and the Elasticsearch upgrades behind sold property search.',
      tech: 'Java, Spring Boot, Elasticsearch, React',
      images: [
        { file: 'rightmove-sold-legacy.webp', width: 1000, height: 378, alt: 'The legacy Rightmove house prices search page', caption: 'Before: legacy page' },
        { file: 'rightmove-sold-after.webp', width: 985, height: 552, alt: 'The replatformed Rightmove house prices page with a map and filters', caption: 'After: live by April 2020' }
      ]
    },
    {
      title: 'Agent valuation panel', meta: 'Rightmove, Vendor team',
      text: 'I worked on the panel that invites homeowners to ask local estate agents for a free valuation, shown alongside sold prices.',
      images: [{ file: 'rightmove-valuation-panel.webp', width: 640, height: 392, alt: 'Two versions of the Rightmove request agent valuation panel', caption: 'Two versions of the panel' }]
    },
    {
      title: 'HMCTS Reform, document and evidence management', meta: 'HMCTS via Solirius, 2017 to 2018',
      text: `Courts and tribunals services needed shared components for handling case documents and evidence. I helped build common components for the platform and acted as Scrum Master, in the open. ${external(HMCTS_PRS, `See ${PR_COUNT} merged PRs on GitHub`)}.`,
      images: [{ file: 'hmcts.webp', width: 900, height: 505, alt: 'HMCTS case summary screen with case details and recent events, filled with test data', caption: 'A case summary screen, with test data' }]
    },
    {
      title: 'HMPPS Strategic Partner Gateway', meta: 'HMPPS via Solirius, 2016 to 2017',
      text: 'A secure gateway for exchanging data with partners.',
      images: []
    }
  ];

  const not_found_data = [
    { gif: 'https://date.alec.today/img/gifs/xUStFKHmuFPYk.gif', alt: 'A police officer in front of an explosion, saying nothing to see here, please disperse', message: "Nothing to see here. You weren't meant to see this. Please disperse." },
    { gif: 'https://date.alec.today/img/gifs/SRx5tBBrTQOBi.gif', alt: 'A dog floating in a space station, captioned I have no idea what I\'m doing', message: 'Lost in space. I have absolutely no idea how you got here. But honestly? Same.' },
    { gif: 'https://date.alec.today/img/gifs/9PAIhJvcQ35hdZPUir.gif', alt: "Admiral Ackbar saying it's a trap", message: "It's a trap! Admiral Ackbar tried to warn you. This page doesn't exist." },
    { gif: 'https://date.alec.today/img/gifs/E87jjnSCANThe.gif', alt: 'A frustrated man asking what do you want', message: "What do you want?! I don't know what you're looking for, but it's not here. Dramatic, I know." },
    { gif: 'https://date.alec.today/img/gifs/eoFJSruUWf7qq1zNHD.gif', alt: 'Knuckles stamping a form, captioned approved', message: "Unauthorised access. Not sure Knuckles should have approved this, because this page doesn't exist." },
    { gif: 'https://date.alec.today/img/gifs/SmoCFhZCi1kzu.gif', alt: "A man in a sombrero with his feet on a desk, saying I'll allow it", message: "Not sure how you got here, but I'll allow it. You should probably head back though." },
    { gif: 'https://date.alec.today/img/gifs/NTur7XlVDUdqM.gif', alt: 'A cartoon dog sitting calmly in a burning room', message: 'This is fine. Everything is fine. This page is just not here.' },
    { gif: 'https://date.alec.today/img/gifs/maNB0qAiRVAty.webp', alt: 'A cat typing on a laptop', message: "Our best engineer is on it. Probably. She's definitely typing something." }
  ];

  // Templates. Functions rather than constants, so the data above can use them.
  function external(href, text) {
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  }

  function icon(name) {
    return `<svg class="ic" aria-hidden="true"><use href="assets/icons.svg#i-${name}"/></svg>`;
  }

  function industry([name, label, note]) {
    return `<li>${icon(name)}<span>${label}${note ? `<span class="t-tag">${note}</span>` : ''}</span></li>`;
  }

  function sideItem({ tone, icon: name, title, meta, text, link }) {
    return `<li class="s-${tone}">${icon(name)}<div><h4>${title}</h4><p class="o-meta">${meta}</p><p>${text}</p>${link ? `<p>${external(...link)}</p>` : ''}</div></li>`;
  }

  function dateText(value) {
    if (value === 'now') return 'now';
    const [year, month] = value.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const label = month ? `${months[month - 1]} ${year}` : year;
    return `<time datetime="${value}">${label}</time>`;
  }

  function dateRange(entry) {
    return `${dateText(entry.from)} to ${dateText(entry.to)}`;
  }

  function logo(entry) {
    if (!entry.logo) return '<span class="logo logo-none" aria-hidden="true"></span>';
    return `<img class="logo" src="assets/logo/${entry.logo}" alt="" width="36" height="36" loading="lazy">`;
  }

  function list(items) {
    return items.map(item => `<li>${item}</li>`).join('');
  }

  function rows(pairs) {
    return pairs.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  }

  // Phones restyle the table as a grid, which can drop its built-in semantics, so the roles are explicit.
  function comparisonRow({ item, now, want }) {
    return `
      <tr role="row"><th scope="row" role="rowheader">${item}</th><td role="cell"><span class="c-label" aria-hidden="true">Deliveroo</span>${now}</td><td role="cell"><span class="c-label" aria-hidden="true">Want</span>${want}</td></tr>`;
  }

  function comparisonTable(items) {
    return `
    <table class="compare" role="table">
      <caption>Now and next, side by side</caption>
      <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Item</th><th scope="col" role="columnheader">What Deliveroo publishes</th><th scope="col" role="columnheader">What I'd want</th></tr></thead>
      <tbody role="rowgroup">${items.map(comparisonRow).join('')}</tbody>
    </table>`;
  }

  function techList(name, items) {
    const item = ([label, file, tag]) => `
      <li><span class="t-logo"><img src="assets/tech/${file}" alt="" width="44" height="44" loading="lazy"></span><span>${label}${tag ? `<span class="t-tag">${tag}</span>` : ''}</span></li>`;
    return `<ul class="${name}">${items.map(item).join('')}</ul>`;
  }

  // Tools without a free logo use one of the page's own icons.
  function chip([label, file, symbol]) {
    const mark = file ? `<img src="assets/tech/${file}" alt="" width="20" height="20" loading="lazy">` : icon(symbol);
    return `<li>${mark}${label}</li>`;
  }

  function logoChip([label, file, symbol]) {
    const mark = file ? `<img src="assets/logo/${file}" alt="" width="20" height="20" loading="lazy">` : icon(symbol);
    return `<li>${mark}${label}</li>`;
  }

  function wantRow({ name, tag, why }) {
    const label = name.replace('40-hour', '<span class="nb">40-hour</span>');
    const reason = why ? `<details><summary>Why<span class="vh">: ${name}</span></summary><p>${why}</p></details>` : '';
    return `<label><input type="checkbox" value="${name}"><span class="l-name">${label}</span><span class="l-tag">${tag}</span></label>${reason}`;
  }

  function want(item) {
    if (item === 'pay') return '<li><div class="line" data-pay="basket" data-nosnippet></div></li>';
    return `<li class="line">${wantRow(item)}</li>`;
  }

  function hardNo({ name, value, note }, index) {
    if (!note) return `<li class="no"><label><input type="checkbox" value="${name}"><span class="l-name">${name}</span></label></li>`;
    return `<li class="no wide"><label><input type="checkbox" value="${value}" aria-describedby="no-${index}"><span class="l-name">${name}</span></label><p class="no-note" id="no-${index}">${note}</p></li>`;
  }

  function job(entry, index) {
    return `
    <details class="order"${index === 0 ? ' open' : ''}>
      <summary>${logo(entry)}<span class="o-main"><span class="o-title">${entry.org}</span><span class="o-meta">${entry.role}</span></span><span class="o-date">${dateRange(entry)}</span></summary>
      <div class="o-in"><ul>${list(entry.points)}</ul>${entry.tech ? `<p class="tech">${entry.tech}</p>` : ''}${entry.note ? `<p class="note">${entry.note}</p>` : ''}</div>
    </details>`;
  }

  function earlierEntry(entry) {
    return `
      <li>${logo(entry)}<div><p><strong>${entry.org}</strong>${entry.role ? `, ${entry.role}` : ''}</p>${entry.text ? `<p>${entry.text}</p>` : ''}</div><p class="o-date">${dateRange(entry)}<br>${entry.kind}</p></li>`;
  }

  function figure(image, index) {
    return `<figure class="f${index}"><img src="assets/project/${image.file}" alt="${image.alt}" width="${image.width}" height="${image.height}" loading="lazy"><figcaption>${image.caption}</figcaption></figure>`;
  }

  function projectImages({ title, images }) {
    const figures = images.map(figure).join('');
    if (images.length !== 2) return figures;
    return `<div class="swap" data-show="1"><div class="swap-b" role="group" aria-label="${title}, choose a version"><button type="button" value="0" aria-pressed="false">Before</button><button type="button" value="1" aria-pressed="true">After</button></div>${figures}</div>`;
  }

  function project(item) {
    return `
    <details class="proj"><summary><span class="o-title">${item.title}</span> <span class="o-meta">${item.meta}</span></summary>
      <div class="o-body"><p>${item.text}</p>${item.tech ? `<p class="tech">${item.tech}</p>` : ''}${projectImages(item)}</div>
    </details>`;
  }

  const status_light = '<p class="status"><span class="lamp" aria-hidden="true"></span><span data-status-text="label"></span></p>';
  const ticks = basket.wants.length + basket.nos.length;

  window.CONTENT = {
    status,
    statuses,
    compensation,
    not_found_data,

    // Pay is added when the page runs, so it stays out of the prerendered HTML and search snippets.
    pay_html: {
      basket: wantRow(compensation.basket_row),
      bill: comparisonTable(compensation.comparison)
    },

    'hero': `
<header class="hero" id="hero">
  <nav aria-label="Sections"><a href="#industries">Industries</a><a href="#cv">CV</a><a href="#pay">Pay</a><a href="#history">History</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
  <div class="who"><img class="avatar" src="assets/avatar.webp" alt="Alec Doran-Twyford" width="180" height="180" fetchpriority="high"><h1>Alec <span class="nb">Doran-Twyford</span></h1></div>
  <p class="sentence" data-status-text="sentence"></p>
  <div class="acts"><a class="btn" href="${CV_DOC}/preview" target="_blank" rel="noopener noreferrer">Open CV</a><a class="text-link" href="mailto:${EMAIL}">Email me</a></div>
</header>
`,
    'next': `
<aside class="basket" id="next" aria-labelledby="next-title">
  ${status_light}
  <div class="b-in">
    <h2 id="next-title">What I want next</h2>
    <p class="b-help">Senior now, working towards staff. Tick everything that's true of your role.</p>
    <ul class="lines">${basket.wants.map(want).join('')}</ul>
    <h3 class="nos-h" id="nos-title">Hard nos</h3>
    <ul class="nos" aria-labelledby="nos-title">${basket.nos.map(hardNo).join('')}</ul>
    <p class="total" role="status"><span>Your role</span><span data-total>0 of ${ticks} ticked</span></p>
    <a class="btn btn-order" data-order href="mailto:${EMAIL}">Email me about a role</a>
  </div>
</aside>
`,
    'guide_section': `
<section id="guide" aria-labelledby="guide-title">
  <h2 id="guide-title">What's on the menu</h2>
  <p>I've spent years on food delivery, so this page works like an order. The basket is what I'd want from a new role. The rest is what you'd get.</p>
  <ul class="guide">${guide.map(([id, name, label, text]) => `<li><a href="#${id}">${icon(name)}<span><strong>${label}</strong><span>${text}</span></span></a></li>`).join('')}</ul>
</section>
`,
    'industries_section': `
<section id="industries" aria-labelledby="industries-title">
  <h2 id="industries-title">Where I'd love to work</h2>
  <p>I'm not after lots of offers, just the right move. And yes, I did use to work at Rightmove.</p>
  <h3 class="also-h">Two companies I'd really love to join</h3>
  <ul class="favs">${favourites.map(item => `<li>${item.logo}<p>${item.text}</p></li>`).join('')}</ul>
  <h3 class="also-h">I'd also love to hear from</h3>
  <ul class="also">${also_love.map(([name, file, text]) => `<li><img src="assets/logo/${file}" alt="" width="36" height="36" loading="lazy"><div><h4>${name}</h4><p>${text}</p></div></li>`).join('')}</ul>
  <h3 class="also-h">The kind of company I look for</h3>
  <p>I've mostly worked on things people in the UK use every day: Rightmove, the courts and Deliveroo. These would fit right in, and I'd happily go back to working on government services.</p>
  <ul class="t-chips calibre">${calibre.map(logoChip).join('')}</ul>
  <div class="startup">${icon('rocket-launch')}<div><h4>Startups and smaller companies</h4><p>I'd love to be a lead engineer somewhere smaller, perhaps for fewer days a week.</p></div></div>
  <div class="tech-two">
    <div class="t-col t-yes"><h3>${TICK}Really interested</h3><ul class="inds">${industries.yes.map(industry).join('')}</ul></div>
    <div class="t-col t-no"><h3>${CROSS}Not for me</h3><ul class="inds">${industries.no.map(industry).join('')}</ul></div>
  </div>
</section>
`,
    'side_section': `
<section id="side" aria-labelledby="side-title">
  <h2 id="side-title">On the side</h2>
  <p>In my spare time I put my own hours and AI credits into helping friends and local groups.</p>
  <h3 class="side-h">Right now</h3>
  <ul class="side">${side_now.map(sideItem).join('')}</ul>
  <h3 class="side-h">Before that</h3>
  <ul class="side">${sideItem(side_before)}</ul>
</section>
`,
    'getting_section': `
<section id="getting" aria-labelledby="getting-title">
  <h2 id="getting-title">What you'd be getting</h2>
  <p class="g-intro">AI can write a lot of the code now. What you'd be getting is how I think, how I work and how I treat people.</p>
  <ul class="ways">${getting.map(item => `<li><h3>${icon(item.icon)}${item.title}</h3><div><p>${item.text}</p><p class="so">${item.proof}</p></div></li>`).join('')}</ul>
  <div class="evidence">
    <h3>The evidence</h3>
    <div>
      <div class="shift" aria-hidden="true"><span>Days</span><svg viewBox="0 0 26 20"><path d="M2 10h21m-8-8 8 8-8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="after">Minutes</span></div>
      <p class="e-note">Fee changes: days to minutes, using internal pricing tools whose architecture I led at Deliveroo.</p>
    </div>
    <div>
      <div class="prs" aria-hidden="true">${'<i></i>'.repeat(PR_COUNT)}</div>
      <p class="e-note">${PR_COUNT} merged open-source pull requests at HMCTS<span class="blk">, one block each</span>. ${external(HMCTS_PRS, 'Read them on GitHub')}.</p>
    </div>
  </div>
</section>
`,
    'honest_section': `
<section id="honest" aria-labelledby="honest-title">
  <h2 id="honest-title">The honest bit</h2>
  <div class="tech-two honest">
    <div class="t-col t-yes"><h3>${TICK}What makes me great</h3>${honest.great.map(text => `<p>${text}</p>`).join('')}</div>
    <div class="t-col t-rusty"><h3>${WAVE}Where I'm still improving</h3>${honest.improving.map(text => `<p>${text}</p>`).join('')}</div>
  </div>
  <p class="honest-close">${honest.close}</p>
</section>
`,
    'ai_section': `
<section id="ai" aria-labelledby="ai-title">
  <h2 id="ai-title">How I work with AI</h2>
  <p class="g-intro">I write my code with Claude these days. These are the habits I use to get good work out of it.</p>
  <ul class="ways">${ai_ways.map(item => `<li><h3>${icon(item.icon)}${item.title}</h3><p>${item.text}</p></li>`).join('')}</ul>
</section>
`,
    'tech_section': `
<section id="tech" aria-labelledby="tech-title">
  <h2 id="tech-title">My tech stack</h2>
  <div class="tech-two tech-five">
    <div class="t-col t-yes">
      <h3>${TICK}Like it, use it, love it</h3>
      ${techList('t-love', tech.love)}
      ${techList('t-ai', tech.use)}
      <dl class="t-groups">${tech.also.map(([name, items]) => `<div><dt>${name}</dt><dd><ul class="t-chips">${items.map(chip).join('')}</ul></dd></div>`).join('')}</dl>
      <p class="t-note">* Not my strongest skill, as ops engineers usually look after most of the infrastructure. I'm stronger on pipelines and Docker.</p>
    </div>
    <div class="t-col t-learn">
      <h3>${PLUS}Love to learn</h3>
      ${techList('t-nos', tech.learn)}
    </div>
    <div class="t-col t-rusty">
      <h3>${WAVE}Could use, but not great</h3>
      ${techList('t-nos', tech.rusty)}
      <ul class="t-chips">${tech.rusty_also.map(chip).join('')}</ul>
    </div>
    <div class="t-col t-no">
      <h3>${CROSS}Don't want to use</h3>
      ${techList('t-nos', tech.nos)}
    </div>
    <div class="t-col t-dusty">
      <h3>${icon('ghost')}Used in the past</h3>
      <p>Don't expect me to remember anything.</p>
      <ul class="t-chips">${tech.dusty.map(chip).join('')}</ul>
    </div>
  </div>
</section>
`,
    'cv': `
<section id="cv" aria-labelledby="cv-title">
  <span id="skills"></span>
  <h2 id="cv-title">CV</h2>
  <p class="lead">I'm a full-stack engineer who likes turning tricky problems into simple, well-tested systems. At Deliveroo I've been through the IPO, the push to profitability and the DoorDash acquisition, and I'm often the person teams ask about how fees really work. These days I'm known as the caretaker of our fee services, keeping them fast, efficient and reliable.</p>
  <dl class="skills">${rows(cv_rows)}</dl>
  <p>${external(`${CV_DOC}/preview`, 'Read the full CV online')}, or download it as <a href="${CV_DOC}/export?format=pdf">PDF</a> or&nbsp;<a href="${CV_DOC}/export?format=docx">Word</a></p>
</section>
`,
    'pay': `
<section id="pay" aria-labelledby="pay-title">
  <h2 id="pay-title">How the price breaks down</h2>
  <p><span data-status-text="pay"></span> ${compensation.intro}</p>
  <div class="days" data-nosnippet>
    <label for="days">How many days a week?</label>
    <div class="days-in"><span aria-hidden="true">4</span><input type="range" id="days" min="4" max="5" step="1" value="5"><span aria-hidden="true">5</span></div>
    <output for="days" data-days>${compensation.days[5]}</output>
  </div>
  <div class="bill" data-pay="bill" data-nosnippet></div>
  <p class="small">Apart from notice, the Deliveroo column is what it publishes on its ${external(compensation.sources.uk, 'UK')} and ${external(compensation.sources.rewards, 'benefits')} pages, not my own contract. Last updated ${compensation.updated}.</p>
</section>
`,
    'timeline': `
<section id="history" aria-labelledby="history-title">
  <span id="timeline"></span>
  <h2 id="history-title">Past orders</h2>
  <p class="h-sub">Work, study and the gaps between, newest first.</p>
  ${main_jobs.map(job).join('')}
  <details class="earlier"><summary>Earlier: ${earlier.length} entries, 2007 to 2016</summary><ol>${earlier.map(earlierEntry).join('')}</ol></details>
  <p class="small">Certifications: Certified ScrumMaster, Scrum Alliance (Mar 2020 to Mar 2022). Cisco CCNA (2012).</p>
</section>
`,
    'projects': `
<section id="projects" aria-labelledby="projects-title">
  <h2 id="projects-title">Projects</h2>
  <article class="feature">
    <h3>${featured_project.title}</h3>
    <p class="o-meta">${featured_project.meta}</p>
    <div class="f-grid">
      ${figure(featured_project.images[0], 0)}
      <div><p>${featured_project.text}</p><p class="tech">${featured_project.tech}</p>${figure(featured_project.images[1], 1)}</div>
    </div>
  </article>
  <div class="others">${projects.map(project).join('')}</div>
  <p class="small gh">Personal projects and experiments are on ${external('https://github.com/alectronic0', 'GitHub')}.</p>
</section>
`,
    'contact': `
<section id="contact" aria-labelledby="contact-title">
  <h2 id="contact-title">Contact</h2>
  <p>Email is the quickest way to reach me.</p>
  <a class="email" href="mailto:${EMAIL}">${EMAIL}</a>
  <p class="links">${external('https://github.com/alectronic0', 'GitHub')} ${external('https://www.linkedin.com/in/alectronic0', 'LinkedIn')}</p>
</section>
`,
    'footer': `
<footer class="foot" id="footer">
  <p>&copy; <span class="year"></span> Alec Doran-Twyford. <a href="https://alec.today/">alec.today</a></p>
  <button type="button" class="cookie" data-cc="show-preferencesModal">Cookie settings</button>
</footer>
`,
    'marks': `
<aside class="small marks" aria-label="About the logos">The logos on this page belong to their owners. None of the companies I'd love to work for is connected with this site.</aside>
`,
    // Small screens only: keeps the running total in view once something is ticked.
    'bar': `
<div class="bar" hidden><span data-total>0 of ${ticks} ticked</span><a class="btn btn-order" data-order href="mailto:${EMAIL}">Email me about it</a></div>
`,
    'not_found': `
<header><nav aria-label="Sections"><a href="/">Home</a><a href="/#cv">CV</a><a href="/#pay">Pay</a><a href="/#history">History</a><a href="/#contact">Contact</a></nav></header>
<main id="main-content" class="lost-in">
  <div>
    <h1>This page isn't in the basket</h1>
    <p class="say" id="message"></p>
    <p class="plain">The link may be old or mistyped. Everything about hiring me is on the home page.</p>
    <div class="acts"><a class="btn" href="/">Go to the home page</a><a class="text-link" href="mailto:${EMAIL}">Email me</a></div>
  </div>
  <div class="basket">
    ${status_light}
    <div class="b-in"><img class="gif" id="gif" alt="" width="250" height="141"><p class="empty"><span>Pages found</span><span>0 of 1</span></p></div>
  </div>
</main>
`
  };

  window.CONTENT.structured_data = `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "url": "https://hire.alec.today/",
    "dateModified": "2026-12-22T00:00:00+00:00",
    "mainEntity": {
      "@type": "Person",
      "@id": "https://alec.today/#person",
      "name": "Alec Doran-Twyford",
      "givenName": "Alec",
      "familyName": "Doran-Twyford",
      "alternateName": ["Alectronic", "alectronic0"],
      "jobTitle": "Senior Full-stack Engineer",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Welwyn Garden City",
        "addressRegion": "Hertfordshire",
        "addressCountry": "GB"
      },
      "knowsLanguage": [
        {
          "@type": "Language",
          "name": "English",
          "alternateName": "en"
        }
      ],
      "description": "Senior full-stack engineer at Deliveroo, based in Welwyn Garden City. Previously at Rightmove, Solirius, HMPPS and Sky.",
      "url": "https://hire.alec.today/",
      "image": "https://hire.alec.today/assets/avatar.webp",
      "email": "alec@alectronic.co",
      "nationality": [
        { "@type": "Country", "name": "United Kingdom" },
        { "@type": "Country", "name": "New Zealand" }
      ],
      "homeLocation": {
        "@type": "Place",
        "name": "Welwyn Garden City, Hertfordshire, England"
      },
      "worksFor": {
        "@type": "Organization",
        "name": "Deliveroo",
        "sameAs": "https://en.wikipedia.org/wiki/Deliveroo"
      },
      "alumniOf": [
        {
          "@type": "EducationalOrganization",
          "name": "University of Hertfordshire",
          "sameAs": "https://en.wikipedia.org/wiki/University_of_Hertfordshire"
        },
        { "@type": "Organization", "name": "Rightmove", "sameAs": "https://en.wikipedia.org/wiki/Rightmove" },
        { "@type": "Organization", "name": "Solirius Consulting" },
        { "@type": "Organization", "name": "Sky", "sameAs": "https://en.wikipedia.org/wiki/Sky_Group" },
        { "@type": "Organization", "name": "GLEAT" },
        { "@type": "Organization", "name": "Welcome Break Waitrose" },
        { "@type": "Organization", "name": "IVSTEL" },
        { "@type": "EducationalOrganization", "name": "Oaklands College" }
      ],
      "knowsAbout": [
        "Software Engineering", "Backend Development", "Full Stack Engineering",
        "Go", "TypeScript", "React",
        "gRPC", "Kafka", "Postgres", "Redis", "AWS",
        "Docker", "Terraform", "Distributed Systems", "Microservices"
      ],
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "name": "BSc Computer Science (First Class Honours)",
          "credentialCategory": "degree",
          "recognizedBy": {
            "@type": "EducationalOrganization",
            "name": "University of Hertfordshire",
            "sameAs": "https://en.wikipedia.org/wiki/University_of_Hertfordshire"
          }
        },
        {
          "@type": "EducationalOccupationalCredential",
          "name": "Certified ScrumMaster (2020 to 2022)",
          "credentialCategory": "certification"
        }
      ],
      "sameAs": [
        "https://alec.today/",
        "https://hire.alec.today/",
        "https://date.alec.today/",
        "https://gift.alec.today/",
        "https://github.com/alectronic0",
        "https://www.linkedin.com/in/alectronic0/",
        "https://www.instagram.com/alectronic0/",
        "https://www.tiktok.com/@alectronic0",
        "https://www.pinterest.com/alectronic0/",
        "https://t.me/alectronic0"
      ]
    }
  }
  </script>
`;
})();
