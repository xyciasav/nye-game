const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM}=require('jsdom');

test('player can submit a trivia answer and pricing bid from the actual forms',()=>{
 const dom=new JSDOM('<main id="app"></main>',{url:'http://localhost/',runScripts:'dangerously'});
 const handlers={},sent=[];
 dom.window.localStorage.setItem('gn-token','token');
 dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,callback)=>{sent.push({event,data});if(event==='join')callback({id:'alice'});else if(callback)callback({ok:true,correct:true});}});
 dom.window.eval(fs.readFileSync('public/app.js','utf8'));
 const base={players:[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}],markets:[],message:''};
 handlers.state({...base,game:null});handlers.connect();
 handlers.state({...base,game:{type:'trivia',phase:'question',question:'What animal has black and white stripes?',questionId:'q1',choices:[{id:'A',text:'zebra'},{id:'B',text:'lion'},{id:'C',text:'tiger'},{id:'D',text:'fox'},{id:'E',text:'horse'}],attempted:[],active:['alice'],safe:[],progress:{alice:0},target:1}});
 dom.window.document.querySelector('[data-choice="A"]').click();
 assert.equal(sent.find(x=>x.event==='answer').data.choice,'A');assert.equal(sent.find(x=>x.event==='answer').data.questionId,'q1');
 handlers.state({...base,game:{type:'pricing',phase:'bidding',item:'Toaster',contestants:['alice']}});
 let form=dom.window.document.querySelector('form');form.elements.bid.value='25';form.requestSubmit();
 assert.equal(sent.find(x=>x.event==='bid').data.bid,'25');
 dom.window.close();
});

test('wager preview reflects the proposed bet and survives live market updates',()=>{
 const dom=new JSDOM('<body data-view="market"><main id="app"></main></body>',{url:'http://localhost/',runScripts:'dangerously'});
 const handlers={};dom.window.localStorage.setItem('gn-token','token');
 dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,callback)=>{if(event==='join')callback({id:'alice'});}});
 dom.window.eval(fs.readFileSync('public/app.js','utf8'));
 const base={players:[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}],game:null,message:'',markets:[{id:'m1',question:'Will it happen?',status:'open',options:['Yes','No'],bets:[{option:'Yes',amount:900},{option:'No',amount:100}]}]};
 handlers.state(base);handlers.connect();
 handlers.state({...base,appVersion:'0.2.0'});assert.match(dom.window.document.querySelector('.app-version').textContent,/0\.2\.0/);
 let form=dom.window.document.querySelector('form[data-market]');form.querySelector('[data-choice="1"]').click();assert.equal(form.elements.option.value,'No');assert.equal(form.querySelector('[data-choice="1"]').getAttribute('aria-pressed'),'true');form.elements.amount.value='100';form.elements.amount.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
 assert.match(form.querySelector('[data-preview]').textContent,/550 coins/);
 base.markets[0].bets.push({option:'Yes',amount:100});handlers.state(base);
 form=dom.window.document.querySelector('form[data-market]');assert.equal(form.elements.option.value,'No');assert.equal(form.querySelector('[data-choice="1"]').getAttribute('aria-pressed'),'true');assert.equal(form.elements.amount.value,'100');assert.match(form.querySelector('[data-preview]').textContent,/600 coins/);
 dom.window.close();
});

test('TV shows American odds and updates from incoming market state',()=>{
 const dom=new JSDOM('<body data-view="tv"><main id="app"></main></body>',{url:'http://localhost/',runScripts:'dangerously'});
 const handlers={};dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:()=>{}});
 dom.window.eval(fs.readFileSync('public/app.js','utf8'));
 const base={players:[],game:null,message:'Hello',markets:[{id:'m1',question:'Will it happen?',status:'open',options:['Yes','No'],bets:[{option:'Yes',amount:900},{option:'No',amount:100}]}]};
 handlers.state(base);assert.match(dom.window.document.body.textContent,/Hello/);assert.match(dom.window.document.body.textContent,/Prediction market/);assert.match(dom.window.document.body.textContent,/Yes90%−900/);assert.match(dom.window.document.body.textContent,/No10%\+900/);
 base.markets[0].bets.push({option:'No',amount:800});handlers.state(base);assert.match(dom.window.document.body.textContent,/Yes50%\+100/);assert.match(dom.window.document.body.textContent,/No50%\+100/);
 base.players=[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}];base.markets[0].status='closed';handlers.state(base);assert.match(dom.window.document.body.textContent,/Waiting for the result/);
 base.markets[0].status='settled';base.markets[0].outcome='No';base.markets[0].result='No';base.markets[0].bets=[{playerId:'alice',option:'No',amount:100,payout:300},{playerId:'alice',option:'No',amount:50,payout:150}];handlers.state(base);assert.equal(dom.window.document.querySelector('[data-history]'),null);assert.doesNotMatch(dom.window.document.body.textContent,/Will it happen/);
 dom.window.close();
});

