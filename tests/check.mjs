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
const posts=JSON.parse(fs.readFileSync('linkedin-publications.json','utf8'));
for(const post of posts){const file=path.join(root,'blog',post.slug,'index.html'); assert.ok(fs.existsSync(file),file); const md=fs.readFileSync(path.join('src/content/blog',post.slug+'.md'),'utf8'); assert.ok(md.includes(post.id)); if(post.lang==='fa')assert.ok(fs.readFileSync(file,'utf8').includes('dir="rtl"'));}
assert.ok(fs.existsSync(path.join(root,'pagefind/pagefind.js')));
assert.ok(fs.existsSync(path.join(root,'rss.xml')));
console.log('Verified '+html.length+' HTML pages, '+posts.length+' original LinkedIn entries, local links, RTL, RSS and search index.');
