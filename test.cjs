const {parseCSV,auditCSV}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
check(parseCSV('a,b\n"hello, world","x""y"')[1][1]==='x"y');let a=auditCSV("id,name\n1,A\n1,A\n2,");check(a.duplicates===1&&a.missing===1);check(auditCSV("a,b\n1").badWidth===1);
console.log("Passed "+count+" assertions.");
