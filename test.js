const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');
const {io}=require('socket.io-client');
test('players, market payouts and card turns survive live updates',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'game-night-'));const port=31876;
 const server=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port),DATA_DIR:dir,HOST_PIN:'test-pin'}});
 const sockets=[];const connect=()=>new Promise((resolve,reject)=>{let s=io(`http://127.0.0.1:${port}`,{reconnection:false});s.on('connect',()=>{sockets.push(s);resolve(s)});s.on('connect_error',reject)});
 const call=(s,event,data)=>new Promise(resolve=>s.emit(event,data,resolve));
 try{
  await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject)});
  const host=await connect(),a=await connect(),b=await connect();
  assert.equal((await call(host,'auth','test-pin')).ok,true);
  const alice=await call(a,'join',{name:'Alice'}),bob=await call(b,'join',{name:'Bob'});assert.ok(alice.token&&bob.token);
  assert.equal((await call(host,'action',{type:'market',question:'Who?',options:['A','B']})).ok,true);
  let state=JSON.parse(fs.readFileSync(path.join(dir,'event.json'))),market=state.markets[0];
  assert.equal((await call(a,'bet',{id:market.id,token:alice.token,option:'A',amount:100})).ok,true);
  assert.equal((await call(b,'bet',{id:market.id,token:bob.token,option:'B',amount:200})).ok,true);
  assert.equal((await call(host,'action',{type:'settleMarket',id:market.id,outcome:'A'})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.players.find(p=>p.name==='Alice').coins,1200);assert.equal(state.players.find(p=>p.name==='Bob').coins,800);
  assert.equal((await call(host,'action',{type:'cards'})).ok,true);
  for(let i=0;i<4;i++)assert.equal((await call(host,'action',{type:'cardResult',correct:true})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'won');
  assert.equal((await call(host,'action',{type:'cardPoints',amount:10})).ok,true);
  assert.equal((await call(host,'action',{type:'cardPoints',amount:10})).error,'No unawarded winner');
 }finally{sockets.forEach(s=>s.close());server.kill();fs.rmSync(dir,{recursive:true,force:true});}
});