test('past predictions remain available on the player market page',()=>{
 const dom=new JSDOM('<body data-view="market"><main id="app"></main></body>',{url:'http://localhost/market.html',runScripts:'dangerously'}),handlers={};dom.window.localStorage.setItem('gn-token','token');dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{if(event==='join')cb({id:'alice'})}});dom.window.eval(fs.readFileSync('public/app.js','utf8'));const base={players:[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}],game:null,message:'',markets:[{id:'m1',question:'Will it happen?',status:'settled',outcome:'No',result:'No',options:['Yes','No'],bets:[{playerId:'alice',option:'No',amount:100,payout:300}]}]};handlers.state(base);handlers.connect();const details=dom.window.document.querySelector('details[data-settled]');assert.equal(details.open,false);assert.match(details.querySelector('summary').textContent,/Answer: No/);details.open=true;handlers.state(base);assert.equal(dom.window.document.querySelector('details[data-settled]').open,true);assert.match(dom.window.document.body.textContent,/Alice · 300 coins returned/);dom.window.close();
});

test('host can create a prediction with an optional timer',()=>{
 const dom=new JSDOM('<body data-view="host"><main id="app"></main></body>',{url:'http://localhost/',runScripts:'dangerously'});
 const handlers={},sent=[];dom.window.sessionStorage.setItem('gn-pin','1234');
 dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,callback)=>{sent.push({event,data});if(event==='auth')callback({ok:true});else if(callback)callback({ok:true});}});
 dom.window.eval(fs.readFileSync('public/app.js','utf8'));handlers.state({players:[],markets:[],game:null,message:''});handlers.connect();
 const form=[...dom.window.document.querySelectorAll('form')].find(f=>f.elements.duration);form.elements.question.value='Will it happen?';form.elements.duration.value='2';form.requestSubmit();
 const action=sent.find(x=>x.event==='action').data;assert.equal(action.type,'market');assert.equal(action.durationSeconds,120);assert.deepEqual(Array.from(action.options),['Yes',' No']);dom.window.close();
});

test('host has a separate games section',()=>{
 const dom=new JSDOM('<body data-view="host"><main id="app"></main></body>',{url:'http://localhost/host.html?section=games',runScripts:'dangerously'}),handlers={};dom.window.sessionStorage.setItem('gn-pin','1234');
 dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{if(event==='auth')cb({ok:true})}});dom.window.eval(fs.readFileSync('public/app.js','utf8'));handlers.state({players:[],markets:[],game:null,message:''});handlers.connect();
 assert.match(dom.window.document.body.textContent,/Start a game/);assert.match(dom.window.document.body.textContent,/Race to safety/);assert.doesNotMatch(dom.window.document.body.textContent,/New prediction/);dom.window.close();
});

test('reset returns a connected player to the join screen',()=>{
 const dom=new JSDOM('<main id="app"></main>',{url:'http://localhost/',runScripts:'dangerously'}),handlers={};
 dom.window.localStorage.setItem('gn-token','old-token');dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{if(event==='join')cb({id:'alice'})}});
 dom.window.eval(fs.readFileSync('public/app.js','utf8'));handlers.state({players:[{id:'alice',name:'Alice',avatar:'😀',points:3,coins:1000}],markets:[],game:null,message:''});handlers.connect();assert.match(dom.window.document.body.textContent,/Welcome back/);
 handlers.eventReset();assert.equal(dom.window.localStorage.getItem('gn-token'),null);assert.match(dom.window.document.body.textContent,/Join game night/);dom.window.close();
});

