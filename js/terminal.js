const DATA={whoami:'Sourabh Nandal - Computer Science Student & Developer, B.Tech CSE at KL University.',
about:'Building with code. Exploring technology. Turning curious ideas into working projects.',
skills:'Programming: Java, Python\nWeb: HTML, CSS, JavaScript\nHardware & IoT: ESP32, sensors, microcontrollers\nTools: Git, GitHub, VS Code\nLevel: Intermediate',
projects:'CampusGuide - smart campus tour & inspection rover (ESP32)\nNetra - web project (HTML, CSS, JS)\nCORS NAV - CORS-based mobility & navigation (GNSS, RINEX)',
socials:'Email: sourabhnandal4163@gmail.com\nGitHub: github.com/sourabh-nandal03\nInstagram: @sourabh_nandal03'};
const t=document.getElementById('term');
if(t){const out=t.querySelector('pre'),inp=t.querySelector('input');out.textContent='Type "help" to list commands.\n';
t.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const c=inp.value.trim().toLowerCase();inp.value='';out.textContent+=`$ ${c}\n`;
if(c==='clear')out.textContent='';else if(c==='help')out.textContent+='Commands: '+['help',...Object.keys(DATA),'clear'].join(', ')+'\n';else if(DATA[c])out.textContent+=DATA[c]+'\n';else if(c)out.textContent+=`command not found: ${c}. Try "help".\n`;t.scrollTop=t.scrollHeight})}
