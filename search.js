// ===== Battle search =====
// Lets the user type a battle name, place, country, commander, year or war.
// Needs (defined in app.js): B, $, warOf, cardHtml, draw, render.
// The hook in render() calls renderSearch() when the search box has 2+ letters.
function norm2(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function renderSearch(sq){
 const terms=norm2(sq).split(/\s+/).filter(Boolean);
 const all=B.filter(b=>{const h=norm2([b[0],b[3],b[11],b[6],b[7],b[1]<0?(-b[1])+' bce':String(b[1]),warOf(b)].join(' '));return terms.every(t=>h.includes(t))}).sort((a,b)=>a[1]-b[1]);
 const list=all.slice(0,60);
 $('ye').textContent='';$('bg').classList.remove('on');
 $('status').textContent=all.length?'Search: '+all.length+' battle'+(all.length>1?'s':'')+' match “'+sq+'”'+(all.length>60?' (showing the first 60 by date)':'')+' · other filters are ignored while searching':'No battles match “'+sq+'”. Try a battle name, place, country, commander or war.';
 $('cards').innerHTML=list.map(cardHtml).join('');
 draw('',list,list,list.length>0)}

$('sq').addEventListener('input',render);
$('sl').innerHTML=B.map(b=>'<option value="'+b[0].replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">').join('');