test('player can place a wager on an automatic prediction',()=>{
 const dom=new JSDOM('<body data-view="market"><main id="app"></main></body>',{url:'http://localhost/',runScripts:'dangerously'}),handlers={},sent=[];
 dom.window.localStorage.setItem('gn-token','token');dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{sent.push({event,data});if(event==='join')cb({id:'alice'});else if(cb)cb({ok:true})}});
 dom.window.eval(fs.readFileSync('public/app.js','utf8'));handlers.state({players:[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}],game:null,message:'',markets:[{id:'auto',automatic:true,question:'Who wins?',status:'open',options:['Alice','Bob'],bets:[]}]});handlers.connect();
 const form=dom.window.document.querySelector('form[data-market]');form.querySelector('[data-choice="1"]').click();form.elements.amount.value='50';form.requestSubmit();const bet=sent.find(x=>x.event==='bet');assert.equal(bet.data.id,'auto');assert.equal(bet.data.option,'Bob');assert.equal(bet.data.amount,'50');dom.window.close();
});

test('drop-in trivia presents five choices and confirms an answer',()=>{
 const dom=new JSDOM('<main id="app"></main>',{url:'http://localhost/',runScripts:'dangerously'}),handlers={},sent=[];dom.window.localStorage.setItem('gn-token','token');dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{sent.push({event,data});if(event==='join')cb({id:'alice'});else if(cb)cb({correct:true})}});
 dom.window.eval(fs.readFileSync('public/app.js','utf8'));const base={players:[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}],markets:[],photos:[],message:'',game:{type:'casual',phase:'question',question:'Which planet?',questionId:'q1',choices:['A','B','C','D','E'].map(id=>({id,text:id})),attempted:[],answered:[],questionEndsAt:Date.now()+30000}};handlers.state(base);handlers.connect();assert.equal(dom.window.document.querySelectorAll('button.trivia-choice').length,5);dom.window.document.querySelector('[data-choice="C"]').click();assert.equal(sent.find(x=>x.event==='casualAnswer').data.choice,'C');assert.match(dom.window.document.body.textContent,/10 coins/);dom.window.close();
});

test('TV shows latest six photos, a safe message and persistent music player',()=>{
 const dom=new JSDOM('<body data-view="tv"><main id="app"></main></body>',{url:'http://localhost/tv.html',runScripts:'dangerously'}),handlers={};dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:()=>{}});dom.window.eval(fs.readFileSync('public/app.js','utf8'));
 const photos=Array.from({length:7},(_,i)=>({id:`photo${i}`,playerId:'alice'}));const base={players:[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}],markets:[],photos,game:null,message:'Welcome',joinUrl:'http://192.168.1.231:38651',announcement:{text:'<script>bad</script>',endsAt:Date.now()+60000},music:{id:'track1',videoId:'abcdefghijk',playlistId:null}};
 handlers.state(base);const frame=dom.window.document.querySelector('.music-panel iframe');assert.ok(frame);assert.match(frame.src,/youtube\.com\/embed\/abcdefghijk/);assert.equal(dom.window.document.querySelectorAll('.tv-photo-grid img').length,6);assert.equal(dom.window.document.querySelector('.tv-photo-grid img').getAttribute('src'),'/photo/photo6');assert.ok(!dom.window.document.querySelector('img[src="/photo/photo0"]'));assert.equal(dom.window.document.querySelector('.tv-announcement h2').textContent,'<script>bad</script>');assert.doesNotMatch(dom.window.document.body.textContent,/192\.168\.1\.231/);assert.equal(dom.window.document.querySelector('[data-history]'),null);
 handlers.state({...base,players:[...base.players],tvLayout:'broadcast'});assert.equal(dom.window.document.querySelector('.music-panel iframe'),frame);assert.ok(dom.window.document.body.classList.contains('layout-broadcast'));handlers.state({...base,tvLayout:'broadcast',photos:[...photos,{id:'photo7',playerId:'alice'}]});assert.ok(dom.window.document.body.classList.contains('layout-photos'));assert.equal(dom.window.document.querySelector('.music-panel iframe'),frame);handlers.state({...base,tvLayout:'video'});assert.equal(dom.window.document.querySelector('.music-panel iframe'),frame);assert.ok(dom.window.document.body.classList.contains('layout-video'));assert.ok(!dom.window.document.body.classList.contains('layout-broadcast'));handlers.state({...base,tvLayout:'video',music:null});assert.equal(dom.window.document.querySelector('.music-panel iframe'),null);assert.ok(dom.window.document.body.classList.contains('layout-video'));assert.match(dom.window.document.querySelector('.tv-video-placeholder').textContent,/YouTube/);dom.window.close();
});

