const paths={
lab:'M4 3h6v6H4zM14 15h6v6h-6zM7 9v6q0 3 3 3h4M17 4v6m-3-3h6',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
award:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7',
play:'M6 4v16l13-8z',pause:'M8 5v14M16 5v14',back:'M19 12H5m6-6-6 6 6 6',next:'M5 12h14m-6-6 6 6-6 6',down:'M6 9l6 6 6-6',reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',close:'M6 6l12 12M6 18 18 6',check:'M4 12l5 5L20 6',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',bolt:'M14 2 4 14h7l-1 8 10-12h-7z',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.3',out:'M5 19 19 5H7m12 0v12',search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0'}
function icon(k){return '<svg width="19" height="19" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
function art(k){
let p=(d,c='none',s='currentColor',w=2)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`,e=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`,a='#478bff',b='#174ab4',c='#c9e6ff',w='#fff',t='#2ac8bb',v='#9876fa',n='#143563',bars=(col,top,side)=>[0,1,2].map(i=>`<g transform="translate(0 ${-i*15})">`+p('M17 53l32-14 34 14v12L49 81 17 65Z',col)+p('M49 69v12l34-16V53Z',side)+p('M17 53l32-15 34 15-34 16Z',top)+p('M24 61l10 5m5 2 2 1','none',w,3)+'</g>').join('')
let drawing={
laptop:p('M21 18l5-3 59 17v39L61 86 4 66v-4l17-9Z',b)+p('M21 18l60 17v38L21 55Z',a)+p('M26 24l50 14v29L26 52Z',w)+p('M21 55l60 18-20 10L4 62Z',c)+p('M25 60l43 13-8 4-44-13Z',a,n,1)+p('M26 31l50 14',c)+p('M34 39l15 4v10l-15-4Z',a,a)+p('M54 46l14 4m-14 1 10 3','none',a,3),
globe:p('M15 68l34-16 35 16-35 17Z',c)+e(50,42,31,31,'#52bcfa')+e(50,42,15,31,'none')+p('M19 42h62M24 25q26 12 52 0M24 59q26-12 52 0M50 11v62','none',n,1.7)+p('M16 53Q-5 82 54 56T82 27','none',b,4)+e(78,43,5,5,w),
gate:p('M7 66l42-20 44 20-42 21Z','#b7f6ec')+p('M20 67V24L53 9l26 12v44L62 74V39L36 51v24Z',t)+p('M20 24l17 8 42-11L53 9Z','#9ef5e5')+p('M37 32v43l10-5V42l20-8v36l12-5V21Z','#17a796')+p('M8 60l47-21m-12-4 12 4-5 12','none',b,5),
braces:bars(v,'#e3d8ff','#6744c9')+p('M23 15L56 5l18 10v34L57 59 23 43Z','#6944d2')+p('M23 15l34 14 17-14L42 3Z','#d5c5ff')+p('M23 15v32l34 14V29Z',v)+p('M34 29l-6 4 6 8m11 5 6-4-6-8m-7 11 4-15','none',w,3),
server:bars(a,c,b)+p('M38 23l11-5 12 5-12 6Z',w),
db:[0,1,2].map(i=>`<g transform="translate(0 ${-17*i})">`+p('M21 57v15c0 17 58 17 58 0V57Z','#199fba')+e(50,57,29,12,'#8af1ef')+p('M28 70l5 2','none',w,3)+'</g>').join(''),
box:p('M13 28L49 10l38 18v39L49 85 13 67Z',a)+p('M13 28l36 18 38-18-38-18Z',c)+p('M49 46v39l38-18V28Z',b)+p('M32 19l37 18v14','none',w,5),
queue:bars(t,'#b5f7ee','#168e92'),
flow:p('M24 24v40h52V24H24','none',b,5)+e(24,24,13,13,v)+e(76,24,13,13,c)+e(50,64,15,15,t),
bolt:p('M49 8L17 54h24L32 87l51-54H57L71 8Z','#ffbd42'),
key:e(61,33,23,23,'#ffca54')+p('M43 43L12 74v10h13v-8h9v-9h9l12-14','#ffca54')+e(66,28,7,7,w),
chart:p('M14 15v63h76M25 61l18-21 15 12 28-33','none',b,6)+e(43,40,7,7,t)+e(58,52,7,7,v),
mail:p('M10 22h80v54H10Z',c)+p('M10 22l40 32 40-32Z',a)
}
return `<svg class="art" aria-hidden="true" viewBox="0 0 100 96" stroke="${n}" color="${n}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="50" cy="78" rx="39" ry="9" fill="#183f8514" stroke="none"/>${drawing[k]}</svg>`}
