const {spawn}=require('node:child_process');
const fs=require('node:fs');
const seed={habits:[{id:1,name:'Читать 20 минут',progress:50},{id:2,name:'Прогулка на свежем воздухе',progress:20},{id:3,name:'Учить TypeScript',progress:80}]};
const db='db.e2e.json';
fs.writeFileSync(db,JSON.stringify(seed));
const api=spawn(process.execPath,['node_modules/json-server/lib/cli/bin.js','--watch',db,'--port','3101','--host','127.0.0.1'],{stdio:'inherit'});
process.env.VITE_API_URL='http://127.0.0.1:3101';
const web=spawn(process.execPath,['node_modules/vite/bin/vite.js','--port','3100','--host','127.0.0.1','--strictPort'],{stdio:'inherit'});
(async()=>{try{let ready=false;for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:3100')).ok&&(await fetch('http://127.0.0.1:3101/habits')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,300))}if(!ready)throw Error('Test servers unavailable');const child=spawn(process.execPath,['e2e.cjs'],{stdio:'inherit'});process.exitCode=await new Promise(r=>child.on('exit',r))}finally{api.kill();web.kill();try{fs.unlinkSync(db)}catch{}}})().catch(e=>{console.error(e);process.exitCode=1});
