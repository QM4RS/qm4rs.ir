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
const expectedArticles={'maxvpn-malware-report':9,'android-permission-levels':15,'google-play-protect-scanning':4};
for(const [slug,figures] of Object.entries(expectedArticles)){
 const md=fs.readFileSync(path.join('src/content/blog',slug+'.md'),'utf8');
 const file=path.join(root,'blog',slug,'index.html');
 const rendered=fs.readFileSync(file,'utf8');
 assert.equal((rendered.match(/<img /g)||[]).length,figures,slug+' missing figures');
 assert.ok(!md.includes('�'),slug+' has broken extracted glyphs');
 if(slug==='android-permission-levels') continue;
 const pdf=path.join(root,'articles',slug,'original.pdf');
 assert.ok(fs.readFileSync(pdf).subarray(0,5).toString()==='%PDF-',slug+' missing original PDF');
 assert.ok(rendered.includes('/qm4rs.ir/articles/'+slug+'/original.pdf'),slug+' lacks PDF link');
}
assert.ok(!fs.existsSync('linkedin-publications.json'),'Feed post archive must not be published');
assert.ok(!fs.existsSync(path.join(root,'blog','career-direction','index.html')),'Feed posts must not be published');
assert.ok(fs.existsSync(path.join(root,'pagefind/pagefind.js')));
assert.ok(fs.existsSync(path.join(root,'rss.xml')));
console.log('Verified '+html.length+' HTML pages, '+posts.length+' Markdown article files, local links, RTL, RSS and search index.');
