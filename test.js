const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');
const {io}=require('socket.io-client');
test('compose image tag matches the application version',()=>{assert.match(fs.readFileSync('compose.yaml','utf8'),new RegExp(`image: game-night:${require('./package.json').version.replaceAll('.','\\.')}(?:\\s|$)`));});
test('players, market payouts and card turns survive live updates',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'game-night-'));const port=31876;
 const server=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port),DATA_DIR:dir,HOST_PIN:'test-pin',TRIVIA_COUNTDOWN_MS:'100',TRIVIA_RESULT_MS:'300'}});
 const sockets=[];const connect=()=>new Promise((resolve,reject)=>{let s=io(`http://127.0.0.1:${port}`,{reconnection:false});s.on('connect',()=>{sockets.push(s);resolve(s)});s.on('connect_error',reject)});
 const call=(s,event,data)=>new Promise(resolve=>s.emit(event,data,resolve));
 try{
  await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject)});
  const host=await connect(),a=await connect(),b=await connect();
  const version=await fetch(`http://127.0.0.1:${port}/version`);assert.equal((await version.json()).version,require('./package.json').version);assert.equal(version.headers.get('cache-control'),'no-store');
  assert.equal((await call(host,'auth','test-pin')).ok,true);
  const alice=await call(a,'join',{name:'Alice'}),bob=await call(b,'join',{name:'Bob'});assert.ok(alice.token&&bob.token);assert.notEqual(alice.token,bob.token);assert.notEqual(alice.id,bob.id);
  const reopened=await connect();const rejoined=await call(reopened,'join',{token:alice.token});assert.equal(rejoined.id,alice.id);
  assert.equal((await call(host,'action',{type:'market',question:'Who?',options:['A','B']})).ok,true);
  let state=JSON.parse(fs.readFileSync(path.join(dir,'event.json'))),market=state.markets[0];
  const received=new Promise(resolve=>host.once('state',resolve));
  assert.equal((await call(a,'bet',{id:market.id,token:alice.token,option:'A',amount:100})).ok,true);
  assert.equal((await received).markets[0].bets.length,1);
  assert.equal((await call(b,'bet',{id:market.id,token:bob.token,option:'B',amount:200})).ok,true);
  assert.equal((await call(host,'action',{type:'settleMarket',id:market.id,outcome:'A'})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.players.find(p=>p.name==='Alice').coins,1200);assert.equal(state.players.find(p=>p.name==='Bob').coins,800);
  assert.equal(state.markets[0].bets.find(b=>b.playerId===alice.id).payout,300);
  assert.equal(state.markets[0].bets.find(b=>b.playerId===bob.id).payout,0);
  assert.equal((await call(host,'action',{type:'market',question:'Timed?',options:['Yes','No'],durationSeconds:1})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));const timed=state.markets[0];assert.ok(timed.closesAt>Date.now());
  const closed=new Promise(resolve=>{const listen=s=>{if(s.markets.find(m=>m.id===timed.id)?.status==='closed'){host.off('state',listen);resolve(s)}};host.on('state',listen)});
  await closed;assert.match((await call(a,'bet',{id:timed.id,token:alice.token,option:'Yes',amount:1})).error,/closed/);
  assert.equal((await call(host,'action',{type:'settleMarket',id:timed.id,outcome:'Yes'})).ok,true);
  assert.ok((await call(host,'action',{type:'closeMarket',id:timed.id})).error);
  assert.equal((await call(host,'action',{type:'cards'})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'ready');assert.ok((await call(host,'action',{type:'cardResult',correct:true})).error);
  assert.equal((await call(host,'action',{type:'startGame'})).ok,true);await new Promise(resolve=>setTimeout(resolve,200));
  for(let i=0;i<4;i++)assert.equal((await call(host,'action',{type:'cardResult',correct:true})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'won');
  assert.equal((await call(host,'action',{type:'cardPoints',amount:10})).ok,true);
  assert.equal((await call(host,'action',{type:'cardPoints',amount:10})).error,'No unawarded winner');
  assert.equal((await call(host,'action',{type:'trivia'})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'ready');assert.equal(state.game.question,undefined);
  assert.equal((await call(host,'action',{type:'startTrivia'})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'countdown');assert.equal(state.game.question,undefined);
  await new Promise(resolve=>setTimeout(resolve,250));
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'question');assert.ok(state.game.question);
  let before=state.game.question,answer=state.game.accepted[0];assert.equal((await call(host,'action',{type:'revealTrivia'})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'skipped');assert.equal(state.game.revealedAnswer,answer);assert.deepEqual(Object.values(state.game.progress),[0,0]);
  await new Promise(resolve=>setTimeout(resolve,450));state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'question');assert.notEqual(state.game.question,before);assert.equal(state.game.revealedAnswer,undefined);
  assert.equal((await call(a,'answer',{token:alice.token,answer:state.game.accepted[0]})).correct,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'result');assert.ok(state.game.nextAt);assert.equal(state.game.revealedAnswer,state.game.accepted[0]);
  const c=await connect();await call(c,'join',{name:'Chris'});assert.equal((await call(host,'action',{type:'pricing',item:'Toaster',price:25})).ok,true);
  state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'ready');assert.ok((await call(c,'bid',{token:'invalid',bid:10})).error);
  assert.equal((await call(host,'action',{type:'startGame'})).ok,true);await new Promise(resolve=>setTimeout(resolve,200));state=JSON.parse(fs.readFileSync(path.join(dir,'event.json')));assert.equal(state.game.phase,'bidding');
 }finally{sockets.forEach(s=>s.close());server.kill();fs.rmSync(dir,{recursive:true,force:true});}
});

test('expired prediction closes after the server restarts',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'game-night-restart-')),port=31877;
 fs.writeFileSync(path.join(dir,'event.json'),JSON.stringify({players:[],game:null,message:'',history:[],markets:[{id:'expired',question:'Done?',options:['Yes','No'],status:'open',bets:[],closesAt:Date.now()-1000}]}));
 const server=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port),DATA_DIR:dir,HOST_PIN:'test-pin'}});let socket;
 try{await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject)});await new Promise(resolve=>setTimeout(resolve,100));socket=io(`http://127.0.0.1:${port}`,{reconnection:false});const state=await new Promise((resolve,reject)=>{socket.once('state',resolve);socket.once('connect_error',reject)});assert.equal(state.markets[0].status,'closed');}finally{socket?.close();server.kill();fs.rmSync(dir,{recursive:true,force:true});}
});
