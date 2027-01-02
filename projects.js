// Each project: icon, name, where it stands, one line, and what its button opens (a window id or a link).
const ASK = 'https://www.linkedin.com/in/jbelmana';
const PROJECTS = [
  ['bank', 'LendMatrix', 'Live', 'Lending software with paying customers. I co-founded it and built most of its AI features.', 'lendmatrix'],
  ['chart', 'MIroTrader', 'Still building', 'A bull agent and a bear agent argue about the market. Python, paper money only.', 'miro'],
  ['tree', 'Mango Tree', 'Still building', 'My own setup for running coding agents, with the skills, rules and safety checks they work under. Built on Claude Code and some open source.', ASK],
  ['phone', 'Social Labs', 'Still building', "A social media and marketing manager that you install on your own machine. It isn't finished, but the part that drafts replies in one person's voice is public.", 'https://github.com/jbelmana/voice-drafts'],
  ['gpu', 'GPU box', 'Still building', 'A Linux box with an RTX 3090 I set up for AI models, MIroTrader and Rocket League.', ASK],
  ['error', 'I pushed it', 'Retired', "My coding agent said it pushed. It hadn't. So I built a checker.", 'pushed'],
  ['shield', 'Agent debate', 'Public code', 'AI agents argue a decision. Code checks every number they use, and a wrong one costs the agent its vote.', 'https://github.com/jbelmana/grounded-debate'],
  ['code', 'Agent evals', 'Public code', "Eleven small tests that check what a coding agent really did, using text search and git. Runner adapted from a collaborator's.", 'https://github.com/jbelmana/agent-evals'],
  ['coins', 'Clinic books', 'In use', "A physical therapy clinic's monthly royalty report, mostly automated. Code sorts the bank export, works out the figure, fills in the form and checks the charge.", 'resume'],
  ['box', 'Okin AIO', 'Unfinished', 'E-commerce automation in TypeScript, for sneakers, cards and limited drops. Real purchases are switched off.', ASK],
  ['thumb', 'Thumbs AI', 'Public code', 'Runs my iPhone and a browser from a prompt while I watch. The part that checks the screen before every tap is public.', 'https://github.com/jbelmana/phone-operator'],
  ['foot', 'Footprint', 'Public code', "I built this to get my family's details off people-search sites. It runs on your own computer.", 'https://github.com/jbelmana/footprint-tracker'],
];
(() => {
  const roster = document.querySelector('#roster'), set = (id, text) => { document.getElementById(id).textContent = text; };
  const pick = n => {
    const [art, name, state, text, target] = PROJECTS[n], link = target.startsWith('https:');
    set('pname', name); set('pstate', state); set('ptext', text);
    document.querySelector('#face').innerHTML = icon(art, 128);
    const go = document.createElement(link ? 'a' : 'button'); go.className = 'btn';
    if (link) { go.href = target; go.textContent = target === ASK ? 'Ask me' : 'See code'; } else { go.dataset.open = target; go.textContent = 'Open'; }
    document.querySelector('#pgo').replaceChildren(go);
    [...roster.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  };
  PROJECTS.forEach(([art, name], n) => {
    const b = document.createElement('button');
    b.innerHTML = icon(art, 48); b.append(name); b.onclick = () => pick(n); roster.append(b);
  });
  pick(0);
})();
