const stocks = [
  ['RELIANCE','Reliance Industries','1,482.65','+2.18%','3.4×','breakout',91,[15,17,14,18,18,11,10,14,9]],
  ['BEL','Bharat Electronics','408.70','+3.42%','4.9×','momentum',89,[20,18,19,16,17,12,14,9,7]],
  ['TATAMOTORS','Tata Motors','742.35','+2.76%','3.1×','breakout',86,[21,20,22,17,18,12,11,9,5]],
  ['ICICIBANK','ICICI Bank','1,439.40','+1.67%','2.4×','momentum',82,[19,17,20,19,14,15,11,9,8]],
  ['SUNPHARMA','Sun Pharma','1,742.10','+1.52%','2.1×','pullback',78,[20,17,19,15,16,13,12,10,11]],
  ['ADANIPORTS','Adani Ports','1,498.90','+2.04%','2.8×','breakout',77,[19,20,18,16,19,14,13,8,9]],
  ['SBIN','State Bank of India','842.55','+1.36%','1.9×','momentum',74,[17,19,17,19,14,15,12,11,10]],
  ['BAJFINANCE','Bajaj Finance','934.70','+1.12%','2.0×','pullback',72,[20,18,19,15,16,13,14,10,9]],
  ['HDFCBANK','HDFC Bank','2,020.30','+0.88%','1.8×','momentum',69,[18,18,16,17,15,13,12,12,10]],
  ['INFY','Infosys','1,587.85','+1.08%','1.7×','pullback',67,[19,18,20,17,15,14,12,12,11]]
];
const trend = values => `<svg viewBox="0 0 90 28" preserveAspectRatio="none"><polyline fill="none" stroke="#1ba779" stroke-width="1.7" points="${values.map((v,i)=>`${i*11},${v}`).join(' ')}"/><circle cx="88" cy="${values[values.length-1]}" r="2.2" fill="#1ba779"/></svg>`;
function renderStocks(){ document.querySelector('#scanner-body').innerHTML=stocks.map((s,i)=>`<tr><td class="rank">${String(i+1).padStart(2,'0')}</td><td class="stock-cell">${s[0]}<small>${s[1]}</small></td><td>${s[2]}</td><td class="up">${s[3]}</td><td><span class="volume-bar"><i style="width:${Math.min(100,parseFloat(s[4])*20)}%"></i></span>${s[4]}</td><td class="trend">${trend(s[7])}</td><td><span class="setup ${s[5]}">${s[5] === 'breakout' ? 'Near breakout' : s[5] === 'momentum' ? 'Trend continuation' : 'VWAP pullback'}</span></td><td class="signal-score">${s[6]} / 100</td></tr>`).join(''); }
const chain = [
 ['17.8L','+18.4%','4.2L','0.62','24,500','−0.37','3.5L','+9.8%','12.1L'],
 ['21.2L','+12.1%','5.8L','0.56','24,600','−0.42','6.4L','+15.7%','18.9L'],
 ['28.6L','+26.8%','8.9L','0.51','24,700','−0.48','11.6L','+31.2%','25.4L'],
 ['24.9L','+9.3%','6.6L','0.45','24,800','−0.54','7.1L','−8.4%','19.3L'],
 ['16.4L','−7.2%','3.1L','0.39','24,900','−0.60','3.8L','−12.7%','14.5L']
];
function renderChain(){document.querySelector('#chain-body').innerHTML=chain.map((r,i)=>`<tr class="${i===2?'atm-row':''}"><td>${r[0]}</td><td class="${r[1][0]==='+'?'oi-up':'oi-down'} ${i===2?'rapid':''}">${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="strike">${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td><td class="${r[7][0]==='+'?'oi-up':'oi-down'} ${i===2?'rapid':''}">${r[7]}</td><td>${r[8]}</td></tr>`).join('')}
function renderSpotlight(){const items=[['24,700 PE','Fresh put writing','₹142.85 Cr','bull'],['24,800 CE','Call unwinding','₹96.40 Cr','bull'],['24,500 PE','Long build-up','₹81.20 Cr','bull']];document.querySelector('#spotlight-items').innerHTML=items.map(x=>`<div class="spot-item"><div><strong>${x[0]}</strong><small>${x[1]} · Premium turnover ${x[2]}</small></div><span class="flow-badge ${x[3]}">BULLISH</span></div>`).join('')}
renderStocks();renderChain();renderSpotlight();
document.querySelector('#refresh-stocks').addEventListener('click',()=>{ stocks.forEach(s=>{s[6]=Math.max(55,Math.min(99,s[6]+Math.floor(Math.random()*7)-3))});renderStocks(); document.querySelector('#updated-at').textContent='just now'; });
const modal=document.querySelector('#modal');document.querySelector('#connect-btn').onclick=()=>modal.classList.add('open');document.querySelector('#modal-close').onclick=()=>modal.classList.remove('open');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open')};
setInterval(()=>{document.querySelector('#updated-at').textContent='seconds ago'; const nifty=document.querySelector('#nifty'); let n=Number(nifty.textContent.replace(',',''))+(Math.random()-.43)*3;nifty.textContent=n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});},5000);
