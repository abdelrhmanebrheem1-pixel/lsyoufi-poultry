import { h, api, icon } from '../lib.js';
import { state, go } from '../app.js';
import { productCard, catCard, skeletonGrid, emptyState } from './shared.js';
export async function render({mode='categories',params=[],query=new URLSearchParams()}={}) {
 const root=h('main',{class:'container'});
 const title=mode==='search'?'نتائج البحث':mode==='favorites'?'المفضلة':'كل الأقسام';
 root.append(h('header',{class:'page-head'},h('h1',{},title)));
 if(mode==='categories'||mode==='category'){
   const cats=state.categories||[];
   const grid=h('div',{class:'cats'});
   cats.forEach(c=>grid.append(catCard(c)));
   root.append(grid);
   if(mode==='category'&&params[0]){
     const cat=cats.find(x=>x.slug===params[0]);
     if(cat){root.append(h('h2',{},cat.name)); const data=await api('/api/products?category='+encodeURIComponent(cat.slug)); const g=h('div',{class:'grid'}); (data.items||[]).forEach(p=>g.append(productCard(p))); root.append(g);}
   }
   return root;
 }
 const q=query.get('q')||'';
 const data=await api('/api/products?limit=48'+(q?'&q='+encodeURIComponent(q):''));
 const grid=h('div',{class:'grid'});
 (data.items||[]).forEach(p=>grid.append(productCard(p)));
 root.append(grid);
 if(!(data.items||[]).length) root.append(emptyState('لا توجد منتجات حالياً','جرّب البحث بكلمات أخرى'));
 return root;
}