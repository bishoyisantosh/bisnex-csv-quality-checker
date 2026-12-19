"use strict";
function parseCSV(input){
const rows=[];let row=[],cell="",quoted=false,closed=false;const s=input.replace(/^\uFEFF/,"");
function finish(){row.push(cell);rows.push(row);row=[];cell="";closed=false;}
for(let i=0;i<s.length;i++){let c=s[i];if(quoted){if(c==='"'){if(s[i+1]==='"'){cell+='"';i++;}else{quoted=false;closed=true;}}else cell+=c;continue;}
if(closed&&c!==","&&c!=="\n"&&c!=="\r")throw Error("Unexpected character after closing quote.");
if(c==='"'){if(cell!=="")throw Error("Unexpected quote in unquoted field.");quoted=true;}
else if(c===","){row.push(cell);cell="";closed=false;}
else if(c==="\n"||c==="\r"){if(c==="\r"&&s[i+1]==="\n")i++;finish();}
else cell+=c;}
if(quoted)throw Error("Unclosed quoted field.");if(row.length||cell||closed)finish();return rows;}
function auditCSV(input){let rows=parseCSV(input);if(!rows.length||rows[0].every(x=>!x.trim()))throw Error("CSV needs a header.");let header=rows.shift();let seen=new Map(),issues=[],missing=0,duplicates=0,badWidth=0;const add=(row,type,detail)=>issues.push([row,type,detail]);
header.forEach((h,i)=>{if(!h.trim())add(1,"Empty header","Column "+(i+1));else if(header.findIndex(x=>x.trim().toLowerCase()===h.trim().toLowerCase())!==i)add(1,"Duplicate header",h)});
rows.forEach((row,i)=>{let n=i+2;if(row.length!==header.length){badWidth++;add(n,"Column count",row.length+" fields instead of "+header.length);}let blanks=header.map((h,j)=>!row[j]?.trim()?h||("Column "+(j+1)):null).filter(Boolean);missing+=blanks.length;if(blanks.length)add(n,"Missing field",blanks.join(", "));let k=JSON.stringify(row.map(v=>v.trim()));if(seen.has(k)){duplicates++;add(n,"Duplicate row","Matches row "+seen.get(k));}else seen.set(k,n);});return {headers:header.length,rows:rows.length,missing,duplicates,badWidth,issues};}
if(typeof module!=="undefined"&&module.exports)module.exports={parseCSV,auditCSV};
