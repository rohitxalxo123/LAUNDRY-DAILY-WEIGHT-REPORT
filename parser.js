const CATS=['BATH','BED','SPA','F&B','UNIFORM','AMA'];
function parseReport(text){
  const totals=Object.fromEntries(CATS.map(c=>[c,0])),warnings=[];
  text.split(/\r?\n/).forEach((raw,i)=>{
    let s=raw.replace(/^\s*\[[^\]]*\]\s*[^:]*:\s*/,'')   // WhatsApp "[time] name:" prefix
      .replace(/[*_~`\u200e\u200f]/g,'').trim().toUpperCase();
    if(!/\d/.test(s)) return;                            // headings, blank lines
    if(/^(DATE\s*[:\-]?\s*)?\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}$/.test(s)||/^DATE\b/.test(s)) return;
    const bad=why=>warnings.push(`line ${i+1}: "${raw.trim()}" (${why})`);
    const m=s.match(/^([^\d]*?)\s*[:=\-–]*\s*(\d.*)$/);
    const name=m?m[1].replace(/[\s:=\-–.]+$/,'').trim():'';
    if(!name) return bad('no category name');
    const key=/^F\s*(&|N|AND)\s*B$/.test(name)?'F&B':name;
    if(!CATS.includes(key)) return bad('unknown category');
    const expr=m[2].split('=')[0].replace(/KGS?\.?/g,'').replace(/\s*\+\s*/g,'+').trim();
    if(!/^\d+(\.\d+)?(\+\d+(\.\d+)?)*$/.test(expr)) return bad('check the numbers');
    totals[key]+=expr.split('+').reduce((t,n)=>t+Math.round(n*100),0);
  });
  return {totals,warnings};
}
if(typeof module!=='undefined') module.exports={CATS,parseReport};
