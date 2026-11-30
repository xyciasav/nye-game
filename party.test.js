const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {io}=require('socket.io-client');
test('drop-in trivia, guest predictions, refunds, and photo controls',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'party-night-')),port=31878;
 const server=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port),DATA_DIR:dir,HOST_PIN:'test',CASUAL_QUESTION_MS:'800',CASUAL_RESULT_MS:'150'}}),sockets=[];
 const connect=()=>new Promise((resolve,reject)=>{const s=io(`http://127.0.0.1:${port}`,{reconnection:false});s.once('connect',()=>{sockets.push(s);resolve(s)});s.once('connect_error',reject)});
 const call=(s,event,data)=>new Promise(resolve=>s.emit(event,data,resolve));const saved=()=>JSON.parse(fs.readFileSync(path.join(dir,'event.json')));
 try{
  await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject)});
  const host=await connect(),a=await connect(),b=await connect();assert.equal((await call(host,'auth','test')).ok,true);
  assert.ok((await call(a,'action',{type:'showAnnouncement',text:'Hello',minutes:1})).error);
  assert.equal((await call(host,'action',{type:'showAnnouncement',text:'Welcome!',minutes:1})).ok,true);let initial=saved();assert.equal(initial.announcement.text,'Welcome!');assert.ok(initial.announcement.endsAt>Date.now()+59000);
  assert.ok((await call(host,'action',{type:'setMusic',url:'https://example.com/watch?v=abcdefghijk'})).error);assert.equal((await call(host,'action',{type:'setMusic',url:'https://music.youtube.com/playlist?list=PL1234567890'})).ok,true);initial=saved();assert.equal(initial.music.playlistId,'PL1234567890');assert.equal(initial.music.videoId,null);
  assert.equal((await call(host,'action',{type:'setMusic',url:'https://youtu.be/abcdefghijk'})).ok,true);initial=saved();assert.equal(initial.music.videoId,'abcdefghijk');assert.equal((await call(host,'action',{type:'stopMusic'})).ok,true);assert.equal(saved().music,null);assert.equal((await call(host,'action',{type:'clearAnnouncement'})).ok,true);assert.equal(saved().announcement,null);
  const alice=await call(a,'join',{name:'Alice'}),bob=await call(b,'join',{name:'Bob'});let state=saved();assert.equal(state.markets.filter(m=>m.partySuggestion).length,1);assert.match(state.markets[0].question,/Alice|Bob/);
  assert.ok((await call(a,'submitPrediction',{token:'bad',question:'Will it rain?'})).error);assert.equal((await call(a,'submitPrediction',{token:alice.token,question:'Will someone sing?'})).ok,true);
  state=saved();const m=state.markets[0];assert.equal(m.submittedBy,alice.id);assert.deepEqual(m.options,['Yes','No']);assert.equal((await call(b,'bet',{id:m.id,token:bob.token,option:'Yes',amount:50})).ok,true);assert.ok((await call(a,'action',{type:'removeMarket',id:m.id})).error);assert.equal((await call(host,'action',{type:'removeMarket',id:m.id})).ok,true);state=saved();assert.equal(state.players.find(p=>p.id===bob.id).coins,1000);assert.ok(!state.markets.some(x=>x.id===m.id));
  assert.ok((await call(a,'uploadPhoto',{token:alice.token,image:'data:image/jpeg;base64,YWJj'})).error);const jpg=fs.readFileSync('test-photo.jpg');assert.equal((await call(a,'uploadPhoto',{token:alice.token,image:'data:image/jpeg;base64,'+jpg.toString('base64')})).ok,true);state=saved();const photo=state.photos[0];assert.equal((await fetch(`http://127.0.0.1:${port}/photo/${photo.id}`)).status,200);assert.ok((await call(a,'action',{type:'removePhoto',id:photo.id})).error);assert.equal((await call(host,'action',{type:'removePhoto',id:photo.id})).ok,true);assert.equal((await fetch(`http://127.0.0.1:${port}/photo/${photo.id}`)).status,404);
  assert.equal((await call(host,'action',{type:'casualTrivia'})).ok,true);state=saved();const first=state.game.question,answer=state.game.accepted[0];assert.equal(state.game.phase,'question');assert.equal((await call(a,'casualAnswer',{token:alice.token,answer})).correct,true);assert.ok((await call(a,'casualAnswer',{token:alice.token,answer})).error);const late=await connect(),chris=await call(late,'join',{name:'Chris'});assert.equal((await call(late,'casualAnswer',{token:chris.token,answer})).correct,true);state=saved();assert.equal(state.players.find(p=>p.id===alice.id).points,1);assert.equal(state.players.find(p=>p.id===chris.id).points,1);
  assert.equal((await call(host,'action',{type:'skipCasual'})).ok,true);state=saved();assert.equal(state.game.revealedAnswer,answer);await new Promise(r=>setTimeout(r,250));state=saved();assert.equal(state.game.phase,'question');assert.notEqual(state.game.question,first);
  const second=state.game.question;await new Promise(r=>setTimeout(r,1000));state=saved();assert.equal(state.game.phase,'question');assert.notEqual(state.game.question,second);
  assert.equal((await call(host,'action',{type:'stopCasual'})).ok,true);assert.equal(saved().game,null);assert.ok((await call(host,'action',{type:'stopCasual'})).error);
  assert.equal((await call(a,'uploadPhoto',{token:alice.token,image:'data:image/jpeg;base64,'+jpg.toString('base64')})).ok,true);const oldPhoto=saved().photos[0];assert.equal((await call(host,'action',{type:'resetEvent'})).ok,true);assert.equal((await fetch(`http://127.0.0.1:${port}/photo/${oldPhoto.id}`)).status,404);
 }finally{sockets.forEach(s=>s.close());server.kill();fs.rmSync(dir,{recursive:true,force:true})}
});
