import rss from '@astrojs/rss';
import {published,url} from '../utils/site';
export async function GET(context:any){return rss({title:'Mahdi Karzari — Writing',description:'Android security, engineering and research',site:context.site,items:(await published('blog')).filter(e=>e.data.date).map(e=>({title:e.data.title,description:e.data.description,pubDate:e.data.date!,link:url('blog/'+e.id+'/')}))});}
