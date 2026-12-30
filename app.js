'use strict';
/* ============================================================
   SEEF Tools — 123 free, private browser tools
   Every tool runs locally in the browser. No data is uploaded.
   ============================================================ */
const TOOLS = [];
const CATS = ['Text','Encode & Decode','Developer','Converters','Date & Time','Web & SEO','Color & CSS','Calculators','Finance','Health & Daily'];
const CAT_ICON = {'Text':'✍️','Encode & Decode':'🔐','Developer':'💻','Converters':'🔄','Date & Time':'⏰','Web & SEO':'🌐','Color & CSS':'🎨','Calculators':'🧮','Finance':'💰','Health & Daily':'🩺'};

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function num(v,d=0){const n=parseFloat(v);return isFinite(n)?n:d;}
function unitFmt(n){
  if(!isFinite(n))return '—'; if(n===0)return '0';
  const a=Math.abs(n); if(a>=1e12||a<1e-6)return n.toExponential(6);
  return Number(n.toFixed(6)).toString();
}
function fmt(n,d=2){
  if(!isFinite(n))return '—';
  const r=Number(n.toFixed(d));
  return r.toLocaleString('en-US',{maximumFractionDigits:d});
}
function raw(n,d=4){
  if(!isFinite(n))return '—';
  if(Math.abs(n)!==0 && (Math.abs(n)<1e-6||Math.abs(n)>=1e12)) return n.toExponential(4);
  return String(Number(n.toFixed(d)));
}
function copyText(text,btn){
  const done=()=>{const t=btn.textContent;btn.textContent='Copied ✓';setTimeout(()=>btn.textContent=t,1200);};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,()=>fallbackCopy(text,done));}
  else fallbackCopy(text,done);
}
function fallbackCopy(text,cb){
  const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
  try{document.execCommand('copy');cb();}catch(e){}
  document.body.removeChild(ta);
}

/* ---------- Tool registration helpers ---------- */
function addTool(t){TOOLS.push(t);return t;}

// Plain text transform: live output
function textTool(id,name,icon,cat,desc,fn,opts={}){
  return addTool({id,name,icon,cat,desc,kind:'transform',fn,inLabel:opts.inLabel||'Input',outLabel:opts.outLabel||'Output',placeholder:opts.placeholder||'Type or paste text here…'});
}

// Form-based tool: fields + synchronous compute(values) -> string
function formTool(id,name,icon,cat,desc,fields,compute,opts={}){
  return addTool({id,name,icon,cat,desc,kind:'form',fields,compute,opts});
}

// Unit converter using factor-to-base units
function unitTool(id,name,icon,cat,desc,units,defFrom,defTo){
  const labels=Object.keys(units);
  const fields=[
    {id:'val',label:'Value',type:'number',value:'1',step:'any'},
    {id:'from',label:'From',type:'select',options:labels,value:defFrom},
    {id:'to',label:'To',type:'select',options:labels,value:defTo}
  ];
  return formTool(id,name,icon,cat,desc,fields,v=>{
    const n=num(v.val,NaN); if(!isFinite(n)) return 'Enter a number.';
    const res=n*units[v.from]/units[v.to];
    return unitFmt(res)+' '+v.to;
  });
}

/* ============================================================
   TEXT TOOLS (26)
   ============================================================ */
function wordsOf(t){return t.split(/[^A-Za-z0-9\u00C0-\u024F]+/).filter(Boolean);}
textTool('uppercase','Uppercase Converter','🔠','Text','Convert any text to UPPERCASE letters instantly.',s=>s.toUpperCase());
textTool('lowercase','Lowercase Converter','🔡','Text','Convert any text to lowercase letters instantly.',s=>s.toLowerCase());
textTool('title-case','Title Case Converter','🔤','Text','Capitalize the first letter of every word.',s=>s.toLowerCase().replace(/(^|[\s\-_/(])([a-z])/g,(m,a,b)=>a+b.toUpperCase()));
textTool('sentence-case','Sentence Case Converter','📝','Text','Capitalize the first letter of each sentence.',s=>s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase()));
textTool('camel-case','camelCase Converter','🐪','Text','Convert text to camelCase variable style.',s=>{const w=wordsOf(s);return w.map((x,i)=>i?x[0].toUpperCase()+x.slice(1).toLowerCase():x.toLowerCase()).join('');});
textTool('pascal-case','PascalCase Converter','🏛️','Text','Convert text to PascalCase (class style).',s=>wordsOf(s).map(x=>x[0].toUpperCase()+x.slice(1).toLowerCase()).join(''));
textTool('snake-case','snake_case Converter','🐍','Text','Convert text to snake_case.',s=>wordsOf(s).map(x=>x.toLowerCase()).join('_'));
textTool('kebab-case','kebab-case Converter','🍢','Text','Convert text to kebab-case (URL friendly).',s=>wordsOf(s).map(x=>x.toLowerCase()).join('-'));
textTool('reverse-text','Reverse Text','↩️','Text','Reverse the characters of any text.',s=>[...s].reverse().join(''));
textTool('word-count','Word Counter','🔢','Text','Count words, characters, sentences, paragraphs and reading time.',s=>{
  const words=s.trim()?s.trim().split(/\s+/).length:0;
  const chars=s.length; const noSpaces=s.replace(/\s/g,'').length;
  const sentences=s.trim()?s.replace(/([.!?]+\s*|$)/g,'|').split('|').filter(x=>x.trim()).length:0;
  const paragraphs=s.trim()?s.split(/\n\s*\n/).filter(x=>x.trim()).length:0;
  const lines=s? s.split(/\r?\n/).length:0;
  const read=Math.max(1,Math.ceil(words/200));
  return `Words: ${words}\nCharacters: ${chars}\nCharacters (no spaces): ${noSpaces}\nSentences: ${sentences}\nParagraphs: ${paragraphs}\nLines: ${lines}\nReading time: ~${words?read:0} min\nSpeaking time: ~${words?Math.ceil(words/130):0} min`;
});
textTool('char-count','Character Counter','🔤','Text','Detailed character breakdown including bytes and digits.',s=>{
  const bytes=new TextEncoder().encode(s).length;
  const letters=(s.match(/[A-Za-z]/g)||[]).length;
  const digits=(s.match(/[0-9]/g)||[]).length;
  const spaces=(s.match(/\s/g)||[]).length;
  return `Total characters: ${s.length}\nCharacters (no spaces): ${s.length-spaces}\nLetters: ${letters}\nDigits: ${digits}\nSpaces: ${spaces}\nUTF-8 bytes: ${bytes}\nLines: ${s?s.split(/\r?\n/).length:0}`;
});
textTool('sort-lines','Sort Lines Alphabetically','📋','Text','Sort lines A → Z (case-insensitive).',s=>s.split(/\r?\n/).sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'})).join('\n'));
textTool('remove-duplicates','Remove Duplicate Lines','🧹','Text','Remove repeated lines, keeping the first occurrence.',s=>[...new Set(s.split(/\r?\n/))].join('\n'));
textTool('remove-empty-lines','Remove Empty Lines','⬜','Text','Delete blank lines from text.',s=>s.split(/\r?\n/).filter(l=>l.trim()!=='').join('\n'));
textTool('trim-lines','Trim Line Spaces','✂️','Text','Remove leading and trailing spaces from every line.',s=>s.split(/\r?\n/).map(l=>l.trim()).join('\n'));
textTool('number-lines','Number Lines','1️⃣','Text','Add line numbers to each line.',s=>s.split(/\r?\n/).map((l,i)=>`${i+1}. ${l}`).join('\n'));
formTool('find-replace','Find & Replace','🔁','Text','Replace every occurrence of a word or phrase (plain text).',[
  {id:'text',label:'Text',type:'textarea',full:true,placeholder:'Paste text here…'},
  {id:'find',label:'Find',type:'text',placeholder:'old text'},
  {id:'replace',label:'Replace with',type:'text',placeholder:'new text'}
],v=>v.text.split(v.find||'___never___').join(v.replace||''));
textTool('remove-line-breaks','Remove Line Breaks','➡️','Text','Turn multi-line text into a single spaced paragraph.',s=>s.replace(/\s*\r?\n+\s*/g,' ').trim());
formTool('text-repeat','Text Repeater','🔁','Text','Repeat any text a chosen number of times.',[
  {id:'text',label:'Text',type:'textarea',full:true,placeholder:'Text to repeat…'},
  {id:'count',label:'Times',type:'number',value:'5',min:1,max:1000}
],v=>{const c=Math.min(1000,Math.max(1,Math.floor(num(v.count,1))));return (v.text+'\n').repeat(c).trimEnd();});
formTool('word-frequency','Word Frequency Counter','📊','Text','Find the most frequent words and their share of the text.',[
  {id:'text',label:'Text',type:'textarea',full:true,placeholder:'Paste text here…'}
],v=>{
  const w=wordsOf(v.text.toLowerCase()); if(!w.length) return 'Type some text to analyse.';
  const stop=new Set(['the','a','an','and','or','but','if','then','of','to','in','on','at','for','with','is','are','was','were','be','been','by','from','as','it','its','this','that','these','those','i','you','he','she','we','they','not','no','so','do','does','did','has','have','had','will','can','would','could','should','my','your','our','their','me','him','her','them','us','what','which','who','when','where','how','all','any','more','most','other','some','such','only','own','same','than','too','very']);
  const filtered=w.filter(x=>!stop.has(x)&&x.length>1); const list=filtered.length?filtered:w;
  const map={}; list.forEach(x=>map[x]=(map[x]||0)+1);
  const total=list.length;
  const sorted=Object.entries(map).sort((a,b)=>b[1]-a[1]).slice(0,25);
  return 'Word'.padEnd(18)+'Count   Density\n'+sorted.map(([k,c])=>k.padEnd(18)+String(c).padEnd(8)+(c/total*100).toFixed(2)+'%').join('\n');
});
textTool('slugify','URL Slug Generator','🔗','Text','Turn a title into a clean, URL-safe slug.',s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''));
textTool('remove-accents','Remove Accents & Diacritics','🪶','Text','Convert café → cafe, naïve → naive and similar accented letters.',s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,''));
formTool('text-diff','Text Diff Checker','🆚','Text','Compare two texts line by line and see additions and deletions.',[
  {id:'a',label:'Original text',type:'textarea',full:true,placeholder:'Original…'},
  {id:'b',label:'Changed text',type:'textarea',full:true,placeholder:'Changed…'}
],v=>{
  const a=v.a.split(/\r?\n/), b=v.b.split(/\r?\n/); const n=a.length,m=b.length;
  if(n*m>1500000) return 'Texts are too large for line diff. Compare smaller sections.';
  const dp=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  let i=0,j=0,out=[],add=0,del=0;
  while(i<n&&j<m){ if(a[i]===b[j]){out.push('  '+a[i]);i++;j++;} else if(dp[i+1][j]>=dp[i][j+1]){out.push('- '+a[i]);i++;del++;} else {out.push('+ '+b[j]);j++;add++;} }
  while(i<n){out.push('- '+a[i++]);del++;} while(j<m){out.push('+ '+b[j++]);add++;}
  return `Summary: +${add} added, -${del} removed\n\n`+out.join('\n');
});
formTool('lorem-ipsum','Lorem Ipsum Generator','📄','Text','Generate classic placeholder paragraphs for design mockups.',[
  {id:'count',label:'Paragraphs',type:'number',value:'2',min:1,max:20},
  {id:'start',label:'Start with',type:'select',options:['"Lorem ipsum dolor sit amet…"','Random sentence'],value:'"Lorem ipsum dolor sit amet…"'}
],v=>{
  const base='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');
  const c=Math.min(20,Math.max(1,Math.floor(num(v.count,2)))); const paras=[];
  let rnd=12345; const rand=()=>{rnd=(rnd*16807)%2147483647;return rnd/2147483647;};
  for(let p=0;p<c;p++){
    let s=[]; const len=45+Math.floor(rand()*35);
    for(let k=0;k<len;k++) s.push(base[Math.floor(rand()*base.length)]);
    if(p===0&&v.start.startsWith('"Lorem')) s=['lorem','ipsum','dolor','sit','amet',...s.slice(5)];
    let t=s.join(' ').replace(/\b\w/g,ch=>ch.toUpperCase()).replace(/\bi\b/g,'I');
    paras.push(t+'.');
  }
  return paras.join('\n\n');
});
textTool('text-to-binary','Text to Binary','0️⃣','Text','Convert text into its UTF-8 binary representation.',s=>[...new TextEncoder().encode(s)].map(b=>b.toString(2).padStart(8,'0')).join(' '));
textTool('binary-to-text','Binary to Text','💬','Text','Decode space-separated 8-bit binary back into text.',s=>{
  const parts=s.trim().split(/\s+/).filter(Boolean); if(!parts.length) return '';
  if(parts.some(x=>!/^[01]{1,8}$/.test(x))) return 'Invalid binary — use groups of 1–8 bits separated by spaces.';
  return new TextDecoder().decode(new Uint8Array(parts.map(x=>parseInt(x,2))));
});

