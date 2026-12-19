"use strict";
const by=id=>document.getElementById(id),val=id=>by(id).value;
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=String(text);return node;};
const bind=(id,fn)=>by(id).addEventListener("click",fn);
function output(items){let out=by("out");out.replaceChildren();let m=el("div","metrics");items.forEach(([k,v])=>{let d=el("div","metric");d.append(el("span","",k),el("strong","",v));m.append(d);});out.append(m);}
function heading(t){by("out").append(el("h3","",t));}
function note(t){by("out").append(el("p","note",t));}
function error(t){by("out").replaceChildren(el("p","error",t));}
function list(items){let ul=el("ol","");items.forEach(t=>ul.append(el("li","",t)));by("out").append(ul);}
function table(headers,rows){if(!rows.length){note("No records to display.");return;}let wrap=el("div","table-wrap"),t=el("table",""),thead=el("thead",""),tr=el("tr","");headers.forEach(h=>{let th=el("th","",h);th.scope="col";tr.append(th)});thead.append(tr);t.append(thead);let tbody=el("tbody","");for(let row of rows){let r=el("tr","");row.forEach(v=>r.append(el("td","",v)));tbody.append(r);}t.append(tbody);wrap.append(t);by("out").append(wrap);}
function download(name,contents,type){let url=URL.createObjectURL(new Blob([contents],{type:type+";charset=utf-8"})),a=el("a","");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function csvDownload(name,rows){const safe=v=>{let s=String(v??"");if(/^[\s]*[=+@-]/.test(s)&&!/^[-+]?\d+(?:\.\d+)?$/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};download(name,rows.map(r=>r.map(safe).join(",")).join("\r\n"),"text/csv");}
let latest=[];async function loadFile(e){let f=e.target.files[0];if(!f)return;if(f.size>5000000)return error("Choose a CSV under 5 MB.");by("csv").value=await f.text();run();}function run(){latest=[];try{let x=auditCSV(val("csv"));latest=x.issues;output([["Rows",x.rows],["Columns",x.headers],["Missing fields",x.missing],["Duplicate rows",x.duplicates],["Width errors",x.badWidth]]);heading("Audit findings");table(["CSV row","Issue","Details"],latest);if(!latest.length)note("No structural issues found.");}catch(e){error(e.message)}}by("file").addEventListener("change",loadFile);bind("run",run);bind("download",()=>csvDownload("quality-findings.csv",[["CSV row","Issue","Details"],...latest]));run();
