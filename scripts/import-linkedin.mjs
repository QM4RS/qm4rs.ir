import fs from 'node:fs';
const entries=JSON.parse(fs.readFileSync('linkedin-publications.json','utf8'));
const headings={
 'ai-malware-analysis':['The experiment'], 'quizland-story':[],
};
for(const entry of entries){
 const {slug,title,tag,lang,id,body}=entry;
 const date=new Date(Number(BigInt(id)>>22n)).toISOString().slice(0,10);
 const tags=[tag,...(body.match(/^#[^\n]+$/gm)||[]).flatMap(s=>s.match(/#[^\s]+/g)||[]).map(x=>x.slice(1))];
 const metadata={title,description:lang==='fa'?'نوشتهٔ اصلی مهدی کارزاری در لینکدین؛ بازنشر کامل متن.':'Original LinkedIn publication by Mahdi Karzari, republished in full.',date,lang,tags:[...new Set(tags)].slice(0,7),source:'https://www.linkedin.com/feed/update/urn:li:activity:'+id+'/',kind:'LinkedIn publication'};
 const header=Object.entries(metadata).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n');
 // Preserve original paragraphs and all words; only line breaks and markdown link rendering.
 const normalized=body.replace(/(^|\n)(https:\/\/[^\s]+)(?=\n|$)/g,'$1<$2>').replace(/(^|\n)• /g,'$1- ').replace(/([^\n])\n(?!\n|[-•])/g,'$1\n\n');
 fs.writeFileSync('src/content/blog/'+slug+'.md','---\n'+header+'\n---\n\n'+normalized+'\n');
}
