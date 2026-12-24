import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root='dist',base='/qm4rs.ir/';
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
const html=walk(root).filter(x=>x.endsWith('.html'));
const broken=[];
for(const file of html){
 const text=fs.readFileSync(file,'utf8');
 for(const match of text.matchAll(/(?:href|src)="(\/qm4rs\.ir(?:\/[^"?#]*)?)/g)){
  const rel=decodeURIComponent(match[1].replace(/^\/qm4rs\.ir\/?/,''));
  const dest=path.join(root,rel);if(!fs.existsSync(dest))broken.push(file+' → '+match[1]);
 }
 assert.ok(text.includes('<title>'),file+' lacks title');
 assert.ok(text.includes('name="viewport"'),file+' lacks viewport');
}
assert.deepEqual(broken,[]);
const posts=walk('src/content/blog').filter(file=>/\.mdx?$/.test(file));
for(const mdFile of posts){const md=fs.readFileSync(mdFile,'utf8'); if(/^draft:\s*true/m.test(md))continue; const slug=path.relative('src/content/blog',mdFile).replace(/\.mdx?$/,''); const file=path.join(root,'blog',slug,'index.html'); assert.ok(fs.existsSync(file),file); if(/^lang:\s*["']?fa/m.test(md))assert.ok(fs.readFileSync(file,'utf8').includes('dir="rtl"'));}
const expectedArticles={'maxvpn-malware-report':{figures:9,headings:20,blocks:10,rows:0},'android-permission-levels':{figures:15,headings:63,blocks:0,rows:26},'google-play-protect-scanning':{figures:4,headings:15,blocks:0,rows:0}};
for(const [slug,{figures,headings,blocks,rows}] of Object.entries(expectedArticles)){
 const md=fs.readFileSync(path.join('src/content/blog',slug+'.md'),'utf8');
 const file=path.join(root,'blog',slug,'index.html');
 const rendered=fs.readFileSync(file,'utf8');
 assert.equal((rendered.match(/<img /g)||[]).length,figures,slug+' missing figures');
 assert.ok(!md.includes('�'),slug+' has broken extracted glyphs');
 assert.match(md,/^lang: "en"$/m,slug+' must use English metadata');
 assert.ok(!/[\u0600-\u06ff]/u.test(md),slug+' contains untranslated Persian text');
 assert.ok(rendered.includes('lang="en" dir="ltr"'),slug+' must render LTR');
 assert.equal((md.match(/^#{2,3} /gm)||[]).length,headings,slug+' lost headings');
 assert.equal((md.match(/^```/gm)||[]).length/2,blocks,slug+' lost code blocks');
 assert.equal((md.match(/^\|/gm)||[]).length,rows,slug+' lost table rows');
 if(slug==='android-permission-levels') continue;
 const pdf=path.join(root,'articles',slug,'original.pdf');
 assert.ok(fs.readFileSync(pdf).subarray(0,5).toString()==='%PDF-',slug+' missing original PDF');
 assert.ok(rendered.includes('/qm4rs.ir/articles/'+slug+'/original.pdf'),slug+' lacks PDF link');
}
assert.ok(!fs.existsSync('linkedin-publications.json'),'Feed post archive must not be published');
assert.ok(!fs.existsSync(path.join(root,'blog','career-direction','index.html')),'Feed posts must not be published');
assert.ok(fs.existsSync(path.join(root,'pagefind/pagefind.js')));
assert.ok(fs.existsSync(path.join(root,'rss.xml')));
console.log('Verified '+html.length+' HTML pages, '+posts.length+' Markdown article files, local links, English translation structure, LTR, figures, RSS and search index.');
for(const [section,slugs] of Object.entries({
 projects:['fridabox','quizland','il2cpp-analyzer-ida','python-apktool','frida-java-crypto-spy','gpt-agent','bazaar-apk-downloader','base42-persian','bale-bot'],
 research:['cve-2026-0023','cve-2026-0075'],
 blog:Object.keys(expectedArticles)
})){
 const index=fs.readFileSync(path.join(root,section,'index.html'),'utf8');
 for(const slug of slugs){
   assert.ok(index.includes('data-icon="'+slug+'"'),slug+' missing list icon');
   assert.ok(fs.readFileSync(path.join(root,section,slug,'index.html'),'utf8').includes('data-icon="'+slug+'"'),slug+' missing detail icon');
 }
}
const resume=fs.readFileSync(path.join(root,'resume/index.html'),'utf8');
for(const icon of ['telecom','aiooo','independent','university','icpc','ravin','analysis','reverse','code','engineering'])assert.ok(resume.includes('data-icon="'+icon+'"'),icon+' missing resume mark');
assert.ok(fs.existsSync(path.join(root,'icons/aiooo.png')));
console.log('Verified semantic icons on all project, research, writing and resume entries.');
for(const section of ['projects','research']){
 const documents=walk('src/content/'+section).filter(x=>x.endsWith('.md'));
 for(const doc of documents){
  const slug=path.basename(doc,'.md');
  const rendered=fs.readFileSync(path.join(root,section,slug,'index.html'),'utf8');
  assert.ok(rendered.includes('data-architecture="'+slug+'"'),slug+' missing visual architecture');
  assert.ok(rendered.includes('id="'+slug+'-diagram-title"'),slug+' missing accessible diagram title');
  assert.ok(rendered.includes('marker-end="url(#architecture-arrow-'+slug+')"'),slug+' has no directed edges');
  assert.ok(!rendered.includes('<pre '),slug+' retains a text-only architecture block');
 }
}
console.log('Verified 11 architecture illustrations with accessible labels and directed edges.');
const brandedProjects=['fridabox','base42-persian','python-apktool','quizland'];
for(const slug of brandedProjects){
 const asset='icons/projects/'+slug+'.webp';
 assert.ok(fs.existsSync(path.join(root,asset)),slug+' missing original logo asset');
 for(const file of [path.join(root,'projects/index.html'),path.join(root,'projects',slug,'index.html')]){
  const page=fs.readFileSync(file,'utf8');
  assert.ok(page.includes('src="'+base+asset+'"'),file+' missing original '+slug+' logo');
 }
}
const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const slug of ['fridabox','python-apktool','quizland'])assert.ok(home.includes('src="'+base+'icons/projects/'+slug+'.webp"'),slug+' missing homepage logo');
console.log('Verified original project logos on cards and detail pages.');
