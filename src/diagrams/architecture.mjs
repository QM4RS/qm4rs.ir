// Coordinates and labels are based on the corresponding case-study documentation.
// These conceptual graphs do not disclose private deployment topology.
const W=600;
const node=(x,y,w,title,detail='',type='component',h=62)=>({x,y,w,h,title,detail,type});
const edge=(d,label='',x=0,y=0)=>({d,label,x,y});
const group=(x,y,w,h,label,labelX=x+14,anchor='start')=>({x,y,w,h,label,labelX,anchor});
const diagrams={
 'fridabox':{
  title:'FridaBox runtime architecture',caption:'The host manages imports and launch modes; instrumentation is an optional part of the private guest environment.',height:442,
  groups:[group(16,174,568,250,'Private virtual environment')],
  nodes:[node(190,12,220,'Original APK','Unmodified source artifact','external'),node(165,98,270,'Host workspace','Import · metadata · launch mode'),node(165,207,270,'Bcore','Virtual package and runtime','core'),node(37,296,242,'Guest process','Guest class loader'),node(321,296,242,'Frida Gadget','Optional instrumentation','optional'),node(324,375,111,'Local agent','On-device','output',42),node(446,375,116,'Desktop','Controller','output',42)],
  edges:[edge('M300 74V98'),edge('M300 160V207'),edge('M300 269V282H158V296'),edge('M300 269V282H442V296'),edge('M442 358V366H379.5V375'),edge('M442 358V366H504V375')]
 },
 'quizland':{
  title:'QuizLand system architecture',caption:'Conceptual application architecture based on the documented project structure; not a production infrastructure map.',height:445,
  groups:[group(16,94,568,339,'PHP application & persistence',300,'middle')],
  nodes:[node(28,12,246,'Bale client','Messaging bot','external'),node(326,12,246,'Mini-app','HTML · CSS · JavaScript','external'),node(37,122,228,'Bot API adapter','Platform events'),node(335,122,228,'HTTP interface','Mini-app requests'),node(165,211,270,'Application services','Handlers · business logic','core'),node(29,296,166,'Game logic','Duels · questions','component',52),node(217,296,166,'User / social','Profiles · relations','component',52),node(405,296,166,'Background work','Scheduled tasks','component',52),node(205,367,190,'MariaDB','Persistent state','database',58)],
  edges:[edge('M151 74V122'),edge('M449 74V122'),edge('M151 184V196H300V211'),edge('M449 184V196H300V211'),edge('M300 273V283H112V296'),edge('M300 273V296'),edge('M300 283H488V296'),edge('M112 348V357H300V367'),edge('M300 348V367'),edge('M488 348V357H300V367')]
 },
 'il2cpp-analyzer-ida':{
  title:'IL2CPP symbol restoration pipeline',caption:'The mapping layer connects metadata from the matching build to locations in the IDA analysis database.',height:236,
  nodes:[node(16,19,170,'dump.cs','Class / method metadata','external'),node(215,19,170,'Parser','Methods · offsets'),node(414,19,170,'Address mapping','Native locations','core'),node(414,151,170,'IDA database','Names · arguments','output'),node(16,151,170,'Native binary','Matching Unity build','external')],
  edges:[edge('M186 50H215'),edge('M385 50H414'),edge('M499 81V151','IDAPython',499,113),edge('M186 182H306V118H461V151')]
 },
 'python-apktool':{
  title:'Python wrapper & external toolchain',caption:'The wrapper coordinates operations; Android command-line tools perform package transformations.',height:288,
  groups:[group(16,154,568,118,'Subprocess boundary',208,'middle')],
  nodes:[node(25,14,245,'Python caller','Local automation','external'),node(330,14,245,'Wrapper API','Operation coordination','core'),node(34,191,166,'apktool','Decode · rebuild'),node(217,191,166,'apksigner','Signing'),node(400,191,166,'zipalign','Alignment')],
  edges:[edge('M270 45H330'),edge('M452.5 76V126H117V191'),edge('M300 126V191'),edge('M452.5 126H483V191')]
 },
 'frida-java-crypto-spy':{
  title:'Runtime observation in an authorized lab',caption:'Selected Java cryptographic operations are observed in a controlled test; results are presented to the analyst.',height:210,
  groups:[group(16,12,568,111,'Synthetic test environment')],
  nodes:[node(35,48,243,'Synthetic test app','Owned / authorized app','external'),node(322,48,243,'Java crypto API','Runtime operations','core'),node(35,143,243,'Analyst observations','Structured output','output'),node(322,143,243,'Instrumentation','Observation layer','optional')],
  edges:[edge('M278 79H322'),edge('M443.5 110V143'),edge('M322 174H278')]
 },
 'gpt-agent':{
  title:'File-scoped AI development workflow',caption:'Selected local context is assembled before the API request; optional revision history remains a separate input.',height:424,
  groups:[group(16,12,568,307,'JavaFX desktop workspace')],
  nodes:[node(32,46,248,'Local project','Source files','external'),node(320,46,248,'File selection','Developer-selected context'),node(32,143,248,'Revision history','Optional local context','optional'),node(320,143,248,'Context pack','Selected files + history','core'),node(320,348,248,'OpenAI Responses API','Configured model service','external'),node(32,242,248,'Response / code viewer','Monaco · developer review','output')],
  edges:[edge('M280 77H320'),edge('M444 108V143'),edge('M280 174H320'),edge('M444 205V348'),edge('M320 379H156V304')]
 },
 'bazaar-apk-downloader':{
  title:'APK lookup & download workflow',caption:'Package identification, request handling and response parsing are separated; output depends on the supported command mode.',height:228,
  nodes:[node(16,16,174,'Package / URL','Input','external'),node(213,16,174,'Resolver','Normalize input'),node(410,16,174,'Request profile','Marketplace request','core'),node(410,101,174,'Response parser','Available metadata'),node(16,158,174,'JSON metadata','Structured result','output'),node(213,158,174,'APK download','File stream','output')],
  edges:[edge('M190 47H213'),edge('M387 47H410'),edge('M497 78V101'),edge('M410 132H103V158'),edge('M300 132V158')]
 },
 'base42-persian':{
  title:'Reversible radix-42 representation',caption:'Encoding and decoding are inverse operations using the same ordered 42-symbol alphabet.',height:210,
  nodes:[node(16,16,176,'Input','Original representation','external'),node(212,16,176,'Radix conversion','Base 42','core'),node(408,16,176,'Persian symbols','32 letters + 10 digits','output'),node(408,132,176,'Persian symbols','Encoded representation','external'),node(212,132,176,'Inverse mapping','Same alphabet order','core'),node(16,132,176,'Original output','Decoded representation','output')],
  edges:[edge('M192 47H212'),edge('M388 47H408'),edge('M408 163H388'),edge('M212 163H192')],
  notes:[{x:16,y:100,text:'ENCODE →'},{x:584,y:116,text:'← DECODE',anchor:'end'}]
 },
 'bale-bot':{
  title:'Messaging API wrapper architecture',caption:'The PHP wrapper separates application logic from the remote bot API and exposes structured response objects.',height:231,
  nodes:[node(16,19,174,'Bot application','Product logic','external'),node(213,19,174,'API wrapper','PHP interface','core'),node(410,19,174,'HTTPS bot API','Bale platform','external'),node(213,149,174,'Response objects','Structured results','output')],
  edges:[edge('M190 50H213'),edge('M387 50H410'),edge('M497 81V115H300V149'),edge('M213 180H103V81')]
 },
 'cve-2026-0023':{
  title:'Android update-ownership policy boundary',caption:'Ownership policy and cryptographic signature validation are independent checks feeding the installation decision.',height:391,
  groups:[group(16,82,568,302,'Android package installation boundary')],
  nodes:[node(190,10,220,'Installer request','Untrusted input','external'),node(165,111,270,'PackageInstaller','Policy evaluation','core'),node(35,195,247,'Ownership check','Installer ownership policy'),node(318,195,247,'Signature validation','APK signature compatibility')],
  edges:[edge('M300 72V111'),edge('M300 173V182H158.5V195'),edge('M300 173V182H441.5V195')],
  // The decision stays inside the platform boundary.
  extra:node(190,314,220,'Install decision','Policy outcome','output'),
  extraEdges:[edge('M158.5 257V293H300V314'),edge('M441.5 257V293H300V314')]
 },
 'cve-2026-0075':{
  title:'ContactsProvider authorization boundary',caption:'Both ordinary results and error responses must preserve the caller’s permission boundary.',height:349,
  groups:[group(16,84,568,248,'Android provider trust boundary')],
  nodes:[node(190,10,220,'Caller','Application request','external'),node(165,113,270,'ContentResolver / provider','ContactsProvider2','core'),node(165,200,270,'Permission / query checks','Authorized execution'),node(36,288,247,'Allowed result','Permitted data only','output',38),node(318,288,247,'Sanitized error','No protected data','output',38)],
  edges:[edge('M300 72V113'),edge('M300 175V200'),edge('M300 262V274H159.5V288'),edge('M300 262V274H441.5V288')]
 }
};

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function renderNode({x,y,w,h,title,detail,type}){
 const labelY=y+h/2-(detail?4:-5)+(type==='database'?6:0), detailY=labelY+17;
 const shape=type==='database'?`<path class="architecture-db-shape" d="M${x} ${y+9}C${x} ${y-3} ${x+w} ${y-3} ${x+w} ${y+9}V${y+h-9}C${x+w} ${y+h+3} ${x} ${y+h+3} ${x} ${y+h-9}Z M${x} ${y+9}C${x} ${y+21} ${x+w} ${y+21} ${x+w} ${y+9}"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>`;
 return `<g class="architecture-node architecture-${type}">${shape}<text class="architecture-label" x="${x+w/2}" y="${labelY}" text-anchor="middle">${esc(title)}</text>${detail?`<text class="architecture-sub" x="${x+w/2}" y="${detailY}" text-anchor="middle">${esc(detail)}</text>`:''}</g>`;
}
export function renderDiagram(id){
 const data=diagrams[id];
 if(!data)throw new Error('Unknown architecture diagram: '+id);
 const marker='architecture-arrow-'+id;
 const nodes=[...data.nodes,...(data.extra?[data.extra]:[])];
 const edges=[...data.edges,...(data.extraEdges||[])];
 const groupSvg=(data.groups||[]).map(g=>`<g class="architecture-boundary"><rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="14"/><text x="${g.labelX}" y="${g.y+20}" text-anchor="${g.anchor}">${esc(g.label)}</text></g>`).join('');
 const edgeSvg=edges.map(e=>`<path class="architecture-edge" d="${e.d}" marker-end="url(#${marker})"/>${e.label?`<text class="architecture-edge-label" x="${e.x+10}" y="${e.y}" >${esc(e.label)}</text>`:''}`).join('');
 const notes=(data.notes||[]).map(n=>`<text class="architecture-note" x="${n.x}" y="${n.y}" text-anchor="${n.anchor||'start'}">${esc(n.text)}</text>`).join('');
 const description=data.caption+' Components: '+nodes.map(n=>n.title).join('; ')+'.';
 return `<figure class="architecture-figure" data-architecture="${id}"><div class="architecture-scroll" tabindex="0" role="region" aria-label="${esc(data.title)} diagram"><svg class="architecture-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${data.height}" role="img" aria-labelledby="${id}-diagram-title ${id}-diagram-desc"><title id="${id}-diagram-title">${esc(data.title)}</title><desc id="${id}-diagram-desc">${esc(description)}</desc><defs><marker id="${marker}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="architecture-arrow" d="M0 0L10 5L0 10Z"/></marker></defs>${groupSvg}${edgeSvg}${nodes.map(renderNode).join('')}${notes}</svg></div><figcaption><span>${esc(data.caption)}</span><span class="architecture-mobile-hint">Swipe horizontally to see the full diagram.</span></figcaption></figure>`;
}
export default function remarkArchitecture(){
 return tree=>{
  function walk(node){
   if(!Array.isArray(node.children))return;
   node.children=node.children.map(child=>child.type==='code'&&child.lang==='architecture'?{type:'html',value:renderDiagram(child.value.trim())}:child);
   node.children.forEach(walk);
  }
  walk(tree);
 };
}