test('host overview can toggle drop-in trivia',()=>{
 const dom=new JSDOM('<body data-view="host"><main id="app"></main></body>',{url:'http://localhost/host.html',runScripts:'dangerously'}),handlers={},sent=[];dom.window.sessionStorage.setItem('gn-pin','1234');dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{sent.push({event,data});if(event==='auth')cb({ok:true});else if(cb)cb({ok:true})}});dom.window.eval(fs.readFileSync('public/app.js','utf8'));const base={players:[],markets:[],photos:[],game:null,message:'Welcome'};handlers.state(base);handlers.connect();[...dom.window.document.querySelectorAll('button')].find(b=>b.textContent==='Turn trivia on').click();assert.equal(sent.find(x=>x.event==='action').data.type,'casualTrivia');handlers.state({...base,game:{type:'casual',phase:'question',question:'Planet?',answered:[],questionEndsAt:Date.now()+30000}});[...dom.window.document.querySelectorAll('button')].find(b=>b.textContent==='Turn trivia off').click();assert.equal(sent.filter(x=>x.event==='action').at(-1).data.type,'stopCasual');dom.window.close();
});

test('host can switch TV layouts',()=>{
 const dom=new JSDOM('<body data-view="host"><main id="app"></main></body>',{url:'http://localhost/host.html',runScripts:'dangerously'}),handlers={},sent=[];dom.window.sessionStorage.setItem('gn-pin','1234');dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{sent.push({event,data});if(event==='auth')cb({ok:true});else if(cb)cb({ok:true})}});dom.window.eval(fs.readFileSync('public/app.js','utf8'));handlers.state({players:[],markets:[],photos:[],game:null,message:'Welcome',tvLayout:'classic'});handlers.connect();const buttons=[...dom.window.document.querySelectorAll('.tv-layout-controls button')];assert.deepEqual(buttons.map(b=>b.textContent),['Classic','Video + party','Mostly video','Photos + video']);buttons[1].click();assert.equal(sent.find(x=>x.event==='action').data.layout,'broadcast');dom.window.close();
});

test('host can submit a TV message and music link without losing drafts on updates',()=>{
 const dom=new JSDOM('<body data-view="host"><main id="app"></main></body>',{url:'http://localhost/host.html',runScripts:'dangerously'}),handlers={},sent=[];dom.window.sessionStorage.setItem('gn-pin','1234');dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{sent.push({event,data});if(event==='auth')cb({ok:true});else if(cb)cb({ok:true})}});dom.window.eval(fs.readFileSync('public/app.js','utf8'));const base={players:[],markets:[],photos:[],game:null,message:'Welcome'};handlers.state(base);handlers.connect();
 let message=dom.window.document.querySelector('form[data-draft="announcement"]');message.elements.text.value='Happy New Year!';message.elements.minutes.value='5';let music=dom.window.document.querySelector('form[data-draft="feed-0"]');music.elements.url.value='https://youtu.be/abcdefghijk';music.elements.label.value='NYC';handlers.state({...base});message=dom.window.document.querySelector('form[data-draft="announcement"]');music=dom.window.document.querySelector('form[data-draft="feed-0"]');assert.equal(message.elements.text.value,'Happy New Year!');assert.equal(music.elements.url.value,'https://youtu.be/abcdefghijk');message.requestSubmit();music.requestSubmit();const actions=sent.filter(x=>x.event==='action').map(x=>x.data);assert.deepEqual(actions.map(x=>x.type),['showAnnouncement','setFeed']);assert.equal(actions[0].minutes,'5');assert.equal(actions[1].url,'https://youtu.be/abcdefghijk');assert.equal(actions[1].slot,0);assert.equal(actions[1].label,'NYC');dom.window.close();
});

