// Amounts checked in December 2026 on the official pages where the page shows them, and in startup credit directories.
// tiers: [amount, requirement keys]. need: what unlocks the biggest amount. rule(answers) = what you can ask for.
const P=[
{id:'google',n:'Google',t:'google',c:'#1A5CF0',k:'cloud',u:'https://cloud.google.com/startup',tiers:[[2000,['mvp','y2']],[200000,['vc']],[350000,['vc','ai']]],r:a=>a.vc?(a.ai?350000:200000):a.mvp?2000:0},
{id:'cloudflare',n:'Cloudflare',t:'cloudflare',c:'#F06A0A',k:'cloud',u:'https://www.cloudflare.com/startups/',tiers:[[10000,['self']],[100000,['vc','part']],[350000,['vc5','part']]],r:a=>a.vc&&a.part?350000:a.co?10000:0},
{id:'aws',n:'AWS',t:'aws',c:'#1D2738',k:'cloud',u:'https://aws.amazon.com/startups/credits',tiers:[[1000,['self']],[5000,['sel']],[200000,['part']]],r:a=>a.part?200000:a.mvp?1000:0},
{id:'databricks',n:'Databricks',t:'databricks',c:'#D92B17',k:'data',u:'https://www.databricks.com/product/startups',tiers:[[1000,['self']],[200000,['vc']]],r:a=>a.vc?200000:a.mvp?1000:0},
{id:'microsoft',n:'Microsoft',t:'microsoft',c:'#0F6CC4',k:'cloud',u:'https://www.microsoft.com/en-us/startups',tiers:[[200,['free']],[5000,['co']],[150000,['use']]],r:a=>a.vc&&a.co?150000:a.co?5000:200},
{id:'zoom',n:'Zoom',t:'zoom',c:'#0B47E0',k:'ai',u:'https://zoom.ai/ai-launchpad',tiers:[[150000,['ai','noeq']]],r:a=>a.ai&&a.mvp?150000:0},
{id:'mixpanel',n:'Mixpanel',t:'mixpanel',c:'#5B34E6',k:'data',u:'https://mixpanel.com/startups',tiers:[[145000,['co','y5','cap8']]],r:a=>a.co?145000:0},
{id:'datadog',n:'Datadog',t:'datadogw',c:'#632CA6',k:'data',u:'https://www.datadoghq.com/partner/datadog-for-startups/',tiers:[[100000,['part','neu']]],r:a=>a.part?100000:0},
{id:'digitalocean',n:'DigitalOcean',t:'digitalocean',c:'#0069FF',k:'cloud',u:'https://www.digitalocean.com/startups',tiers:[[100000,['part']]],r:a=>a.part?100000:0},
{id:'posthog',n:'PostHog',t:'posthog',c:'#E2541B',k:'data',u:'https://posthog.com/startups',tiers:[[50000,['co','y2','cap5']]],r:a=>a.co?50000:0},
{id:'vercel',n:'Vercel',t:'vercelw',c:'#111111',k:'cloud',u:'https://vercel.com/startups',tiers:[[30000,['part']]],r:a=>a.part?30000:0},
{id:'replit',n:'Replit',t:'replit',c:'#D9560A',k:'ai',u:'https://replit.com/startups',tiers:[[25000,['part']]],r:a=>a.part?25000:0},
{id:'github',n:'GitHub',t:'githubw',c:'#24292F',k:'work',u:'https://github.com/enterprise/startups',tiers:[[10000,['vc','part']]],r:a=>a.vc&&a.part?10000:0},
{id:'algolia',n:'Algolia',t:'algolia',c:'#003DFF',k:'data',u:'https://www.algolia.com/industries-and-solutions/startups',tiers:[[10000,['y3','cap5']]],r:a=>a.mvp?10000:0},
{id:'sentry',n:'Sentry',t:'sentry',c:'#4A3B7C',k:'data',u:'https://sentry.io/for/startups/apply/',tiers:[[5000,['y2','cap5','neu']]],r:a=>a.mvp?5000:0},
{id:'clickup',n:'ClickUp',t:'clickup',c:'#7B3FF2',k:'work',u:'https://clickup.com/startup-program',tiers:[[3000,['vc','y5']]],r:a=>a.vc?3000:0},
{id:'nvidia',n:'NVIDIA',t:'nvidia',c:'#4E7C00',k:'ai',u:'https://www.nvidia.com/en-us/startups/',o:'o_nv',q:['co','y10']},
{id:'openai',n:'OpenAI',t:'openaiw',c:'#12302A',k:'ai',u:'https://openai.com/business/why-openai/startups/',o:'o_oa',q:['part']},
{id:'elevenlabs',n:'ElevenLabs',t:'elevenlabs',c:'#1B1B1F',k:'ai',u:'https://elevenlabs.io/startup-grants',o:'o_el',q:['e25']},
{id:'stripe',n:'Stripe',t:'stripe',c:'#635BFF',k:'work',u:'https://stripe.com/startups',o:'o_st',q:['vc']},
{id:'notion',n:'Notion',t:'notion',c:'#2B2B2B',k:'work',u:'https://www.notion.com/startups',o:'o_no',q:['e100','neu']},
{id:'hubspot',n:'HubSpot',t:'hubspot',c:'#E8552D',k:'work',u:'https://www.hubspot.com/startups',o:'o_hs',q:['vc']},
{id:'atlassian',n:'Atlassian',t:'atlassian',c:'#0052CC',k:'work',u:'https://www.atlassian.com/software/startups',o:'o_y1',q:['vc','neu']},
{id:'gitlab',n:'GitLab',t:'gitlab',c:'#D9481C',k:'work',u:'https://about.gitlab.com/solutions/startups/',o:'o_gl',q:['vc','neu']},
{id:'intercom',n:'Intercom',t:'intercom',c:'#13605A',k:'work',u:'https://www.intercom.com/early-stage',o:'o_ic',q:['e15','neu']},
{id:'linear',n:'Linear',t:'linear',c:'#4854C7',k:'work',u:'https://linear.app/startups',o:'o_m6',q:['part','neu']},
{id:'tailscale',n:'Tailscale',t:'tailscale',c:'#3A3A44',k:'cloud',u:'https://tailscale.com/startup-program',o:'o_y1',q:['noinv','neu']},
{id:'anthropic',n:'Anthropic',t:'anthropic',c:'#8A5A3C',k:'ai',u:'https://claude.com/programs/startups',o:'o_full',q:['part'],full:1}
];
const HERO=['google','cloudflare','aws','databricks','microsoft','zoom'];
