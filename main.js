(function(){
var root=document.documentElement,tb=document.getElementById('themeBtn'),mb=document.getElementById('menuBtn'),mn=document.getElementById('menu');
function lbl(){tb.textContent=root.classList.contains('dark')?'Light mode':'Dark mode'}lbl();
tb.addEventListener('click',function(){root.classList.toggle('dark');try{localStorage.theme=root.classList.contains('dark')?'dark':'light'}catch(e){}lbl();if(window.CHARTS)location.reload()});
mb.addEventListener('click',function(){var o=mn.classList.toggle('hidden');mn.classList.toggle('flex');mn.classList.toggle('flex-col');mn.classList.toggle('mt-3');mb.setAttribute('aria-expanded',String(!o))});
mn.classList.add('hidden');mn.classList.remove('md:flex');mn.classList.add('md:flex');
document.querySelectorAll('.toggle').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.dataset.target),h=t.classList.toggle('hidden');b.textContent=h?'Show output':'Hide output';b.setAttribute('aria-expanded',String(!h))})});
var rows=document.getElementById('rows');
if(rows&&window.DISTRICTS){var q=document.getElementById('q'),s=document.getElementById('st'),c=document.getElementById('cnt');
var states=Array.from(new Set(DISTRICTS.map(function(d){return d[0]}))).sort();states.forEach(function(x){var o=document.createElement('option');o.value=o.textContent=x;s.appendChild(o)});
function f(v){return v===null?'-':v}
function draw(){var t=q.value.trim().toLowerCase(),st=s.value;var r=DISTRICTS.filter(function(d){return(!st||d[0]===st)&&(!t||d[1].toLowerCase().indexOf(t)>-1)});
rows.innerHTML=r.map(function(d){return '<tr>'+d.map(function(v,i){return '<td class="px-3 py-2 border-t border-slate-200 dark:border-slate-700">'+(i<2?v:f(v))+'</td>'}).join('')+'</tr>'}).join('');c.textContent='Showing '+r.length+' of '+DISTRICTS.length+' districts'}
q.addEventListener('input',draw);s.addEventListener('change',draw);draw()}
if(window.CHARTS&&window.Chart){var C=CHARTS,dk=root.classList.contains('dark');Chart.defaults.color=dk?'#e2e8f0':'#334155';Chart.defaults.borderColor=dk?'#475569':'#e2e8f0';
function el(i){return document.getElementById(i)}
new Chart(el('c1'),{type:'pie',data:{labels:C.tier.labels,datasets:[{data:C.tier.data,backgroundColor:['#34d399','#38bdf8','#f87171']}]}});
new Chart(el('c2'),{type:'bar',data:{labels:C.top.labels,datasets:[{label:'Average cost (Rs)',data:C.top.data,backgroundColor:'#0f766e'}]},options:{indexAxis:'y',plugins:{legend:{display:false}}}});
new Chart(el('c3'),{type:'bar',data:{labels:C.bins.labels,datasets:[{label:'NFHS-4',data:C.bins.n4,backgroundColor:'#94a3b8'},{label:'NFHS-5',data:C.bins.n5,backgroundColor:'#0f766e'}]},options:{scales:{x:{title:{display:true,text:'Households with insurance (%)'}},y:{title:{display:true,text:'Districts'}}}}});
new Chart(el('c4'),{type:'scatter',data:{datasets:[{label:'District',data:C.sc,backgroundColor:'rgba(15,118,110,.55)'}]},options:{plugins:{legend:{display:false}},scales:{x:{title:{display:true,text:'Insurance coverage (%)'}},y:{title:{display:true,text:'Out-of-pocket cost per delivery (Rs)'}}}}})}
})();