test('YouTube autoplay is requested only after the player is visible',()=>{
 const dom=new JSDOM('<body data-view="tv"><main id="app"></main></body>',{url:'http://localhost/tv.html',runScripts:'dangerously'}),handlers={},observers=[];dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:()=>{}});dom.window.IntersectionObserver=class{constructor(callback){this.callback=callback;observers.push(this)}observe(){}disconnect(){this.disconnected=true}};dom.window.eval(fs.readFileSync('public/app.js','utf8'));const base={players:[],markets:[],photos:[],game:null,message:'Welcome',tvLayout:'broadcast',music:{id:'track1',videoId:'abcdefghijk'}};handlers.state(base);const frame=dom.window.document.querySelector('.music-panel iframe');assert.equal(frame.hasAttribute('src'),false);observers[0].callback([{isIntersecting:true,intersectionRatio:0.4}]);assert.equal(frame.hasAttribute('src'),false);observers[0].callback([{isIntersecting:true,intersectionRatio:1}]);assert.match(frame.src,/autoplay=1/);assert.equal(observers[0].disconnected,true);handlers.state({...base,tvLayout:'video'});assert.equal(dom.window.document.querySelector('.music-panel iframe'),frame);dom.window.close();
});

test('choosing a photo uploads it without a second confirmation',async()=>{
 const dom=new JSDOM('<main id="app"></main>',{url:'http://localhost/',runScripts:'dangerously'}),handlers={},sent=[];dom.window.localStorage.setItem('gn-token','token');dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:(event,data,cb)=>{sent.push({event,data});if(event==='join')cb({id:'alice'});else if(cb)cb({ok:true})}});dom.window.URL.createObjectURL=()=> 'blob:sample';dom.window.URL.revokeObjectURL=()=>{};dom.window.Image=class{constructor(){this.naturalWidth=100;this.naturalHeight=100}set src(value){queueMicrotask(()=>this.onload())}};dom.window.HTMLCanvasElement.prototype.getContext=()=>({drawImage(){}});dom.window.HTMLCanvasElement.prototype.toDataURL=()=> 'data:image/jpeg;base64,/9j/2Q==';dom.window.eval(fs.readFileSync('public/app.js','utf8'));handlers.state({players:[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}],markets:[],photos:[],game:null,message:'Welcome'});handlers.connect();const input=dom.window.document.querySelector('input[type=file]');assert.match(input.parentElement.textContent,/Upload photo/);Object.defineProperty(input,'files',{value:[new dom.window.File(['data'],'photo.jpg',{type:'image/jpeg'})]});input.dispatchEvent(new dom.window.Event('change',{bubbles:true}));await new Promise(resolve=>setTimeout(resolve,0));assert.equal(sent.filter(x=>x.event==='uploadPhoto').length,1);dom.window.close();
});

test('TV compatibility bundle renders live state',()=>{
 const dom=new JSDOM('<body data-view="tv"><main id="app"><p id="tv-loading">Connecting</p></main></body>',{url:'http://localhost/tv.html',runScripts:'dangerously'}),handlers={};
 dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:()=>{}});
 Object.defineProperty(dom.window,'name',{configurable:true,get:()=>'',set:()=>{}});
 dom.window.eval(fs.readFileSync('public/tv-polyfills.js','utf8'));
 dom.window.eval(fs.readFileSync('public/tv-app.js','utf8'));
 handlers.state({players:[{id:'alice',name:'Alice',avatar:'😀',points:0,coins:1000}],markets:[],photos:[{id:'photo1',playerId:'alice'}],game:null,message:'Welcome to game night!',tvLayout:'broadcast',music:null});
 assert.equal(dom.window.gameNightTvConnected,true);
 assert.equal(dom.window.document.querySelector('.tv-photo-grid img').getAttribute('src'),'/photo/photo1');
 assert.match(dom.window.document.querySelector('.tv-photo-grid figcaption').textContent,/Alice/);
 assert.match(dom.window.document.querySelector('#app').textContent,/Welcome to game night/);
 assert.equal(dom.window.document.querySelector('#tv-loading'),null);
 dom.window.close();
});


