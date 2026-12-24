import {getCollection} from 'astro:content';
export const base=import.meta.env.BASE_URL.replace(/\/$/,'');
export const url=(path='')=>base+'/'+path.replace(/^\//,'');
export const dateLabel=(date?:Date)=>date ? new Intl.DateTimeFormat('en',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).format(date):'';
export const published=async(collection:'blog'|'projects'|'research')=>(await getCollection(collection,({data})=>!data.draft)).sort((a,b)=>a.data.order-b.data.order || (b.data.date?.getTime()??0)-(a.data.date?.getTime()??0) || a.data.title.localeCompare(b.data.title));
export const readTime=(body:string)=>Math.max(1,Math.ceil(body.trim().split(/\s+/).length/220));
