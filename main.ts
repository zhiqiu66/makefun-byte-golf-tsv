import{readdirSync as R,readFileSync as F,writeFileSync as W}from"fs"
let f=R("/input")[0],k=r=>(r.split("\t")[1]||"").replace(/\d+/g,n=>n.replace(/^0+/,"").padStart(99,0));W("/output/"+f.replace(/in$/,"out"),F("/input/"+f,"utf8").split("\n").filter(Boolean).sort((a,b)=>(k(a)>k(b))-(k(a)<k(b))).join("\n")+"\n")