test('TV layout selections work with missing content and cancel a photo spotlight',()=>{
 const dom=new JSDOM('<body data-view="tv"><main id="app"></main></body>',{url:'http://localhost/tv.html',runScripts:'dangerously'}),handlers={};
 dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:()=>{}});dom.window.eval(fs.readFileSync('public/tv-app.js','utf8'));
 const base={players:[],markets:[],photos:[],game:null,message:'Welcome',music:null,tvLayout:'broadcast',tvLayoutRevision:'one'};
 handlers.state(base);assert.ok(dom.window.document.body.classList.contains('layout-broadcast'));assert.match(dom.window.document.querySelector('.tv-video-placeholder').textContent,/YouTube/);
 handlers.state({...base,tvLayout:'photos',tvLayoutRevision:'two'});assert.ok(dom.window.document.body.classList.contains('layout-photos'));assert.match(dom.window.document.querySelector('.tv-photo-placeholder').textContent,/photos/);
 handlers.state({...base,tvLayoutRevision:'three'});handlers.state({...base,tvLayoutRevision:'three',photos:[{id:'photo1',playerId:'unknown'}]});assert.ok(dom.window.document.body.classList.contains('layout-photos'));
 handlers.state({...base,tvLayoutRevision:'four',photos:[{id:'photo1',playerId:'unknown'}]});assert.ok(dom.window.document.body.classList.contains('layout-broadcast'));assert.ok(!dom.window.document.body.classList.contains('layout-photos'));
 handlers.state({...base,tvLayout:'video',tvLayoutRevision:'five'});assert.ok(dom.window.document.body.classList.contains('layout-video'));dom.window.close();
});


test('TV requests autoplay without IntersectionObserver and reports YouTube playback problems',async()=>{
 const dom=new JSDOM('<body data-view="tv"><main id="app"></main></body>',{url:'http://localhost/tv.html',runScripts:'dangerously'}),handlers={};let events;
 dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:()=>{}});dom.window.YT={Player:function(frame,options){events=options.events}};
 dom.window.eval(fs.readFileSync('public/tv-app.js','utf8'));handlers.state({players:[],markets:[],photos:[],game:null,message:'Welcome',tvLayout:'broadcast',music:{id:'track1',videoId:'abcdefghijk'}});
 const frame=dom.window.document.querySelector('.music-panel iframe');assert.match(frame.src,/autoplay=1/);assert.match(frame.src,/enablejsapi=1/);frame.dispatchEvent(new dom.window.Event('load'));await new Promise(resolve=>setTimeout(resolve,0));
 const status=dom.window.document.querySelector('.tv-video-status');events.onAutoplayBlocked();assert.match(status.textContent,/Autoplay was blocked/);assert.equal(status.hidden,false);events.onStateChange({data:1});assert.equal(status.hidden,true);events.onError({data:150});assert.match(status.textContent,/cannot be embedded/);assert.equal(status.hidden,false);dom.window.close();
});

test('playlist-only YouTube links use the documented playlist embed URL',()=>{
 const dom=new JSDOM('<body data-view="tv"><main id="app"></main></body>',{url:'http://localhost/tv.html',runScripts:'dangerously'}),handlers={};
 dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:()=>{}});dom.window.eval(fs.readFileSync('public/tv-app.js','utf8'));handlers.state({players:[],markets:[],photos:[],game:null,message:'Welcome',tvLayout:'broadcast',music:{id:'playlist',videoId:null,playlistId:'PL1234567890'}});
 const url=new URL(dom.window.document.querySelector('.music-panel iframe').src);assert.equal(url.pathname,'/embed');assert.equal(url.searchParams.get('listType'),'playlist');assert.equal(url.searchParams.get('list'),'PL1234567890');assert.equal(url.searchParams.get('autoplay'),'1');dom.window.close();
});


test('TV fades between selected feeds and keeps a single player',async()=>{
 const dom=new JSDOM('<body data-view="tv"><main id="app"></main></body>',{url:'http://localhost/tv.html',runScripts:'dangerously'}),handlers={};dom.window.io=()=>({on:(event,fn)=>handlers[event]=fn,emit:()=>{}});dom.window.eval(fs.readFileSync('public/tv-app.js','utf8'));
 const base={players:[],markets:[],photos:[],game:null,message:'Welcome',tvLayout:'broadcast',music:{id:'feed-a',videoId:'abcdefghijk'}};handlers.state(base);const panel=dom.window.document.querySelector('.music-panel'),first=panel.querySelector('iframe');assert.match(first.src,/abcdefghijk/);
 handlers.state({...base,music:{id:'feed-b',videoId:'lmnopqrstuv'}});assert.ok(panel.classList.contains('feed-switching'));assert.equal(panel.querySelector('iframe'),first);await new Promise(resolve=>setTimeout(resolve,420));assert.equal(panel.querySelectorAll('iframe').length,1);assert.match(panel.querySelector('iframe').src,/lmnopqrstuv/);assert.ok(!panel.classList.contains('feed-switching'));dom.window.close();
});