/* ============================================================
   ENCODE & DECODE (15)
   ============================================================ */
function toB64(str){const bytes=new TextEncoder().encode(str);let bin='';for(const b of bytes)bin+=String.fromCharCode(b);return btoa(bin);}
function fromB64(str){const bin=atob(str.replace(/\s/g,''));const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));return new TextDecoder().decode(bytes);}
textTool('base64-encode','Base64 Encode','🔒','Encode & Decode','Encode text to Base64 (Unicode-safe UTF-8).',s=>toB64(s));
textTool('base64-decode','Base64 Decode','🔓','Encode & Decode','Decode Base64 back to readable text.',s=>{try{return fromB64(s);}catch(e){return 'Invalid Base64 input.';}});
textTool('url-encode','URL Encode','🔗','Encode & Decode','Percent-encode text for safe use in URLs.',s=>encodeURIComponent(s));
textTool('url-decode','URL Decode','🧷','Encode & Decode','Decode percent-encoded URL text.',s=>{try{return decodeURIComponent(s.replace(/\+/g,' '));}catch(e){return 'Invalid percent-encoded input.';}});
textTool('html-encode','HTML Encode','🏷️','Encode & Decode','Escape &, <, >, quotes into HTML entities.',s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'));
textTool('html-decode','HTML Decode','🏷️','Encode & Decode','Turn HTML entities back into normal characters.',s=>{const ta=document.createElement('textarea');ta.innerHTML=s;return ta.value;});
textTool('hex-encode','Hex Encode','⬡','Encode & Decode','Convert text to hexadecimal byte values.',s=>[...new TextEncoder().encode(s)].map(b=>b.toString(16).padStart(2,'0')).join(' '));
textTool('hex-decode','Hex Decode','⬢','Encode & Decode','Decode hexadecimal byte values back into text.',s=>{
  const clean=s.replace(/0x/gi,'').replace(/[^0-9a-fA-F]/g,''); if(!clean) return '';
  if(clean.length%2) return 'Invalid hex — an even number of hex digits is required.';
  const bytes=new Uint8Array(clean.length/2); for(let i=0;i<bytes.length;i++)bytes[i]=parseInt(clean.substr(i*2,2),16);
  return new TextDecoder().decode(bytes);
});
textTool('rot13','ROT13 Cipher','🔁','Encode & Decode','Simple letter rotation cipher — encode and decode with the same step.',s=>s.replace(/[a-zA-Z]/g,c=>{const base=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-base+13)%26+base);}));
textTool('unicode-escape','Unicode Escape','🈚','Encode & Decode','Escape non-ASCII characters as \\uXXXX codes.',s=>s.replace(/[^\x00-\x7F]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')));
textTool('unicode-unescape','Unicode Unescape','🈶','Encode & Decode','Convert \\uXXXX escape sequences back into characters.',s=>s.replace(/\\u\{?([0-9a-fA-F]{4,6})\}?/g,(m,h)=>String.fromCodePoint(parseInt(h,16))));
textTool('leetspeak','Leetspeak Converter','😎','Encode & Decode','Turn text into 1337 speak (a→4, e→3, i→1, o→0…).',s=>s.replace(/[aeiostgl]/gi,c=>{const m={a:'4',e:'3',i:'1',o:'0',s:'5',t:'7',g:'9',l:'1'};return m[c.toLowerCase()]||c;}));
const MORSE={'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.'};
const MORSE_REV=Object.fromEntries(Object.entries(MORSE).map(([k,v])=>[v,k]));
textTool('morse-encode','Morse Code Encoder','📡','Encode & Decode','Convert letters and numbers into Morse code.',s=>s.toUpperCase().split(/\s+/).map(w=>[...w].map(c=>MORSE[c]||'').filter(Boolean).join(' ')).filter(Boolean).join(' / '));
textTool('morse-decode','Morse Code Decoder','📻','Encode & Decode','Decode Morse code (letters separated by spaces, words by /).',s=>s.trim().split(/\s*\/\s*/).map(w=>w.split(/\s+/).map(c=>MORSE_REV[c]||'?').join('')).join(' '));
formTool('jwt-decoder','JWT Decoder','🪪','Encode & Decode','Inspect a JSON Web Token header and payload (no signature verification).',[
  {id:'token',label:'JWT token',type:'textarea',full:true,placeholder:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.…'}
],v=>{
  const parts=v.token.trim().split('.'); if(parts.length<2) return 'Paste a valid JWT (three dot-separated parts).';
  const dec=p=>{try{let s=p.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.stringify(JSON.parse(decodeURIComponent(escape(atob(s)))),null,2);}catch(e){return 'Could not decode part: '+e.message;}};
  let out='HEADER\n'+dec(parts[0])+'\n\nPAYLOAD\n'+dec(parts[1]);
  try{const pl=JSON.parse(decodeURIComponent(escape(atob(parts[1].replace(/-/g,'+').replace(/_/g,'/')))));if(pl.exp){const d=new Date(pl.exp*1000);out+='\n\nExpires: '+d.toISOString()+(d.getTime()<Date.now()?' (EXPIRED)':' (valid)');}}catch(e){}
  return out;
});

/* ============================================================
   DEVELOPER (15)
   ============================================================ */
formTool('json-format','JSON Formatter','🧱','Developer','Pretty-print JSON with 2-space indentation and validation.',[
  {id:'json',label:'JSON',type:'textarea',full:true,placeholder:'{"name":"Sarfaraz","tools":123}'}
],v=>{try{return JSON.stringify(JSON.parse(v.json),null,2);}catch(e){return 'Invalid JSON: '+e.message;}});
formTool('json-minify','JSON Minifier','🗜️','Developer','Remove all whitespace from JSON to shrink the payload.',[
  {id:'json',label:'JSON',type:'textarea',full:true,placeholder:'{ "a": 1, "b": [1, 2, 3] }'}
],v=>{try{return JSON.stringify(JSON.parse(v.json));}catch(e){return 'Invalid JSON: '+e.message;}});
formTool('json-validate','JSON Validator','✅','Developer','Check whether JSON is valid and summarise its structure.',[
  {id:'json',label:'JSON',type:'textarea',full:true,placeholder:'{"ok":true}'}
],v=>{
  try{const o=JSON.parse(v.json);const t=Array.isArray(o)?'array':o===null?'null':typeof o;
    let extra='';if(t==='object')extra=' · '+Object.keys(o).length+' top-level key(s)';if(t==='array')extra=' · '+o.length+' item(s)';
    return 'Valid JSON ✓\nRoot type: '+t+extra+'\nSize: '+new Blob([v.json]).size+' bytes';}
  catch(e){return 'Invalid JSON ✗\n'+e.message;}
});
function parseCSV(text){
  const rows=[];let row=[],cur='',q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
    else if(c==='"'){q=true;}
    else if(c===','){row.push(cur);cur='';}
    else if(c==='\n'){row.push(cur);rows.push(row);row=[];cur='';}
    else if(c!=='\r')cur+=c;
  }
  if(cur!==''||row.length){row.push(cur);rows.push(row);}
  return rows.filter(r=>r.length>1||r[0]!=='');
}
formTool('csv-to-json','CSV to JSON','📊','Developer','Convert CSV data (with a header row) into a JSON array.',[
  {id:'csv',label:'CSV',type:'textarea',full:true,placeholder:'name,role\nSarfaraz,Team Lead\nAli,Developer'}
],v=>{
  const rows=parseCSV(v.csv.trim()); if(rows.length<2) return 'Provide a header row and at least one data row.';
  const head=rows[0].map(h=>h.trim()); const out=rows.slice(1).map(r=>{const o={};head.forEach((h,i)=>o[h]=r[i]!==undefined?r[i]:'');return o;});
  return JSON.stringify(out,null,2);
});
formTool('json-to-csv','JSON to CSV','📈','Developer','Convert an array of JSON objects into CSV text.',[
  {id:'json',label:'JSON array',type:'textarea',full:true,placeholder:'[{"name":"Sarfaraz","role":"Team Lead"},{"name":"Ali","role":"Developer"}]'}
],v=>{
  try{const d=JSON.parse(v.json);if(!Array.isArray(d))return 'JSON must be an array of objects.';
    const keys=[...new Set(d.flatMap(o=>o&&typeof o==='object'?Object.keys(o):[]))];
    const q=x=>{const s=x===null||x===undefined?'':typeof x==='object'?JSON.stringify(x):String(x);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
    return [keys.map(q).join(','),...d.map(o=>keys.map(k=>q(o?o[k]:'')).join(','))].join('\n');}
  catch(e){return 'Invalid JSON: '+e.message;}
});
formTool('regex-tester','Regex Tester','🔎','Developer','Test a regular expression against sample text and list matches.',[
  {id:'pattern',label:'Pattern (without slashes)',type:'text',placeholder:'\\b\\w+@\\w+\\.\\w+'},
  {id:'flags',label:'Flags',type:'select',options:['g','gi','gm','gim','i','m','s'],value:'g'},
  {id:'text',label:'Test text',type:'textarea',full:true,placeholder:'Email us at hello@example.com or sales@site.org'}
],v=>{
  try{const re=new RegExp(v.pattern,v.flags.includes('g')?v.flags:v.flags+'g');let m,out=[],n=0;
    while((m=re.exec(v.text))!==null){out.push(`${++n}. "${m[0]}" at index ${m.index}`+(m.length>1?'  groups: '+m.slice(1).map((g,i)=>`$${i+1}=${g===undefined?'—':g}`).join(', '):''));if(m[0]==='')re.lastIndex++;if(n>=200)break;}
    return out.length?out.length+' match(es):\n'+out.join('\n'):'No matches found.';}
  catch(e){return 'Invalid regex: '+e.message;}
});
formTool('unix-to-date','Unix Timestamp to Date','⏱️','Developer','Convert a Unix timestamp (seconds or ms) to readable dates.',[
  {id:'ts',label:'Timestamp',type:'number',value:String(Math.floor(Date.now()/1000))},
  {id:'unit',label:'Unit',type:'select',options:['Seconds','Milliseconds'],value:'Seconds'}
],v=>{const n=num(v.ts,NaN);if(!isFinite(n))return 'Enter a numeric timestamp.';const ms=v.unit==='Milliseconds'?n:n*1000;const d=new Date(ms);if(isNaN(d.getTime()))return 'Out of range.';return `UTC:        ${d.toISOString()}\nLocal:      ${d.toString()}\nDate:       ${d.toLocaleDateString()}\nTime:       ${d.toLocaleTimeString()}\nDay:        ${d.toLocaleDateString(undefined,{weekday:'long'})}`;});
formTool('date-to-unix','Date to Unix Timestamp','📅','Developer','Convert a local date & time to Unix timestamps.',[
  {id:'dt',label:'Date & time (local)',type:'datetime-local'}
],v=>{const d=new Date(v.dt);if(isNaN(d.getTime()))return 'Pick a valid date and time.';return `Unix seconds:      ${Math.floor(d.getTime()/1000)}\nUnix milliseconds: ${d.getTime()}\nISO 8601:          ${d.toISOString()}`;});
addTool({id:'uuid-generator',name:'UUID v4 Generator',icon:'🆔',cat:'Developer',desc:'Generate cryptographically random UUID v4 identifiers.',kind:'custom',render(root){
  root.innerHTML='<div class="field"><label>How many UUIDs?</label><select id="u-count"><option>1</option><option selected>5</option><option>10</option><option>25</option></select></div><button class="btn" id="u-go">Generate UUIDs</button><div class="result" style="margin-top:14px"><div class="result-head"><span>Result</span><span class="actions"><button id="u-copy">Copy</button></span></div><pre class="out" id="u-out"></pre></div>';
  const gen=()=>crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=crypto.getRandomValues(new Uint8Array(1))[0]%16;return (c==='x'?r:(r&3|8)).toString(16);});
  const run=()=>{const n=parseInt(root.querySelector('#u-count').value,10);root.querySelector('#u-out').textContent=Array.from({length:n},gen).join('\n');};
  root.querySelector('#u-go').onclick=run; root.querySelector('#u-copy').onclick=e=>copyText(root.querySelector('#u-out').textContent,e.target); run();
}});
formTool('password-generator','Strong Password Generator','🔑','Developer','Generate strong random passwords — generated locally, never sent anywhere.',[
  {id:'len',label:'Length',type:'number',value:'20',min:6,max:128},
  {id:'upper',label:'Uppercase (A–Z)',type:'select',options:['Yes','No'],value:'Yes'},
  {id:'digits',label:'Numbers (0–9)',type:'select',options:['Yes','No'],value:'Yes'},
  {id:'symbols',label:'Symbols (!@#$…)',type:'select',options:['Yes','No'],value:'Yes'}
],v=>{
  let set='abcdefghijkmnopqrstuvwxyz'; if(v.upper==='Yes')set+='ABCDEFGHJKLMNPQRSTUVWXYZ'; if(v.digits==='Yes')set+='23456789'; if(v.symbols==='Yes')set+='!@#$%^&*()-_=+[]{};:,.?';
  const len=Math.min(128,Math.max(6,Math.floor(num(v.len,20)))); const rnd=crypto.getRandomValues(new Uint32Array(len));
  let p=''; for(let i=0;i<len;i++)p+=set[rnd[i]%set.length];
  const strength=len>=16&&v.upper==='Yes'&&v.digits==='Yes'&&v.symbols==='Yes'?'Strong 💪':len>=12?'Good 👍':'Weak ⚠️';
  return p+'\n\nLength: '+len+' · Strength: '+strength;
},{button:'Generate new password'});
addTool({id:'hash-generator',name:'Hash Generator (SHA)',icon:'#️⃣',cat:'Developer',desc:'Generate SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text.',kind:'custom',render(root){
  root.innerHTML='<div class="field"><label>Text to hash</label><textarea id="h-in" placeholder="Type text to hash…"></textarea></div><div class="field"><label>Algorithm</label><select id="h-alg"><option>SHA-256</option><option>SHA-1</option><option>SHA-384</option><option>SHA-512</option></select></div><button class="btn" id="h-go">Generate hash</button><div class="result" style="margin-top:14px"><div class="result-head"><span>Result</span><span class="actions"><button id="h-copy">Copy</button></span></div><pre class="out" id="h-out">Enter text and press Generate hash.</pre></div>';
  const hex=buf=>[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  const run=async()=>{const out=root.querySelector('#h-out');try{const data=new TextEncoder().encode(root.querySelector('#h-in').value);const algo=root.querySelector('#h-alg').value;const buf=await crypto.subtle.digest(algo,data);out.textContent=algo+': '+hex(buf);}catch(e){out.textContent='Hashing is unavailable in this context (needs HTTPS).';}};
  root.querySelector('#h-go').onclick=run;root.querySelector('#h-copy').onclick=e=>copyText(root.querySelector('#h-out').textContent,e.target);
}});
textTool('css-minify','CSS Minifier','🎨','Developer','Remove comments and extra whitespace from CSS.',s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/\s*([{}:;,>])\s*/g,'$1').replace(/;}/g,'}').trim());
textTool('html-minify','HTML Minifier','📦','Developer','Strip HTML comments and collapse whitespace between tags.',s=>s.replace(/<!--[\s\S]*?-->/g,'').replace(/>\s+</g,'><').replace(/\s{2,}/g,' ').trim());
formTool('random-string','Random String Generator','🎲','Developer','Generate random strings for tokens, keys or test data.',[
  {id:'len',label:'Length',type:'number',value:'16',min:1,max:256},
  {id:'charset',label:'Character set',type:'select',options:['Alphanumeric (a–z A–Z 0–9)','Lowercase letters','Uppercase letters','Numbers only','Hex (0–9 a–f)','Readable (no 0/O/1/l/I)'],value:'Alphanumeric (a–z A–Z 0–9)'},
  {id:'count',label:'How many',type:'number',value:'1',min:1,max:50}
],v=>{
  const map={'Alphanumeric (a–z A–Z 0–9)':'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789','Lowercase letters':'abcdefghijklmnopqrstuvwxyz','Uppercase letters':'ABCDEFGHIJKLMNOPQRSTUVWXYZ','Numbers only':'0123456789','Hex (0–9 a–f)':'0123456789abcdef','Readable (no 0/O/1/l/I)':'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'};
  const set=map[v.charset]||map['Alphanumeric (a–z A–Z 0–9)'];const len=Math.min(256,Math.max(1,Math.floor(num(v.len,16))));const c=Math.min(50,Math.max(1,Math.floor(num(v.count,1))));
  const out=[];for(let k=0;k<c;k++){const r=crypto.getRandomValues(new Uint32Array(len));let s='';for(let i=0;i<len;i++)s+=set[r[i]%set.length];out.push(s);}return out.join('\n');
},{button:'Generate new'});
formTool('markdown-to-html','Markdown to HTML','📝','Developer','Convert basic Markdown (headings, bold, italic, code, lists, links) to HTML.',[
  {id:'md',label:'Markdown',type:'textarea',full:true,placeholder:'# Hello\n\nThis is **bold** and *italic*.\n\n- One\n- Two'}
],v=>{
  const lines=v.md.split(/\r?\n/);let html='',inList=false;
  const inline=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  for(const line of lines){
    if(/^\s*[-*]\s+/.test(line)){if(!inList){html+='<ul>\n';inList=true;}html+='  <li>'+inline(line.replace(/^\s*[-*]\s+/,''))+'</li>\n';continue;}
    if(inList){html+='</ul>\n';inList=false;}
    if(/^###\s+/.test(line))html+='<h3>'+inline(line.replace(/^###\s+/,''))+'</h3>\n';
    else if(/^##\s+/.test(line))html+='<h2>'+inline(line.replace(/^##\s+/,''))+'</h2>\n';
    else if(/^#\s+/.test(line))html+='<h1>'+inline(line.replace(/^#\s+/,''))+'</h1>\n';
    else if(line.trim()==='')html+='\n';
    else html+='<p>'+inline(line)+'</p>\n';
  }
  if(inList)html+='</ul>\n';
  return html.trim();
});

/* ============================================================
   CONVERTERS (13)
   ============================================================ */
formTool('temperature','Temperature Converter','🌡️','Converters','Convert Celsius, Fahrenheit and Kelvin.',[
  {id:'val',label:'Value',type:'number',value:'37',step:'any'},
  {id:'from',label:'From',type:'select',options:['Celsius (°C)','Fahrenheit (°F)','Kelvin (K)'],value:'Celsius (°C)'},
  {id:'to',label:'To',type:'select',options:['Celsius (°C)','Fahrenheit (°F)','Kelvin (K)'],value:'Fahrenheit (°F)'}
],v=>{
  const n=num(v.val,NaN); if(!isFinite(n))return 'Enter a number.';
  let c=n; if(v.from.startsWith('Fahrenheit'))c=(n-32)*5/9; else if(v.from.startsWith('Kelvin'))c=n-273.15;
  let out; if(v.to.startsWith('Celsius'))out=c; else if(v.to.startsWith('Fahrenheit'))out=c*9/5+32; else out=c+273.15;
  return unitFmt(out)+' '+v.to;
});
unitTool('length','Length Converter','📏','Converters','Convert kilometers, meters, miles, feet, inches and more.',{ 'Kilometer (km)':1000,'Meter (m)':1,'Centimeter (cm)':0.01,'Millimeter (mm)':0.001,'Micrometer (µm)':1e-6,'Nanometer (nm)':1e-9,'Mile (mi)':1609.344,'Yard (yd)':0.9144,'Foot (ft)':0.3048,'Inch (in)':0.0254,'Nautical mile (nmi)':1852 },'Kilometer (km)','Mile (mi)');
unitTool('weight','Weight Converter','⚖️','Converters','Convert tonnes, kilograms, pounds, ounces and carats.',{ 'Tonne (t)':1000,'Kilogram (kg)':1,'Gram (g)':0.001,'Milligram (mg)':1e-6,'Microgram (µg)':1e-9,'Pound (lb)':0.45359237,'Ounce (oz)':0.028349523125,'Stone (st)':6.35029318,'Carat (ct)':0.0002 },'Kilogram (kg)','Pound (lb)');
unitTool('area','Area Converter','🗺️','Converters','Convert hectares, acres, square meters, square feet and more.',{ 'Square kilometer (km²)':1e6,'Square meter (m²)':1,'Square centimeter (cm²)':1e-4,'Square millimeter (mm²)':1e-6,'Hectare (ha)':10000,'Acre (ac)':4046.8564224,'Square mile (mi²)':2589988.110336,'Square yard (yd²)':0.83612736,'Square foot (ft²)':0.09290304,'Square inch (in²)':0.00064516 },'Square meter (m²)','Square foot (ft²)');
unitTool('volume','Volume Converter','🧪','Converters','Convert liters, milliliters, gallons, cups and more.',{ 'Cubic meter (m³)':1000,'Liter (L)':1,'Milliliter (mL)':0.001,'Cubic centimeter (cm³)':0.001,'Gallon US (gal)':3.785411784,'Gallon UK (gal)':4.54609,'Quart US (qt)':0.946352946,'Pint US (pt)':0.473176473,'Cup US':0.2365882365,'Fluid ounce US (fl oz)':0.0295735295625,'Tablespoon US (tbsp)':0.01478676478125,'Teaspoon US (tsp)':0.00492892159375 },'Liter (L)','Gallon US (gal)');
unitTool('speed','Speed Converter','🏎️','Converters','Convert km/h, mph, m/s, knots and feet per second.',{ 'Meter/second (m/s)':1,'Kilometer/hour (km/h)':0.2777777777777778,'Mile/hour (mph)':0.44704,'Knot (kn)':0.5144444444444445,'Foot/second (ft/s)':0.3048 },'Kilometer/hour (km/h)','Mile/hour (mph)');
unitTool('time-convert','Time Converter','⏳','Converters','Convert nanoseconds to years — seconds, minutes, hours, days, weeks and more.',{ 'Nanosecond (ns)':1e-9,'Microsecond (µs)':1e-6,'Millisecond (ms)':0.001,'Second (s)':1,'Minute (min)':60,'Hour (h)':3600,'Day (d)':86400,'Week (wk)':604800,'Month (30 days)':2592000,'Year (365 days)':31536000 },'Hour (h)','Minute (min)');
unitTool('data-size','Data Storage Converter','💾','Converters','Convert bits, bytes, KB, MB, GB, TB and binary KiB/MiB/GiB.',{ 'Bit (b)':0.125,'Byte (B)':1,'Kilobyte (KB = 1000 B)':1000,'Kibibyte (KiB = 1024 B)':1024,'Megabyte (MB)':1e6,'Mebibyte (MiB)':1048576,'Gigabyte (GB)':1e9,'Gibibyte (GiB)':1073741824,'Terabyte (TB)':1e12,'Tebibyte (TiB)':1099511627776 },'Megabyte (MB)','Gigabyte (GB)');
unitTool('pressure','Pressure Converter','🧯','Converters','Convert pascal, bar, PSI, atmosphere and torr.',{ 'Pascal (Pa)':1,'Kilopascal (kPa)':1000,'Megapascal (MPa)':1e6,'Bar':100000,'PSI':6894.757293168,'Atmosphere (atm)':101325,'Torr':133.32236842105263,'mmHg':133.322387415 },'PSI','Bar');
unitTool('energy','Energy Converter','⚡','Converters','Convert joules, calories, kWh, BTU and electronvolts.',{ 'Joule (J)':1,'Kilojoule (kJ)':1000,'Calorie (cal)':4.184,'Kilocalorie (kcal)':4184,'Watt-hour (Wh)':3600,'Kilowatt-hour (kWh)':3600000,'BTU':1055.05585262,'Electronvolt (eV)':1.602176634e-19 },'Kilocalorie (kcal)','Kilojoule (kJ)');
unitTool('power','Power Converter','🔌','Converters','Convert watts, kilowatts, megawatts and horsepower.',{ 'Watt (W)':1,'Kilowatt (kW)':1000,'Megawatt (MW)':1e6,'Horsepower (hp)':745.6998715822702,'BTU/hour':0.2930710701722222 },'Kilowatt (kW)','Horsepower (hp)');
unitTool('angle','Angle Converter','📐','Converters','Convert degrees, radians, gradians, turns, arcminutes and arcseconds.',{ 'Degree (°)':1,'Radian (rad)':57.29577951308232,'Gradian (grad)':0.9,'Turn':360,'Arcminute (′)':1/60,'Arcsecond (″)':1/3600 },'Degree (°)','Radian (rad)');
formTool('number-base','Number Base Converter','🔢','Converters','Convert numbers between binary, octal, decimal and hexadecimal.',[
  {id:'value',label:'Number',type:'text',value:'255',placeholder:'1010 or FF or 255'},
  {id:'from',label:'From base',type:'select',options:['Binary (2)','Octal (8)','Decimal (10)','Hexadecimal (16)'],value:'Decimal (10)'}
],v=>{
  const baseMap={'Binary (2)':2,'Octal (8)':8,'Decimal (10)':10,'Hexadecimal (16)':16}; const b=baseMap[v.from];
  const s=(v.value||'').trim().replace(/^0x/i,''); if(!s)return 'Enter a number.';
  const valid={2:/^[01]+$/,8:/^[0-7]+$/,10:/^\d+$/,16:/^[0-9a-fA-F]+$/}[b];
  if(!valid.test(s))return 'Invalid digit for base '+b+'.';
  const n=parseInt(s,b);
  return `Binary (2):       ${n.toString(2)}\nOctal (8):        ${n.toString(8)}\nDecimal (10):     ${n.toString(10)}\nHexadecimal (16): ${n.toString(16).toUpperCase()}`;
});

/* ============================================================
   DATE & TIME (8)
   ============================================================ */
function todayISO(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
formTool('age-calculator','Age Calculator','🎂','Date & Time','Calculate exact age in years, months, days, hours and minutes.',[
  {id:'dob',label:'Date of birth',type:'date',value:'2000-01-01'}
],v=>{
  const b=new Date(v.dob+'T00:00:00'); if(isNaN(b.getTime()))return 'Pick a valid date.'; const now=new Date(); if(b>now)return 'Date of birth is in the future.';
  let y=now.getFullYear()-b.getFullYear(), m=now.getMonth()-b.getMonth(), d=now.getDate()-b.getDate();
  if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();} if(m<0){y--;m+=12;}
  const ms=now-b; const days=Math.floor(ms/86400000);
  return `Age: ${y} years, ${m} months, ${d} days\nTotal months: ${y*12+m}\nTotal days: ${days.toLocaleString()}\nTotal hours: ${Math.floor(ms/3600000).toLocaleString()}\nTotal minutes: ${Math.floor(ms/60000).toLocaleString()}\nNext birthday in: ${(()=>{const nb=new Date(now.getFullYear(),b.getMonth(),b.getDate());if(nb<new Date(now.getFullYear(),now.getMonth(),now.getDate()))nb.setFullYear(now.getFullYear()+1);return Math.ceil((nb-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/86400000);})()} days`;
});
formTool('date-difference','Date Difference Calculator','📆','Date & Time','Find the number of days, weeks, months and years between two dates.',[
  {id:'start',label:'Start date',type:'date',value:todayISO()},
  {id:'end',label:'End date',type:'date',value:todayISO()}
],v=>{
  const a=new Date(v.start+'T00:00:00'), b=new Date(v.end+'T00:00:00'); if(isNaN(a.getTime())||isNaN(b.getTime()))return 'Pick two valid dates.';
  const ms=Math.abs(b-a); const days=Math.round(ms/86400000);
  return `Days: ${days.toLocaleString()}\nWeeks: ${(days/7).toFixed(2)}\nMonths (approx): ${(days/30.4375).toFixed(2)}\nYears (approx): ${(days/365.25).toFixed(2)}\nHours: ${(days*24).toLocaleString()}\nMinutes: ${(days*1440).toLocaleString()}`;
});
formTool('add-days','Add or Subtract Days from a Date','➕','Date & Time','Get the date N days before or after any date.',[
  {id:'date',label:'Start date',type:'date',value:todayISO()},
  {id:'days',label:'Days (use negative to subtract)',type:'number',value:'30'}
],v=>{
  const d=new Date(v.date+'T00:00:00'); if(isNaN(d.getTime()))return 'Pick a valid date.'; const n=Math.floor(num(v.days,0));
  d.setDate(d.getDate()+n);
  return `Result date: ${d.toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})}\nISO: ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
});
formTool('day-of-week','Day of Week Finder','📅','Date & Time','Find out which weekday any date falls on.',[
  {id:'date',label:'Date',type:'date',value:todayISO()}
],v=>{const d=new Date(v.date+'T00:00:00');if(isNaN(d.getTime()))return 'Pick a valid date.';return d.toLocaleDateString(undefined,{weekday:'long'})+'\n'+d.toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});});
addTool({id:'countdown',name:'Countdown to Date','icon':'⏳',cat:'Date & Time',desc:'Live countdown in days, hours, minutes and seconds to any date or event.',kind:'custom',render(root){
  root.innerHTML='<div class="field"><label>Target date & time</label><input type="datetime-local" id="cd-date"/></div><div class="timer-display" id="cd-out">—</div>';
  const inp=root.querySelector('#cd-date'); const d=new Date(Date.now()+7*86400000); inp.value=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  const tick=()=>{const t=new Date(inp.value).getTime(); if(!isFinite(t)){root.querySelector('#cd-out').textContent='Pick a date.';return;} let diff=t-Date.now(); const past=diff<0; diff=Math.abs(diff); const dd=Math.floor(diff/86400000),hh=Math.floor(diff/3600000)%24,mm=Math.floor(diff/60000)%60,ss=Math.floor(diff/1000)%60; root.querySelector('#cd-out').textContent=(past?'+':'')+`${dd}d ${String(hh).padStart(2,'0')}h ${String(mm).padStart(2,'0')}m ${String(ss).padStart(2,'0')}s`+(past?' ago':'');};
  inp.oninput=tick; tick(); const id=setInterval(tick,1000); return ()=>clearInterval(id);
}}).icon='⏳';
addTool({id:'pomodoro',name:'Pomodoro Timer',icon:'🍅',cat:'Date & Time',desc:'25-minute focus timer with a 5-minute break — start, pause and reset.',kind:'custom',render(root){
  root.innerHTML='<div class="timer-display" id="pm-out">25:00</div><div class="timer-btns"><button class="btn" id="pm-start">Start</button><button class="btn ghost" id="pm-reset">Reset</button><button class="btn ghost" id="pm-mode">Break 5:00</button></div><p style="text-align:center;color:var(--muted);font-size:13px;margin-top:14px">Work 25 minutes, then take a 5-minute break. Timer runs only while this page is open.</p>';
  let remain=25*60, running=false, mode='work', id=null;
  const out=root.querySelector('#pm-out');
  const show=()=>{out.textContent=String(Math.floor(remain/60)).padStart(2,'0')+':'+String(remain%60).padStart(2,'0');};
  const startBtn=root.querySelector('#pm-start');
  const tick=()=>{ if(remain>0){remain--;show();} else {running=false;clearInterval(id);startBtn.textContent=remain===0&&mode==='work'?'Work done ✓ Start break':'Start';} };
  startBtn.onclick=()=>{ if(running){running=false;clearInterval(id);startBtn.textContent='Resume';} else {running=true;startBtn.textContent='Pause';id=setInterval(tick,1000);} };
  root.querySelector('#pm-reset').onclick=()=>{clearInterval(id);running=false;remain=(mode==='work'?25:5)*60;show();startBtn.textContent='Start';};
  root.querySelector('#pm-mode').onclick=(e)=>{clearInterval(id);running=false;mode=mode==='work'?'break':'work';remain=(mode==='work'?25:5)*60;show();startBtn.textContent='Start';e.target.textContent=mode==='work'?'Break 5:00':'Work 25:00';};
  show(); return ()=>{clearInterval(id);};
}});
addTool({id:'stopwatch',name:'Stopwatch','icon':'⏱️',cat:'Date & Time',desc:'Precision stopwatch with start, pause, reset and lap recording.',kind:'custom',render(root){
  root.innerHTML='<div class="timer-display" id="sw-out">00:00.00</div><div class="timer-btns"><button class="btn" id="sw-start">Start</button><button class="btn ghost" id="sw-lap">Lap</button><button class="btn ghost" id="sw-reset">Reset</button></div><div class="result" style="margin-top:16px"><div class="result-head"><span>Laps</span></div><pre class="out" id="sw-laps">No laps yet.</pre></div>';
  let elapsed=0, last=0, running=false, id=null; const laps=[];
  const out=root.querySelector('#sw-out'), lapOut=root.querySelector('#sw-laps'), startBtn=root.querySelector('#sw-start');
  const show=()=>{const t=running?elapsed+(performance.now()-last):elapsed;const m=Math.floor(t/60000),s=Math.floor(t/1000)%60,cs=Math.floor(t/10)%100;out.textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+'.'+String(cs).padStart(2,'0');};
  const loop=()=>{show();id=requestAnimationFrame(loop);};
  startBtn.onclick=()=>{ if(running){elapsed+=performance.now()-last;running=false;cancelAnimationFrame(id);startBtn.textContent='Resume';} else {last=performance.now();running=true;startBtn.textContent='Pause';loop();} };
  root.querySelector('#sw-reset').onclick=()=>{running=false;cancelAnimationFrame(id);elapsed=0;laps.length=0;lapOut.textContent='No laps yet.';startBtn.textContent='Start';out.textContent='00:00.00';};
  root.querySelector('#sw-lap').onclick=()=>{ if(!running&&elapsed===0)return; const t=running?elapsed+(performance.now()-last):elapsed; const m=Math.floor(t/60000),s=Math.floor(t/1000)%60,cs=Math.floor(t/10)%100;laps.push(`Lap ${laps.length+1}: ${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`);lapOut.textContent=laps.join('\n'); };
  show(); return ()=>{cancelAnimationFrame(id);};
}});
formTool('week-number','Week Number Calculator','🗓️','Date & Time','Find the ISO week number and day of the year for any date.',[
  {id:'date',label:'Date',type:'date',value:todayISO()}
],v=>{
  const d=new Date(v.date+'T00:00:00'); if(isNaN(d.getTime()))return 'Pick a valid date.';
  const tmp=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())); const dayNum=tmp.getUTCDay()||7; tmp.setUTCDate(tmp.getUTCDate()+4-dayNum); const yearStart=new Date(Date.UTC(tmp.getUTCFullYear(),0,1)); const week=Math.ceil((((tmp-yearStart)/86400000)+1)/7);
  const start=new Date(d.getFullYear(),0,0); const doy=Math.floor((d-start)/86400000);
  return `ISO week number: ${week}\nISO week-year: ${tmp.getUTCFullYear()}\nDay of year: ${doy} of ${(new Date(d.getFullYear(),11,31).getDate()+new Date(d.getFullYear(),1,29).getDate()===60&&d.getFullYear()%4===0)?366:365}\nWeekday: ${d.toLocaleDateString(undefined,{weekday:'long'})}`;
});

/* ============================================================
   WEB & SEO (9)
   ============================================================ */
formTool('meta-tags','Meta Tag Generator','🏷️','Web & SEO','Generate SEO meta tags (title, description, keywords, author, robots).',[
  {id:'title',label:'Page title',type:'text',value:'My Website — Tagline',full:true},
  {id:'desc',label:'Meta description',type:'textarea',placeholder:'A short, compelling description (150–160 characters).',value:''},
  {id:'keywords',label:'Keywords (comma separated)',type:'text',placeholder:'laravel, php, sql server'},
  {id:'author',label:'Author',type:'text',value:'Sarfaraz Ahmad'},
  {id:'url',label:'Canonical URL',type:'text',placeholder:'https://example.com/'}
],v=>{
  const t=esc(v.title),d=esc(v.desc);let out=`<title>${t}</title>\n<meta name="description" content="${d}">\n<meta name="author" content="${esc(v.author)}">\n<meta name="robots" content="index, follow">`;
  if(v.keywords.trim())out+=`\n<meta name="keywords" content="${esc(v.keywords)}">`;
  if(v.url.trim())out+=`\n<link rel="canonical" href="${esc(v.url)}">`;
  return out;
});
formTool('open-graph','Open Graph Tag Generator','📣','Web & SEO','Generate Facebook/WhatsApp/Twitter link-preview meta tags.',[
  {id:'title',label:'og:title',type:'text',full:true,value:'My Website'},
  {id:'desc',label:'og:description',type:'textarea',full:true,placeholder:'Description shown when the link is shared.'},
  {id:'url',label:'Page URL',type:'text',placeholder:'https://example.com/page'},
  {id:'image',label:'Image URL (1200×630 recommended)',type:'text',placeholder:'https://example.com/og.png'},
  {id:'type',label:'Type',type:'select',options:['website','article','product','profile'],value:'website'},
  {id:'site',label:'Site name',type:'text',value:'My Website'}
],v=>`<meta property="og:type" content="${esc(v.type)}">\n<meta property="og:title" content="${esc(v.title)}">\n<meta property="og:description" content="${esc(v.desc)}">\n<meta property="og:url" content="${esc(v.url)}">\n<meta property="og:image" content="${esc(v.image)}">\n<meta property="og:site_name" content="${esc(v.site)}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${esc(v.title)}">\n<meta name="twitter:description" content="${esc(v.desc)}">\n<meta name="twitter:image" content="${esc(v.image)}">`);
formTool('robots-txt','Robots.txt Generator','🤖','Web & SEO','Create a robots.txt file to tell search engines what to crawl.',[
  {id:'mode',label:'Rule',type:'select',options:['Allow all','Disallow all','Disallow only listed paths'],value:'Allow all'},
  {id:'paths',label:'Disallow paths (one per line, used with 3rd option)',type:'textarea',full:true,placeholder:'/admin\n/private\n/cart'},
  {id:'sitemap',label:'Sitemap URL (optional)',type:'text',placeholder:'https://example.com/sitemap.xml',full:true}
],v=>{
  let out='User-agent: *\n';
  if(v.mode==='Allow all')out+='Allow: /\n';
  else if(v.mode==='Disallow all')out+='Disallow: /\n';
  else {const p=v.paths.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);out+=p.length?p.map(x=>'Disallow: '+(x.startsWith('/')?x:'/'+x)).join('\n')+'\n':'Disallow:\n';}
  if(v.sitemap.trim())out+='\nSitemap: '+v.sitemap.trim()+'\n';
  return out.trim();
});
formTool('sitemap-generator','XML Sitemap Generator','🗺️','Web & SEO','Turn a list of URLs into a valid sitemap.xml for search engines.',[
  {id:'urls',label:'URLs (one per line)',type:'textarea',full:true,value:'https://example.com/\nhttps://example.com/about\nhttps://example.com/contact'},
  {id:'freq',label:'Change frequency',type:'select',options:['weekly','daily','monthly','always','hourly','yearly','never'],value:'weekly'},
  {id:'prio',label:'Priority',type:'select',options:['0.8','1.0','0.5','0.3'],value:'0.8'}
],v=>{
  const urls=v.urls.split(/\r?\n/).map(x=>x.trim()).filter(Boolean); if(!urls.length)return 'Add at least one URL.';
  const today=new Date().toISOString().slice(0,10);
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>`  <url>\n    <loc>${esc(u)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${v.freq}</changefreq>\n    <priority>${v.prio}</priority>\n  </url>`).join('\n')+'\n</urlset>';
});
formTool('utm-builder','UTM Campaign Link Builder','📈','Web & SEO','Build trackable campaign URLs with UTM parameters for Google Analytics.',[
  {id:'url',label:'Destination URL',type:'text',full:true,placeholder:'https://example.com/landing'},
  {id:'source',label:'Campaign source (utm_source)',type:'text',placeholder:'facebook'},
  {id:'medium',label:'Campaign medium (utm_medium)',type:'text',placeholder:'cpc'},
  {id:'campaign',label:'Campaign name (utm_campaign)',type:'text',placeholder:'winter_sale'},
  {id:'term',label:'Campaign term (utm_term, optional)',type:'text'},
  {id:'content',label:'Campaign content (utm_content, optional)',type:'text'}
],v=>{
  if(!v.url.trim())return 'Enter a destination URL.'; let u; try{u=new URL(v.url.trim());}catch(e){return 'Enter a valid URL including https://';}
  [['utm_source',v.source],['utm_medium',v.medium],['utm_campaign',v.campaign],['utm_term',v.term],['utm_content',v.content]].forEach(([k,val])=>{if(val&&val.trim())u.searchParams.set(k,val.trim());});
  return u.toString();
});
formTool('url-parser','URL Parser','🧭','Web & SEO','Break a URL into protocol, host, path, query parameters and hash.',[
  {id:'url',label:'URL',type:'text',full:true,value:'https://example.com:443/products/list?page=2&sort=price#reviews'}
],v=>{
  try{const u=new URL(v.url.trim()); const params=[...u.searchParams]; return `Protocol: ${u.protocol}\nHostname: ${u.hostname}\nPort: ${u.port||'(default)'}\nOrigin: ${u.origin}\nPathname: ${u.pathname}\nHash: ${u.hash||'(none)'}\n\nQuery parameters (${params.length}):\n`+(params.length?params.map(([k,x])=>`  ${k} = ${x}`).join('\n'):'  (none)');}
  catch(e){return 'Invalid URL — include https:// or http://';}
});
formTool('http-status','HTTP Status Code Lookup','🚦','Web & SEO','Look up the meaning of any HTTP status code (200, 301, 404, 500…).',[
  {id:'code',label:'Status code',type:'select',options:['100','101','200','201','202','204','206','301','302','303','304','307','308','400','401','402','403','404','405','406','408','409','410','413','414','415','418','422','429','431','451','500','501','502','503','504','505'],value:'200'}
],v=>{
  const m={'100':'Continue — the server received headers and the client should continue.','101':'Switching Protocols — the server is switching protocols as requested.','200':'OK — the request succeeded.','201':'Created — a new resource was created.','202':'Accepted — the request was accepted for processing but not completed.','204':'No Content — success, but there is no response body.','206':'Partial Content — only part of the resource was returned (range request).','301':'Moved Permanently — the resource has a new permanent URL.','302':'Found — temporary redirect to another URL.','303':'See Other — respond with a GET request to another URL.','304':'Not Modified — cached version is still valid.','307':'Temporary Redirect — repeat the request with the same method.','308':'Permanent Redirect — repeat the request with the same method permanently.','400':'Bad Request — the server could not understand the request.','401':'Unauthorized — authentication is required or failed.','402':'Payment Required — reserved for payment-related errors.','403':'Forbidden — authenticated but not allowed to access the resource.','404':'Not Found — the resource does not exist.','405':'Method Not Allowed — HTTP method not supported for this resource.','406':'Not Acceptable — cannot produce a response matching the Accept header.','408':'Request Timeout — the server timed out waiting for the request.','409':'Conflict — the request conflicts with the current state of the resource.','410':'Gone — the resource is permanently no longer available.','413':'Payload Too Large — request body exceeds the server limit.','414':'URI Too Long — the requested URL is too long.','415':'Unsupported Media Type — the request body format is not supported.','418':'I’m a teapot — an April Fools’ joke status code.','422':'Unprocessable Entity — validation failed.','429':'Too Many Requests — rate limit exceeded.','431':'Request Header Fields Too Large — headers exceed the server limit.','451':'Unavailable For Legal Reasons — blocked for legal reasons.','500':'Internal Server Error — something went wrong on the server.','501':'Not Implemented — the server does not support the functionality.','502':'Bad Gateway — an upstream server sent an invalid response.','503':'Service Unavailable — the server is overloaded or under maintenance.','504':'Gateway Timeout — an upstream server did not respond in time.','505':'HTTP Version Not Supported — the server does not support the HTTP version.'};
  const c=v.code;return `${c} ${c[0]==='1'?'Informational':c[0]==='2'?'Success':c[0]==='3'?'Redirection':c[0]==='4'?'Client Error':'Server Error'}\n\n${m[c]||'Unknown status code.'}`;
});
formTool('mime-lookup','MIME Type Lookup','📎','Web & SEO','Find the MIME type for common file extensions.',[
  {id:'ext',label:'Extension or file name',type:'text',value:'pdf',placeholder:'pdf, png, json, or resume.pdf'}
],v=>{
  const m={html:'text/html',htm:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',json:'application/json',xml:'application/xml',pdf:'application/pdf',zip:'application/zip',gz:'application/gzip',rar:'application/vnd.rar','7z':'application/x-7z-compressed',txt:'text/plain',csv:'text/csv',md:'text/markdown',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml',ico:'image/x-icon',avif:'image/avif',mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',avi:'video/x-msvideo',woff:'font/woff',woff2:'font/woff2',ttf:'font/ttf',otf:'font/otf',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',apk:'application/vnd.android.package-archive',exe:'application/vnd.microsoft.portable-executable',bin:'application/octet-stream'};
  let e=(v.ext||'').trim().toLowerCase().replace(/^.*\./,'').replace(/^\./,''); if(!e)return 'Enter an extension like pdf or png.';
  return m[e]?'.'+e+'  →  '+m[e]:'Unknown extension. Try pdf, png, jpg, json, csv, mp4, docx, xlsx, apk…';
});
formTool('keyword-density','Keyword Density Checker','🔍','Web & SEO','Analyse which keywords dominate your content and their density.',[
  {id:'text',label:'Content',type:'textarea',full:true,placeholder:'Paste your article or page content…'}
],v=>{
  const w=wordsOf(v.text.toLowerCase()); if(!w.length)return 'Paste some content to analyse.';
  const stop=new Set(['the','a','an','and','or','but','if','then','of','to','in','on','at','for','with','is','are','was','were','be','been','by','from','as','it','its','this','that','these','those','i','you','he','she','we','they','not','no','so','do','does','did','has','have','had','will','can','would','could','should','my','your','our','their','me','him','her','them','us','what','which','who','when','where','how','all','any','more','most','other','some','such','only','own','same','than','too','very']);
  const filtered=w.filter(x=>!stop.has(x)&&x.length>1); const list=filtered.length?filtered:w; const map={}; list.forEach(x=>map[x]=(map[x]||0)+1);
  const sorted=Object.entries(map).sort((a,b)=>b[1]-a[1]).slice(0,30);
  return `Words: ${w.length} · Unique keywords: ${Object.keys(map).length} · Stop words excluded\n\n`+'Keyword'.padEnd(20)+'Count'.padEnd(8)+'Density\n'+sorted.map(([k,c])=>k.padEnd(20)+String(c).padEnd(8)+(c/list.length*100).toFixed(2)+'%').join('\n');
});

/* ============================================================
   COLOR & CSS (10)
   ============================================================ */
function normHex(h){h=(h||'').trim().replace(/^#/,'');if(/^[0-9a-fA-F]{3}$/.test(h))h=h.split('').map(c=>c+c).join('');return /^[0-9a-fA-F]{6}$/.test(h)?'#'+h.toLowerCase():null;}
function hexToRgb(h){const n=normHex(h);if(!n)return null;return {r:parseInt(n.slice(1,3),16),g:parseInt(n.slice(3,5),16),b:parseInt(n.slice(5,7),16)};}
function rgbToHex(r,g,b){return '#'+[r,g,b].map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join('');}
function rgbToHsl(r,g,b){r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b);let h=0,s=0,l=(max+min)/2;const d=max-min;if(d){s=l>0.5?d/(2-max-min):d/(max+min);switch(max){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}h*=60;}return {h:Math.round(h),s:Math.round(s*100),l:Math.round(l*100)};}
function hslToRgb(h,s,l){h=((h%360)+360)%360;s/=100;l/=100;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r=0,g=0,b=0;if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];return {r:Math.round((r+m)*255),g:Math.round((g+m)*255),b:Math.round((b+m)*255)};}
function relLum(r,g,b){return [r,g,b].map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);}).reduce((a,v,i)=>a+v*[0.2126,0.7152,0.0722][i],0);}
formTool('hex-to-rgb','HEX to RGB Converter','🎨','Color & CSS','Convert a HEX colour (#0F766E) to RGB values.',[
  {id:'hex',label:'HEX colour',type:'text',value:'#0F766E',placeholder:'#0F766E'}
],v=>{const c=hexToRgb(v.hex);if(!c)return 'Enter a valid HEX colour like #0F766E or #fff.';return `RGB: rgb(${c.r}, ${c.g}, ${c.b})\nR: ${c.r}\nG: ${c.g}\nB: ${c.b}`;});
formTool('rgb-to-hex','RGB to HEX Converter','🎨','Color & CSS','Convert RGB values to a HEX colour code.',[
  {id:'r',label:'Red (0–255)',type:'number',value:'15',min:0,max:255},
  {id:'g',label:'Green (0–255)',type:'number',value:'118',min:0,max:255},
  {id:'b',label:'Blue (0–255)',type:'number',value:'110',min:0,max:255}
],v=>{const r=Math.max(0,Math.min(255,num(v.r,0))),g=Math.max(0,Math.min(255,num(v.g,0))),b=Math.max(0,Math.min(255,num(v.b,0)));return `HEX: ${rgbToHex(r,g,b).toUpperCase()}\nrgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;});
formTool('rgb-to-hsl','RGB to HSL Converter','🎨','Color & CSS','Convert RGB values to HSL (hue, saturation, lightness).',[
  {id:'r',label:'Red (0–255)',type:'number',value:'15',min:0,max:255},
  {id:'g',label:'Green (0–255)',type:'number',value:'118',min:0,max:255},
  {id:'b',label:'Blue (0–255)',type:'number',value:'110',min:0,max:255}
],v=>{const c=rgbToHsl(num(v.r,0),num(v.g,0),num(v.b,0));return `HSL: hsl(${c.h}, ${c.s}%, ${c.l}%)\nHue: ${c.h}°\nSaturation: ${c.s}%\nLightness: ${c.l}%`;});
formTool('hsl-to-rgb','HSL to RGB Converter','🎨','Color & CSS','Convert HSL values to RGB and HEX.',[
  {id:'h',label:'Hue (0–360)',type:'number',value:'174',min:0,max:360},
  {id:'s',label:'Saturation (%)',type:'number',value:'77',min:0,max:100},
  {id:'l',label:'Lightness (%)',type:'number',value:'26',min:0,max:100}
],v=>{const c=hslToRgb(num(v.h,0),num(v.s,50),num(v.l,50));return `RGB: rgb(${c.r}, ${c.g}, ${c.b})\nHEX: ${rgbToHex(c.r,c.g,c.b).toUpperCase()}`;});
formTool('gradient-generator','CSS Gradient Generator','🌈','Color & CSS','Create a linear-gradient CSS snippet with live preview.',[
  {id:'c1',label:'Start colour',type:'color',value:'#0F766E'},
  {id:'c2',label:'End colour',type:'color',value:'#0EA5E9'},
  {id:'angle',label:'Angle (deg)',type:'number',value:'135',min:0,max:360}
],v=>`background: linear-gradient(${Math.round(num(v.angle,135))}deg, ${v.c1}, ${v.c2});\n\n/* Tailwind arbitrary */\nbg-[linear-gradient(${Math.round(num(v.angle,135))}deg,${v.c1},${v.c2})]`,{preview:v=>`background:linear-gradient(${Math.round(num(v.angle,135))}deg, ${v.c1}, ${v.c2});color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.3);`});
formTool('box-shadow','CSS Box Shadow Generator','🌫️','Color & CSS','Design a box-shadow with live preview and copyable CSS.',[
  {id:'x',label:'Offset X (px)',type:'number',value:'0'},
  {id:'y',label:'Offset Y (px)',type:'number',value:'12'},
  {id:'blur',label:'Blur (px)',type:'number',value:'30'},
  {id:'spread',label:'Spread (px)',type:'number',value:'-6'},
  {id:'color',label:'Shadow colour',type:'color',value:'#0E1B17'},
  {id:'alpha',label:'Opacity (0–1)',type:'number',value:'0.22',step:'0.01',min:0,max:1}
],v=>{const a=Math.max(0,Math.min(1,num(v.alpha,0.2)));const c=hexToRgb(v.color)||{r:14,g:27,b:23};const css=`box-shadow: ${num(v.x)}px ${num(v.y)}px ${num(v.blur)}px ${num(v.spread)}px rgba(${c.r}, ${c.g}, ${c.b}, ${a});`;return css+'\n\n-webkit-box-shadow: '+css.replace('box-shadow: ','')+'\nbox-shadow: '+css.replace('box-shadow: ','');},{preview:v=>{const a=Math.max(0,Math.min(1,num(v.alpha,0.2)));const c=hexToRgb(v.color)||{r:14,g:27,b:23};return `box-shadow:${num(v.x)}px ${num(v.y)}px ${num(v.blur)}px ${num(v.spread)}px rgba(${c.r}, ${c.g}, ${c.b}, ${a});font-size:18px;color:#0E1B17;`;}});
formTool('border-radius','CSS Border Radius Generator','⬜','Color & CSS','Create rounded corners — uniform or per-corner values.',[
  {id:'tl',label:'Top-left (px)',type:'number',value:'24'},
  {id:'tr',label:'Top-right (px)',type:'number',value:'24'},
  {id:'br',label:'Bottom-right (px)',type:'number',value:'24'},
  {id:'bl',label:'Bottom-left (px)',type:'number',value:'24'}
],v=>{const a=Math.max(0,num(v.tl)),b=Math.max(0,num(v.tr)),c=Math.max(0,num(v.br)),d=Math.max(0,num(v.bl));return `border-radius: ${a}px ${b}px ${c}px ${d}px;`+((a===b&&b===c&&c===d)?`\n\n/* shorthand */\nborder-radius: ${a}px;`:'');},{preview:v=>`border-radius:${Math.max(0,num(v.tl))}px ${Math.max(0,num(v.tr))}px ${Math.max(0,num(v.br))}px ${Math.max(0,num(v.bl))}px;font-size:16px;color:#0E1B17;`});
formTool('text-shadow','CSS Text Shadow Generator','✍️','Color & CSS','Create a text-shadow with live preview.',[
  {id:'x',label:'Offset X (px)',type:'number',value:'2'},
  {id:'y',label:'Offset Y (px)',type:'number',value:'4'},
  {id:'blur',label:'Blur (px)',type:'number',value:'8'},
  {id:'color',label:'Shadow colour',type:'color',value:'#0F766E'}
],v=>`text-shadow: ${num(v.x)}px ${num(v.y)}px ${num(v.blur)}px ${v.color};\n\n/* Tailwind arbitrary */\n[text-shadow:${num(v.x)}px_${num(v.y)}px_${num(v.blur)}px_${v.color}]`,{preview:v=>`text-shadow:${num(v.x)}px ${num(v.y)}px ${num(v.blur)}px ${v.color};color:#0E1B17;`});
formTool('contrast-checker','WCAG Contrast Checker','👁️','Color & CSS','Check text/background contrast against WCAG AA and AAA levels.',[
  {id:'fg',label:'Text colour',type:'color',value:'#0E1B17'},
  {id:'bg',label:'Background colour',type:'color',value:'#F1F5F3'}
],v=>{
  const f=hexToRgb(v.fg),b=hexToRgb(v.bg);if(!f||!b)return 'Pick both colours.';
  const L1=relLum(f.r,f.g,f.b),L2=relLum(b.r,b.g,b.b);const ratio=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
  const r=ratio.toFixed(2);
  return `Contrast ratio: ${r}:1\n\nNormal text (14–17px):  AA ${ratio>=4.5?'PASS ✓':'FAIL ✗'}  ·  AAA ${ratio>=7?'PASS ✓':'FAIL ✗'}\nLarge text (18pt+/bold 14pt+): AA ${ratio>=3?'PASS ✓':'FAIL ✗'}  ·  AAA ${ratio>=4.5?'PASS ✓':'FAIL ✗'}\nUI components / graphics: ${ratio>=3?'PASS ✓':'FAIL ✗'}`;
},{preview:v=>`background:${v.bg};color:${v.fg};font-size:20px;`});
formTool('color-shades','Color Shades Generator','🎭','Color & CSS','Generate lighter and darker shades (10%–90%) of any colour.',[
  {id:'hex',label:'Base colour',type:'color',value:'#0F766E'}
],v=>{
  const c=hexToRgb(v.hex);if(!c)return 'Pick a colour.';const hsl=rgbToHsl(c.r,c.g,c.b);let out='';
  out+=`Base: ${normHex(v.hex).toUpperCase()} · hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)\n\nLIGHTER (tints)\n`;
  [90,80,70,60,50,40,30,20,10].forEach(p=>{const t=hslToRgb(hsl.h,hsl.s,hsl.l+(100-hsl.l)*p/100);out+=`${String(p).padStart(2)}% lighter  ${rgbToHex(t.r,t.g,t.b).toUpperCase()}\n`;});
  out+='\nDARKER (shades)\n';
  [10,20,30,40,50,60,70,80,90].forEach(p=>{const t=hslToRgb(hsl.h,hsl.s,hsl.l*(1-p/100));out+=`${String(p).padStart(2)}% darker   ${rgbToHex(t.r,t.g,t.b).toUpperCase()}\n`;});
  return out.trim();
},{preview:v=>`background:${v.hex};color:#fff;font-size:22px;`});

/* ============================================================
   CALCULATORS (10)
   ============================================================ */
formTool('percentage','Percentage Calculator','％','Calculators','Find X% of a number and what percent one number is of another.',[
  {id:'x',label:'Percentage (X%)',type:'number',value:'15'},
  {id:'y',label:'Of number (Y)',type:'number',value:'2000'}
],v=>{const x=num(v.x),y=num(v.y);return `${x}% of ${fmt(y,4)} = ${fmt(x/100*y,4)}\n\n${x}% of what number equals ${fmt(x,2)}?  →  ${y?fmt(x/ (x/100) ,2):'—'}\n${y} is ${x}% of ${fmt(y/(x/100),4)}`;});
formTool('percentage-change','Percentage Change Calculator','📉','Calculators','Calculate the percentage increase or decrease between two values.',[
  {id:'old',label:'Old value',type:'number',value:'100'},
  {id:'new',label:'New value',type:'number',value:'125'}
],v=>{const o=num(v.old),n=num(v.new);if(o===0)return 'Old value cannot be zero.';const c=(n-o)/Math.abs(o)*100;return `Change: ${fmt(c,2)}% ${c>0?'increase ↑':c<0?'decrease ↓':'no change'}\nDifference: ${fmt(n-o,4)}\nRatio: ${fmt(n/o,4)}×`;});
function parseNums(t){return (t||'').split(/[\s,;\n]+/).map(parseFloat).filter(isFinite);}
formTool('average','Average Calculator','📊','Calculators','Find the mean, median, min, max and count of a list of numbers.',[
  {id:'nums',label:'Numbers (separated by comma, space or new line)',type:'textarea',full:true,value:'10, 20, 30, 40, 50'}
],v=>{const a=parseNums(v.nums);if(!a.length)return 'Enter some numbers.';const sum=a.reduce((x,y)=>x+y,0);const sorted=[...a].sort((x,y)=>x-y);const mid=Math.floor(sorted.length/2);const med=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;return `Count: ${a.length}\nSum: ${fmt(sum,6)}\nAverage (mean): ${fmt(sum/a.length,6)}\nMedian: ${fmt(med,6)}\nMinimum: ${fmt(sorted[0],6)}\nMaximum: ${fmt(sorted[sorted.length-1],6)}\nRange: ${fmt(sorted[sorted.length-1]-sorted[0],6)}`;});
formTool('sum-numbers','Sum Calculator','➕','Calculators','Add up a list of numbers and get count and average.',[
  {id:'nums',label:'Numbers (separated by comma, space or new line)',type:'textarea',full:true,value:'1250, 480, 2100, 99.50'}
],v=>{const a=parseNums(v.nums);if(!a.length)return 'Enter some numbers.';const sum=a.reduce((x,y)=>x+y,0);return `Count: ${a.length}\nSum: ${fmt(sum,6)}\nAverage: ${fmt(sum/a.length,6)}`;});
formTool('random-number','Random Number Generator','🎲','Calculators','Generate cryptographically random integers in any range.',[
  {id:'min',label:'Minimum',type:'number',value:'1'},
  {id:'max',label:'Maximum',type:'number',value:'100'},
  {id:'count',label:'How many numbers',type:'number',value:'1',min:1,max:1000}
],v=>{let min=Math.ceil(num(v.min,1)),max=Math.floor(num(v.max,100));if(min>max){const t=min;min=max;max=t;}const c=Math.min(1000,Math.max(1,Math.floor(num(v.count,1))));const range=max-min+1;const out=[];let buf=[];for(let i=0;i<c;i++){if(!buf.length){buf=Array.from(crypto.getRandomValues(new Uint32Array(64)));}const r=buf.pop();out.push(min+Math.floor(r/4294967296*range));}return out.join(', ');},{button:'Generate again'});
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function under1000(n){let s='';if(n>=100){s+=ONES[Math.floor(n/100)]+' hundred';n%=100;if(n)s+=' ';}if(n>=20){s+=TENS[Math.floor(n/10)];if(n%10)s+='-'+ONES[n%10];}else if(n>0)s+=ONES[n];return s;}
function toWords(n){if(n===0)return 'zero';const scales=['','thousand','million','billion','trillion'];let out=[],i=0;while(n>0&&i<scales.length){const chunk=n%1000;if(chunk){out.unshift(under1000(chunk)+(scales[i]?' '+scales[i]:''));}n=Math.floor(n/1000);i++;}return out.join(' ');}
formTool('number-to-words','Number to Words Converter','🔤','Calculators','Convert a number into English words (useful for invoices and cheques).',[
  {id:'n',label:'Number',type:'text',value:'125000',placeholder:'125000'}
],v=>{
  const s=(v.n||'').trim().replace(/,/g,'');if(!/^-?\d+$/.test(s))return 'Enter a whole number (digits only).';const n=parseInt(s,10);if(!isFinite(n)||Math.abs(n)>=1e15)return 'Enter a whole number below 1 quadrillion.';
  return (n<0?'minus ':'')+toWords(Math.abs(n))+(n<0?'':'');
});
const ROMAN=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
formTool('number-to-roman','Number to Roman Numerals','🏛️','Calculators','Convert any number from 1 to 3999 into Roman numerals.',[
  {id:'n',label:'Number (1–3999)',type:'number',value:'2026',min:1,max:3999}
],v=>{let n=Math.floor(num(v.n,0));if(n<1||n>3999)return 'Enter a number between 1 and 3999.';let out='';for(const [val,sym] of ROMAN){while(n>=val){out+=sym;n-=val;}}return out;});
formTool('roman-to-number','Roman Numerals to Number','🏺','Calculators','Convert Roman numerals (like MMXXVI) into a number.',[
  {id:'roman',label:'Roman numerals',type:'text',value:'MMXXVI'}
],v=>{
  const s=(v.roman||'').trim().toUpperCase();if(!/^[IVXLCDM]+$/.test(s))return 'Use only Roman letters I, V, X, L, C, D, M.';
  const map={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};let total=0;
  for(let i=0;i<s.length;i++){const cur=map[s[i]],next=map[s[i+1]]||0;total+=cur<next?-cur:cur;}
  const canonical=n=>{let o='';for(const [val,sym] of ROMAN){while(n>=val){o+=sym;n-=val;}}return o;};
  if(total<1||total>3999)return `Parsed value: ${total} — out of range (1–3999).`;
  if(canonical(total)!==s)return `Parsed value: ${total} — but "${s}" is not the standard Roman numeral (${canonical(total)}).`;
  return 'Value: '+total;
});
formTool('standard-deviation','Standard Deviation Calculator','📐','Calculators','Calculate mean, variance, population and sample standard deviation.',[
  {id:'nums',label:'Numbers (comma or space separated)',type:'textarea',full:true,value:'2, 4, 4, 4, 5, 5, 7, 9'}
],v=>{const a=parseNums(v.nums);if(a.length<2)return 'Enter at least two numbers.';const n=a.length,mean=a.reduce((x,y)=>x+y,0)/n;const sq=a.reduce((s,x)=>s+Math.pow(x-mean,2),0);const pv=sq/n,sv=sq/(n-1);return `Count: ${n}\nMean: ${fmt(mean,6)}\nPopulation variance: ${fmt(pv,6)}\nSample variance: ${fmt(sv,6)}\nPopulation standard deviation (σ): ${fmt(Math.sqrt(pv),6)}\nSample standard deviation (s): ${fmt(Math.sqrt(sv),6)}`;});
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}
formTool('aspect-ratio','Aspect Ratio Calculator','🖼️','Calculators','Simplify a width × height into an aspect ratio and check common presets.',[
  {id:'w',label:'Width (px)',type:'number',value:'1920'},
  {id:'h',label:'Height (px)',type:'number',value:'1080'}
],v=>{const w=Math.max(1,Math.round(num(v.w,1920))),h=Math.max(1,Math.round(num(v.h,1080)));const g=gcd(w,h);const ratio=`${w/g}:${h/g}`;let match='';const presets={'16:9':'16:9 (HD video)','4:3':'4:3 (classic)','1:1':'1:1 (square)','21:9':'21:9 (ultrawide)','9:16':'9:16 (vertical video)','3:2':'3:2 (DSLR photo)','2:3':'2:3 (portrait photo)','16:10':'16:10 (laptop)'};if(presets[ratio])match='\nMatches preset: '+presets[ratio];return `Aspect ratio: ${ratio}\nDecimal: ${(w/h).toFixed(3)}:1\nWidth ÷ Height = ${(w/h).toFixed(4)}`+match;});

/* ============================================================
   FINANCE (12)
   ============================================================ */
formTool('emi-calculator','Loan EMI Calculator','🏦','Finance','Calculate monthly EMI, total interest and total payment for any loan.',[
  {id:'p',label:'Loan amount',type:'number',value:'500000'},
  {id:'r',label:'Annual interest rate (%)',type:'number',value:'12',step:'0.01'},
  {id:'n',label:'Tenure (months)',type:'number',value:'36'}
],v=>{
  const P=num(v.p,0),R=num(v.r,0)/12/100,N=Math.max(1,Math.round(num(v.n,1)));if(P<=0)return 'Enter a loan amount greater than zero.';
  const emi=R===0?P/N:P*R*Math.pow(1+R,N)/(Math.pow(1+R,N)-1);const total=emi*N;
  return `Monthly EMI: ${fmt(emi,2)}\nPrincipal: ${fmt(P,2)}\nTotal interest: ${fmt(total-P,2)}\nTotal payment: ${fmt(total,2)}\nTenure: ${N} months (${(N/12).toFixed(1)} years)`;
});
formTool('compound-interest','Compound Interest Calculator','📈','Finance','Calculate compound interest with monthly, quarterly, yearly or daily compounding.',[
  {id:'p',label:'Principal amount',type:'number',value:'100000'},
  {id:'r',label:'Annual interest rate (%)',type:'number',value:'10',step:'0.01'},
  {id:'t',label:'Time (years)',type:'number',value:'5',step:'0.5'},
  {id:'n',label:'Compounding',type:'select',options:['Annually (1)','Half-yearly (2)','Quarterly (4)','Monthly (12)','Daily (365)'],value:'Monthly (12)'}
],v=>{const P=num(v.p),r=num(v.r)/100,t=num(v.t);const n={'Annually (1)':1,'Half-yearly (2)':2,'Quarterly (4)':4,'Monthly (12)':12,'Daily (365)':365}[v.n];const A=P*Math.pow(1+r/n,n*t);return `Maturity amount: ${fmt(A,2)}\nPrincipal: ${fmt(P,2)}\nCompound interest earned: ${fmt(A-P,2)}\nEffective annual yield: ${fmt((Math.pow(1+r/n,n)-1)*100,2)}%`;});
formTool('simple-interest','Simple Interest Calculator','💹','Finance','Calculate simple interest (P × R × T ÷ 100).',[
  {id:'p',label:'Principal amount',type:'number',value:'100000'},
  {id:'r',label:'Annual interest rate (%)',type:'number',value:'10',step:'0.01'},
  {id:'t',label:'Time (years)',type:'number',value:'3',step:'0.5'}
],v=>{const P=num(v.p),r=num(v.r),t=num(v.t);const si=P*r*t/100;return `Simple interest: ${fmt(si,2)}\nTotal amount (principal + interest): ${fmt(P+si,2)}\nInterest per year: ${fmt(P*r/100,2)}`;});
formTool('discount','Discount Calculator','🏷️','Finance','Work out the sale price and how much you save.',[
  {id:'price',label:'Original price',type:'number',value:'5000'},
  {id:'disc',label:'Discount (%)',type:'number',value:'20',step:'0.1'}
],v=>{const p=num(v.price),d=num(v.disc);const save=p*d/100;return `You save: ${fmt(save,2)} (${fmt(d,2)}% off)\nFinal price: ${fmt(p-save,2)}\nOriginal price: ${fmt(p,2)}`;});
formTool('tip','Tip Calculator','🍽️','Finance','Calculate tip, total bill and amount per person.',[
  {id:'bill',label:'Bill amount',type:'number',value:'2500'},
  {id:'tip',label:'Tip (%)',type:'number',value:'10',step:'0.5'},
  {id:'people',label:'Split between (people)',type:'number',value:'2',min:1}
],v=>{const b=num(v.bill),t=num(v.tip),n=Math.max(1,Math.round(num(v.people,1)));const tip=b*t/100;return `Tip (${fmt(t,2)}%): ${fmt(tip,2)}\nTotal with tip: ${fmt(b+tip,2)}\nTotal per person: ${fmt((b+tip)/n,2)}\nTip per person: ${fmt(tip/n,2)}`;});
formTool('split-bill','Split Bill Calculator','🧾','Finance','Split any bill evenly between friends and see each share.',[
  {id:'bill',label:'Total bill',type:'number',value:'4800'},
  {id:'people',label:'Number of people',type:'number',value:'4',min:1},
  {id:'extra',label:'Extra charges (tax / service, optional)',type:'number',value:'0'}
],v=>{const b=num(v.bill)+num(v.extra),n=Math.max(1,Math.round(num(v.people,1)));return `Total to split: ${fmt(b,2)}\nPeople: ${n}\nEach person pays: ${fmt(b/n,2)}\nRounded up per person: ${fmt(Math.ceil(b/n),2)}`;});
formTool('gst-vat','GST / VAT Calculator','🧮','Finance','Add or remove GST/VAT from any amount (Pakistan, UAE, UK rates etc.).',[
  {id:'amount',label:'Amount',type:'number',value:'10000'},
  {id:'rate',label:'Tax rate (%)',type:'number',value:'18',step:'0.1'},
  {id:'mode',label:'Mode',type:'select',options:['Add tax (amount is exclusive of tax)','Remove tax (amount includes tax)'],value:'Add tax (amount is exclusive of tax)'}
],v=>{const a=num(v.amount),r=num(v.rate);if(v.mode.startsWith('Add')){const tax=a*r/100;return `Net amount: ${fmt(a,2)}\nTax (${fmt(r,2)}%): ${fmt(tax,2)}\nGross total: ${fmt(a+tax,2)}`;}const net=a/(1+r/100);return `Gross amount: ${fmt(a,2)}\nNet amount (before tax): ${fmt(net,2)}\nTax included (${fmt(r,2)}%): ${fmt(a-net,2)}`;});
formTool('profit-margin','Profit Margin Calculator','💼','Finance','Find profit, margin % and markup % from cost and selling price.',[
  {id:'cost',label:'Cost price',type:'number',value:'800'},
  {id:'sell',label:'Selling price',type:'number',value:'1000'}
],v=>{const c=num(v.cost),s=num(v.sell);const profit=s-c;return `Profit: ${fmt(profit,2)}\nProfit margin: ${c&&s?fmt(profit/s*100,2):'—'}%\nMarkup: ${c?fmt(profit/c*100,2):'—'}%\nCost: ${fmt(c,2)} · Selling price: ${fmt(s,2)}`;});
formTool('zakat','Zakat Calculator','🕌','Finance','Calculate Zakat at 2.5% on your eligible wealth after deducting debts.',[
  {id:'cash',label:'Cash & bank savings',type:'number',value:'0'},
  {id:'gold',label:'Gold value',type:'number',value:'0'},
  {id:'silver',label:'Silver value',type:'number',value:'0'},
  {id:'inv',label:'Investments / shares / business stock',type:'number',value:'0'},
  {id:'other',label:'Other zakatable assets / receivables',type:'number',value:'0'},
  {id:'debt',label:'Debts & liabilities to deduct',type:'number',value:'0'}
],v=>{const assets=num(v.cash)+num(v.gold)+num(v.silver)+num(v.inv)+num(v.other);const net=assets-num(v.debt);return `Total zakatable assets: ${fmt(assets,2)}\nLess debts: ${fmt(num(v.debt),2)}\nNet wealth: ${fmt(net,2)}\n\nZakat due (2.5%): ${net>0?fmt(net*0.025,2):'0.00'}\n\nNote: Zakat is due when net wealth exceeds the nisab (gold/silver value) for a lunar year. Confirm nisab with a scholar.`;});
formTool('savings-goal','Savings Goal Calculator','🎯','Finance','See how many months it takes to reach a savings target.',[
  {id:'target',label:'Target amount',type:'number',value:'500000'},
  {id:'current',label:'Already saved',type:'number',value:'50000'},
  {id:'monthly',label:'Monthly saving',type:'number',value:'15000'}
],v=>{const t=num(v.target),c=num(v.current),m=num(v.monthly);if(m<=0)return 'Monthly saving must be greater than zero.';const remaining=Math.max(0,t-c);if(remaining===0)return '🎉 Goal already reached!';const months=Math.ceil(remaining/m);const d=new Date();d.setMonth(d.getMonth()+months);return `Remaining to save: ${fmt(remaining,2)}\nMonthly saving: ${fmt(m,2)}\nTime needed: ${months} months (${(months/12).toFixed(1)} years)\nEstimated completion: ${d.toLocaleDateString(undefined,{month:'long',year:'numeric'})}`;});
formTool('break-even','Break-even Calculator','⚖️','Finance','Find how many units you must sell to cover fixed and variable costs.',[
  {id:'fixed',label:'Fixed costs',type:'number',value:'100000'},
  {id:'price',label:'Selling price per unit',type:'number',value:'500'},
  {id:'var',label:'Variable cost per unit',type:'number',value:'300'}
],v=>{const f=num(v.fixed),p=num(v.price),vc=num(v.var);const cm=p-vc;if(cm<=0)return 'Selling price must be greater than variable cost per unit.';const units=f/cm;return `Contribution margin per unit: ${fmt(cm,2)}\nBreak-even units: ${fmt(Math.ceil(units),0)} units\nBreak-even revenue: ${fmt(Math.ceil(units)*p,2)}\nProfit at 1000 units: ${fmt(1000*cm-f,2)}`;});
formTool('unit-price','Unit Price Comparison','🛒','Finance','Compare two products by price per unit and see which is cheaper.',[
  {id:'pa',label:'Product A – price',type:'number',value:'250'},
  {id:'qa',label:'Product A – quantity',type:'number',value:'1',step:'any'},
  {id:'pb',label:'Product B – price',type:'number',value:'900'},
  {id:'qb',label:'Product B – quantity',type:'number',value:'4',step:'any'}
],v=>{const pa=num(v.pa),qa=num(v.qa),pb=num(v.pb),qb=num(v.qb);if(qa<=0||qb<=0)return 'Quantities must be greater than zero.';const ua=pa/qa,ub=pb/qb;const cheap=ua<ub?'Product A':'Product B';const save=Math.abs(ua-ub)/Math.max(ua,ub)*100;return `Product A: ${fmt(ua,4)} per unit\nProduct B: ${fmt(ub,4)} per unit\n\n✅ ${cheap} is cheaper by ${fmt(save,2)}% per unit`;});

/* ============================================================
   HEALTH & DAILY (5)
   ============================================================ */
formTool('bmi','BMI Calculator','⚖️','Health & Daily','Calculate Body Mass Index and your weight category.',[
  {id:'weight',label:'Weight (kg)',type:'number',value:'75',step:'0.1'},
  {id:'height',label:'Height (cm)',type:'number',value:'175',step:'0.1'}
],v=>{const w=num(v.weight),h=num(v.height)/100;if(w<=0||h<=0)return 'Enter weight and height greater than zero.';const bmi=w/(h*h);const cat=bmi<18.5?'Underweight':bmi<25?'Normal weight':bmi<30?'Overweight':'Obese';const idealLow=18.5*h*h,idealHigh=24.9*h*h;return `BMI: ${fmt(bmi,1)}\nCategory: ${cat}\nHealthy weight range for your height: ${fmt(idealLow,1)}–${fmt(idealHigh,1)} kg`;});
formTool('water-intake','Daily Water Intake Calculator','💧','Health & Daily','Estimate how much water you should drink per day based on weight and activity.',[
  {id:'weight',label:'Weight (kg)',type:'number',value:'70'},
  {id:'activity',label:'Exercise today (minutes)',type:'number',value:'30'}
],v=>{const w=num(v.weight),m=num(v.activity);const base=w*0.035;const extra=m/30*0.35;const total=base+extra;return `Daily water target: ${fmt(total,2)} litres\n≈ ${fmt(total*1000/240,0)} cups (240 ml each)\n≈ ${fmt(total/0.5,1)} standard 500 ml bottles\n\nBase: ${fmt(base,2)} L + exercise: ${fmt(extra,2)} L`;});
formTool('calories','Daily Calorie (TDEE) Calculator','🔥','Health & Daily','Estimate daily calories needed using the Mifflin-St Jeor equation.',[
  {id:'gender',label:'Gender',type:'select',options:['Male','Female'],value:'Male'},
  {id:'age',label:'Age (years)',type:'number',value:'30'},
  {id:'height',label:'Height (cm)',type:'number',value:'175'},
  {id:'weight',label:'Weight (kg)',type:'number',value:'75'},
  {id:'activity',label:'Activity level',type:'select',options:['Sedentary (little exercise)','Light (1–3 days/week)','Moderate (3–5 days/week)','Active (6–7 days/week)','Very active (physical job)'],value:'Light (1–3 days/week)'}
],v=>{const a=num(v.age),h=num(v.height),w=num(v.weight);const bmr=v.gender==='Male'?10*w+6.25*h-5*a+5:10*w+6.25*h-5*a-161;const f={'Sedentary (little exercise)':1.2,'Light (1–3 days/week)':1.375,'Moderate (3–5 days/week)':1.55,'Active (6–7 days/week)':1.725,'Very active (physical job)':1.9}[v.activity];const tdee=bmr*f;return `BMR (at rest): ${fmt(bmr,0)} kcal/day\nMaintenance calories (TDEE): ${fmt(tdee,0)} kcal/day\n\nMild weight loss: ${fmt(tdee-300,0)} kcal/day\nWeight loss: ${fmt(tdee-500,0)} kcal/day\nMild weight gain: ${fmt(tdee+300,0)} kcal/day\n\nThis is an estimate, not medical advice.`;});
formTool('ideal-weight','Ideal Weight Calculator','🎯','Health & Daily','Estimate ideal body weight range from height (Devine formula).',[
  {id:'gender',label:'Gender',type:'select',options:['Male','Female'],value:'Male'},
  {id:'height',label:'Height (cm)',type:'number',value:'175'}
],v=>{const h=num(v.height);if(h<=0)return 'Enter your height in cm.';const inches=h/2.54;const over=Math.max(0,inches-60);const base=v.gender==='Male'?50:45.5;const ideal=base+2.3*over;return `Height: ${h} cm (${Math.floor(h/2.54/12)}′ ${(h/2.54%12).toFixed(1)}″)\nIdeal body weight (Devine): ${fmt(ideal,1)} kg\nHealthy range: ${fmt(ideal*0.9,1)}–${fmt(ideal*1.1,1)} kg\n\nBMI-based healthy weight for this height: ${fmt(18.5*Math.pow(h/100,2),1)}–${fmt(24.9*Math.pow(h/100,2),1)} kg`;});
formTool('sleep-time','Sleep Time Calculator','😴','Health & Daily','Find the best bedtime for a wake-up time based on 90-minute sleep cycles.',[
  {id:'wake',label:'Wake-up time',type:'time',value:'06:30'}
],v=>{
  if(!v.wake)return 'Pick a wake-up time.';const [H,M]=v.wake.split(':').map(Number);if(!isFinite(H))return 'Pick a valid time.';
  const fmtT=t=>{t=((t%1440)+1440)%1440;const hh=Math.floor(t/60),mm=t%60;const ampm=hh>=12?'PM':'AM';const h12=hh%12||12;return `${h12}:${String(mm).padStart(2,'0')} ${ampm}`;};
  const wakeM=H*60+M;let out='Based on ~15 minutes to fall asleep and 90-minute cycles:\n\n';
  [6,5,4,3,2].forEach(c=>{out+=`${c+1} cycles · ${(c+1)*1.5} hours sleep  →  Bedtime ${fmtT(wakeM-(c*90+15))}\n`;});
  return out+'\nTip: pick the option that lets you wake between cycles feeling fresher.';
});

/* ============================================================
   UI ENGINE
   ============================================================ */
const grid=document.getElementById('grid');
const emptyEl=document.getElementById('empty');
const chipsEl=document.getElementById('chips');
const searchEl=document.getElementById('search');
const clearBtn=document.getElementById('search-clear');
const countEl=document.getElementById('search-count');
const toolsSection=document.getElementById('tools');
const toolView=document.getElementById('tool-view');
let activeCat='All';
let activeCleanup=null;

document.getElementById('tool-count').textContent=TOOLS.length;
document.getElementById('stat-tools').textContent=TOOLS.length;
document.title='SEEF Tools — '+TOOLS.length+' Free Private Offline Browser Tools';
searchEl.placeholder="Search "+TOOLS.length+" tools — try 'json', 'loan', 'percent', 'color'…";

/* Chips */
function renderChips(){
  const all=document.createElement('button');
  all.className='chip'+(activeCat==='All'?' active':'');
  all.innerHTML='✨ All <small>'+TOOLS.length+'</small>';
  all.onclick=()=>{activeCat='All';renderChips();renderGrid();};
  const frag=document.createDocumentFragment();frag.appendChild(all);
  CATS.forEach(cat=>{
    const n=TOOLS.filter(t=>t.cat===cat).length;
    const b=document.createElement('button');
    b.className='chip'+(activeCat===cat?' active':'');
    b.innerHTML=CAT_ICON[cat]+' '+esc(cat)+' <small>'+n+'</small>';
    b.onclick=()=>{activeCat=cat;renderChips();renderGrid();};
    frag.appendChild(b);
  });
  chipsEl.innerHTML='';chipsEl.appendChild(frag);
}

/* Cards */
function renderGrid(){
  const q=searchEl.value.trim().toLowerCase();
  const list=TOOLS.filter(t=>{
    if(activeCat!=='All'&&t.cat!==activeCat)return false;
    if(!q)return true;
    return (t.name+' '+t.desc+' '+t.cat+' '+t.id).toLowerCase().includes(q);
  });
  countEl.textContent=q||activeCat!=='All'?list.length+' of '+TOOLS.length+' tools':TOOLS.length+' tools';
  clearBtn.classList.toggle('show',!!q);
  grid.innerHTML=list.map(t=>`<button class="card" data-id="${t.id}" aria-label="${esc(t.name)}"><div class="ic">${t.icon}</div><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p><div class="cat">${esc(t.cat)}</div></button>`).join('');
  emptyEl.style.display=list.length?'none':'block';
  grid.querySelectorAll('.card').forEach(c=>c.onclick=()=>openTool(c.dataset.id));
}
searchEl.addEventListener('input',renderGrid);
clearBtn.onclick=()=>{searchEl.value='';renderGrid();searchEl.focus();};

/* Renderers */
function copyHeader(text,btn){
  if(!text||!text.trim())return;
  copyText(text,btn);
}
function renderTransform(tool,body){
  body.innerHTML=`<div class="io-grid">
    <div class="io-box"><div class="io-head"><span>${esc(tool.inLabel)}</span><span></span></div><textarea id="io-in" placeholder="${esc(tool.placeholder)}" spellcheck="false"></textarea></div>
    <div class="io-box"><div class="io-head"><span>${esc(tool.outLabel)}</span><button id="io-copy">Copy</button></div><textarea id="io-out" readonly spellcheck="false"></textarea></div>
  </div>`;
  const inp=body.querySelector('#io-in'),out=body.querySelector('#io-out'),cp=body.querySelector('#io-copy');
  const run=()=>{try{out.value=tool.fn(inp.value);}catch(e){out.value='Error: '+e.message;}};
  inp.addEventListener('input',run);cp.onclick=()=>copyHeader(out.value,cp);run();inp.focus();
}
function valuesFor(tool,root){
  const vals={};tool.fields.forEach(f=>{const el=root.querySelector('#f-'+f.id);if(el)vals[f.id]=el.value;});
  return vals;
}
function renderForm(tool,body){
  const fg=document.createElement('div');fg.className='form-grid';
  tool.fields.forEach(f=>{
    const wrap=document.createElement('div');wrap.className='field'+(f.full?' full':'');
    const label=document.createElement('label');label.textContent=f.label;label.setAttribute('for','f-'+f.id);wrap.appendChild(label);
    let el;
    if(f.type==='select'){el=document.createElement('select');(f.options||[]).forEach(o=>{const opt=document.createElement('option');opt.value=o;opt.textContent=o;el.appendChild(opt);});if(f.value!==undefined)el.value=f.value;}
    else if(f.type==='textarea'){el=document.createElement('textarea');if(f.placeholder)el.placeholder=f.placeholder;if(f.value!==undefined)el.value=f.value;}
    else{el=document.createElement('input');el.type=f.type||'text';if(f.placeholder)el.placeholder=f.placeholder;if(f.value!==undefined)el.value=f.value;for(const k of ['min','max','step'])if(f[k]!==undefined)el.setAttribute(k,f[k]);
      if(f.type==='datetime-local'&&!f.value){const d=new Date();el.value=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}}
    el.id='f-'+f.id;wrap.appendChild(el);fg.appendChild(wrap);
  });
  body.appendChild(fg);
  if(tool.opts&&(tool.opts.button||tool.opts.preview)){
    const bar=document.createElement('div');bar.style.cssText='display:flex;gap:10px;flex-wrap:wrap;margin-top:6px';
    if(tool.opts.button){const b=document.createElement('button');b.className='btn';b.id='regen-btn';b.textContent=tool.opts.button;bar.appendChild(b);}
    if(tool.opts.preview){const b=document.createElement('button');b.className='btn ghost';b.textContent='Copy CSS';b.onclick=()=>copyHeader(out.textContent,b);bar.appendChild(b);}
    body.appendChild(bar);
  }
  const result=document.createElement('div');result.className='result';result.style.marginTop='14px';
  result.innerHTML='<div class="result-head"><span>Result</span><span class="actions"><button id="form-copy">Copy result</button></span></div><pre class="out" id="form-out"></pre>';
  body.appendChild(result);
  let pv=null;
  if(tool.opts&&tool.opts.preview){pv=document.createElement('div');pv.className='preview';pv.textContent='Live preview';body.appendChild(pv);}
  const out=body.querySelector('#form-out');
  const update=()=>{const vals=valuesFor(tool,body);try{out.textContent=tool.compute(vals);}catch(e){out.textContent='Error: '+e.message;}if(pv){try{pv.style.cssText=tool.opts.preview(vals);}catch(e){}}};
  fg.addEventListener('input',update);fg.addEventListener('change',update);
  const regen=body.querySelector('#regen-btn');if(regen)regen.onclick=update;
  body.querySelector('#form-copy').onclick=e=>copyHeader(out.textContent,e.target);
  update();
}
function openTool(id,push=true){
  const tool=TOOLS.find(t=>t.id===id);if(!tool)return;
  if(activeCleanup){try{activeCleanup();}catch(e){}activeCleanup=null;}
  toolsSection.style.display='none';
  document.getElementById('home').style.display='none';
  toolView.classList.add('open');
  document.getElementById('tool-head').innerHTML=`<div class="tool-head"><div class="ic">${tool.icon}</div><div><h2>${esc(tool.name)}</h2><p>${esc(tool.desc)}</p><span class="cat">${esc(tool.cat)}</span></div></div>`;
  const body=document.getElementById('tool-body');body.innerHTML='';
  if(tool.kind==='transform')renderTransform(tool,body);
  else if(tool.kind==='form')renderForm(tool,body);
  else if(tool.kind==='custom'){const c=tool.render(body);if(typeof c==='function')activeCleanup=c;}
  const rel=TOOLS.filter(t=>t.cat===tool.cat&&t.id!==tool.id).slice(0,8);
  document.getElementById('related').innerHTML=rel.length?'<h4>More '+esc(tool.cat)+' tools</h4><div class="pills">'+rel.map(t=>`<button data-rel="${t.id}">${t.icon} ${esc(t.name)}</button>`).join('')+'</div>':'';
  document.querySelectorAll('#related [data-rel]').forEach(b=>b.onclick=()=>openTool(b.dataset.rel));
  if(push&&location.hash!=='#tool/'+tool.id)history.pushState(null,'','#tool/'+tool.id);
  window.scrollTo({top:0,behavior:'auto'});
}
function closeTool(push=true){
  if(activeCleanup){try{activeCleanup();}catch(e){}activeCleanup=null;}
  toolView.classList.remove('open');
  toolsSection.style.display='';
  document.getElementById('home').style.display='';
  if(push&&location.hash.startsWith('#tool/'))history.pushState(null,'',location.pathname+location.search+'#tools');
  renderGrid();
}
document.getElementById('back-btn').onclick=()=>closeTool();
function syncFromHash(){
  const m=location.hash.match(/^#tool\/(.+)$/);
  if(m&&TOOLS.some(t=>t.id===m[1]))openTool(m[1],false);
  else if(toolView.classList.contains('open'))closeTool(false);
}
window.addEventListener('popstate',syncFromHash);
window.addEventListener('hashchange',syncFromHash);

/* INIT */
renderChips();renderGrid();syncFromHash();
window.SEEF={TOOLS,openTool,closeTool};
