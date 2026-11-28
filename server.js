const express = require('express');
const http = require('http');
const {Server} = require('socket.io');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {version} = require('./package.json');
const app = express(), server = http.createServer(app), io = new Server(server);
const dir = process.env.DATA_DIR || path.join(__dirname, 'data');
fs.mkdirSync(dir, {recursive:true});
const file = path.join(dir, 'event.json');
const initial = () => ({players:[], markets:[], game:null, message:'Welcome to game night!', history:[]});
let state = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : initial();
const pin = process.env.HOST_PIN || '1234';
const save = () => fs.writeFileSync(file, JSON.stringify(state));
const publicState = () => ({...state, appVersion:version, players:state.players.map(({token,...p})=>p), game:state.game ? {...state.game, answer:undefined, accepted:undefined, item:state.game.type==='pricing'&&['ready','countdown'].includes(state.game.phase)?undefined:state.game.item, bids:state.game.phase === 'revealed' ? state.game.bids : undefined, price:state.game.phase === 'revealed' ? state.game.price : undefined} : null});
const broadcast = () => { save(); io.emit('state', publicState()); };
const id = () => crypto.randomUUID();
const player = token => state.players.find(p=>p.token===token);
const host = s => s.data.host;
const shuffle = a => [...a].sort(()=>crypto.randomInt(3)-1);
const words = s => String(s||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g,'').trim().replace(/\s+/g,' ');
const questions = [
 ['What planet is known as the Red Planet?',['mars']],['What is the largest ocean?',['pacific','pacific ocean']],['How many sides does a hexagon have?',['six','6']],['What is the capital of France?',['paris']],['What animal is known as the king of the jungle?',['lion']],['What is H2O commonly called?',['water']],['What is the largest mammal?',['blue whale']],['Which planet is closest to the Sun?',['mercury']],['What is the capital of Japan?',['tokyo']],['How many days are in a leap year?',['366','three hundred sixty six']],['What gas do plants absorb?',['carbon dioxide','co2']],['What is the hardest natural substance?',['diamond']],['Which ocean borders California?',['pacific','pacific ocean']],['What is the tallest land animal?',['giraffe']],['How many colors are in a rainbow?',['7','seven']],['What is the smallest prime number?',['2','two']],['What bird is a symbol of the United States?',['eagle','bald eagle']],['What instrument has 88 keys?',['piano']],['What is the largest continent?',['asia']],['What is the capital of Italy?',['rome']],['What is the freezing point of water in Celsius?',['0','zero']],['What fruit is traditionally used in guacamole?',['avocado']],['What is the main ingredient in hummus?',['chickpeas','chickpea','garbanzo beans']],['What is the largest planet in our solar system?',['jupiter']],['What month has an extra day in a leap year?',['february']],['What is the capital of Canada?',['ottawa']],['What is the fastest land animal?',['cheetah']],['How many strings does a standard guitar have?',['6','six']],['What is the largest hot desert?',['sahara','sahara desert']],['What is the name of our galaxy?',['milky way','the milky way']],['Which metal has the chemical symbol Au?',['gold']],['Which country is home to the pyramids of Giza?',['egypt']],['What is the main language spoken in Brazil?',['portuguese']],['What animal has black and white stripes?',['zebra']],['How many minutes are in an hour?',['60','sixty']],['What is the capital of the United Kingdom?',['london']],['What do bees make?',['honey']],['Which planet has prominent rings?',['saturn']],['What is the opposite of north?',['south']],['What is the largest organ of the human body?',['skin']]
];
function editDistance(a,b){let row=Array.from({length:b.length+1},(_,i)=>i); for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next;}return row[b.length];}
function matches(a, accepted){a=words(a);return !!a && accepted.some(x=>{x=words(x);return a===x || (x.length>=5 && editDistance(a,x)<=1)});}
function nextQuestion(g){delete g.revealedAnswer;if(!g.pool.length){g.phase='out-of-questions';return;}let q=questions[g.pool.pop()];g.question=q[0];g.accepted=q[1];g.phase='question';}
function target(n){return n>5?1:n===5?2:n===4||n===3?3:5;}
function triviaRound(g){g.safe=[];g.progress=Object.fromEntries(g.active.map(x=>[x,0]));g.target=target(g.active.length);nextQuestion(g);}
function advanceTrivia(g){delete g.nextAt;if(g.active.length-g.safe.length===1){let out=g.active.find(x=>!g.safe.includes(x));g.eliminated.push(out);g.active=g.active.filter(x=>x!==out);if(g.active.length===1){g.phase='won';g.winner=g.active[0];}else triviaRound(g);}else nextQuestion(g);}
function scheduleTriviaAdvance(g){const deadline=g.nextAt;setTimeout(()=>{if(state.game!==g||!['result','skipped'].includes(g.phase)||g.nextAt!==deadline)return;if(g.phase==='skipped'){delete g.nextAt;nextQuestion(g);}else advanceTrivia(g);broadcast();},Math.max(0,deadline-Date.now())).unref();}
function finishGameCountdown(g){if(state.game!==g||g.phase!=='countdown')return;if(Date.now()<g.startsAt){setTimeout(()=>finishGameCountdown(g),g.startsAt-Date.now()).unref();return;}if(g.type==='trivia')triviaRound(g);else g.phase=g.type==='cards'?'playing':'bidding';delete g.startsAt;broadcast();}
if(state.game?.phase==='countdown'&&['trivia','cards','pricing'].includes(state.game.type)){let g=state.game;setTimeout(()=>finishGameCountdown(g),Math.max(0,g.startsAt-Date.now())).unref();}
if(state.game?.type==='trivia'&&['result','skipped'].includes(state.game.phase)&&state.game.nextAt)scheduleTriviaAdvance(state.game);
function scheduleMarketClose(m){if(m.status!=='open'||!Number.isFinite(m.closesAt))return;setTimeout(()=>{if(!state.markets.includes(m)||m.status!=='open')return;if(Date.now()<m.closesAt){scheduleMarketClose(m);return}m.status='closed';broadcast();},Math.min(2147483647,Math.max(0,m.closesAt-Date.now()))).unref();}
for(const m of state.markets)scheduleMarketClose(m);
function settle(m, outcome){if(m.status!=='open' && m.status!=='closed')throw Error('Market is already settled');if(!m.options.includes(outcome))throw Error('Invalid outcome');let win=m.bets.filter(b=>b.option===outcome), pot=m.bets.reduce((s,b)=>s+b.amount,0), total=win.reduce((s,b)=>s+b.amount,0);m.bets.forEach(b=>b.payout=0); if(!total){for(const b of m.bets){b.payout=b.amount;state.players.find(p=>p.id===b.playerId).coins+=b.amount;}m.result='No winning wagers — all wagers returned';}else{let paid=0;win.forEach((b,i)=>{let payout=i===win.length-1?pot-paid:Math.floor(pot*b.amount/total);paid+=payout;b.payout=payout;state.players.find(p=>p.id===b.playerId).coins+=payout;});m.result=outcome;}m.status='settled';m.outcome=outcome;}
app.get('/version',(req,res)=>res.set('Cache-Control','no-store').json({version}));
app.use(express.static(path.join(__dirname,'public'),{setHeaders:res=>res.setHeader('Cache-Control','no-store')}));
app.get('/qr',async(req,res)=>{let url=process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`;res.type('png').send(await QRCode.toBuffer(url));});
io.on('connection',socket=>{
 socket.emit('state',publicState());
 socket.on('join',(data,cb=()=>{})=>{try{let p=player(data.token);if(!p){let name=String(data.name||'').trim().slice(0,24);if(!name)throw Error('Enter your name');if(state.players.some(x=>x.name.toLowerCase()===name.toLowerCase()))throw Error('That name is already in use');p={id:id(),token:crypto.randomBytes(24).toString('hex'),name,avatar:String(data.avatar||'😀').slice(0,8),coins:1000,points:0};state.players.push(p);}socket.data.player=p.id;cb({token:p.token,id:p.id});broadcast();}catch(e){cb({error:e.message})}});
 socket.on('auth',(value,cb=()=>{})=>{socket.data.host=String(value)===pin;cb({ok:!!socket.data.host});});
 socket.on('action',(a,cb=()=>{})=>{try{if(!host(socket))throw Error('Host PIN required');let g=state.game,p;
 switch(a.type){
 case 'points':p=state.players.find(x=>x.id===a.playerId);if(!p||!Number.isSafeInteger(Number(a.amount)))throw Error('Invalid adjustment');p.points+=Number(a.amount);break;
 case 'coins':p=state.players.find(x=>x.id===a.playerId);if(!p||!Number.isSafeInteger(Number(a.amount))||p.coins+Number(a.amount)<0)throw Error('Invalid adjustment');p.coins+=Number(a.amount);break;
 case 'market': {let options=a.options.map(x=>String(x).trim()).filter(Boolean),seconds=a.durationSeconds==null||a.durationSeconds===''?0:Number(a.durationSeconds);if(!String(a.question||'').trim()||options.length<2||new Set(options).size!==options.length)throw Error('Enter a question and at least two different answers');if(!Number.isSafeInteger(seconds)||seconds<0||seconds>604800)throw Error('Timer must be between 1 second and 7 days');let market={id:id(),question:String(a.question).slice(0,160),options,status:'open',bets:[],closesAt:seconds?Date.now()+seconds*1000:null};state.markets.unshift(market);scheduleMarketClose(market);break;}
 case 'closeMarket':{let m=state.markets.find(x=>x.id===a.id);if(!m||m.status!=='open')throw Error('Market is not open');m.status='closed';break;}
 case 'settleMarket':settle(state.markets.find(x=>x.id===a.id),a.outcome);break;
 case 'cards': {if(state.players.length<2)throw Error('At least two players needed');let shuffled=shuffle(state.players.map(x=>x.id)), teams=[[],[]];shuffled.forEach((x,i)=>teams[i%2].push(x));state.game={type:'cards',teams,indices:[0,0],turn:0,cleared:0,phase:'ready',steal:false};break;}
 case 'cardResult':if(!g||g.type!=='cards'||g.phase!=='playing')throw Error('No card turn in progress');g.indices[g.turn]++;if(a.correct){g.cleared++;if(g.cleared===4){g.phase='won';g.winner=g.turn;}}else if(!g.steal){g.steal=true;g.turn=1-g.turn;}else{g.phase='no-winner';}break;
 case 'cardPoints':if(!g||g.type!=='cards'||g.phase!=='won'||g.awarded)throw Error('No unawarded winner');if(!Number.isSafeInteger(Number(a.amount)))throw Error('Invalid points');g.teams[g.winner].forEach(x=>state.players.find(p=>p.id===x).points+=Number(a.amount));g.awarded=true;break;
 case 'trivia':if(state.players.length<2)throw Error('At least two players needed');state.game={type:'trivia',active:state.players.map(p=>p.id),eliminated:[],pool:shuffle(questions.map((_,i)=>i)),phase:'ready'};break;
 case 'startTrivia':case 'startGame':if(!g||!['trivia','cards','pricing'].includes(g.type)||g.phase!=='ready')throw Error('Game is not ready to start');g.phase='countdown';g.startsAt=Date.now()+Math.max(0,Number(process.env.TRIVIA_COUNTDOWN_MS||15000));setTimeout(()=>finishGameCountdown(g),g.startsAt-Date.now()).unref();break;
 case 'revealTrivia':if(!g||g.type!=='trivia'||g.phase!=='question')throw Error('No trivia question to reveal');g.revealedAnswer=g.accepted[0];g.phase='skipped';g.nextAt=Date.now()+Number(process.env.TRIVIA_RESULT_MS||5000);scheduleTriviaAdvance(g);break;
 case 'nextTrivia':if(!g||g.type!=='trivia'||g.phase!=='result')throw Error('No result to advance');advanceTrivia(g);break;
 case 'pricing': {if(state.players.length<3)throw Error('At least three players needed');let price=Number(a.price);if(!a.item||!Number.isFinite(price)||price<=0)throw Error('Enter an item and price');state.game={type:'pricing',item:String(a.item).slice(0,150),price,contestants:shuffle(state.players.map(p=>p.id)).slice(0,3),bids:{},phase:'ready'};break;}
 case 'revealPricing':if(!g||g.type!=='pricing'||g.phase!=='bidding'||Object.keys(g.bids).length!==3)throw Error('Waiting for three bids');g.phase='revealed';{let eligible=Object.entries(g.bids).filter(([,v])=>v<=g.price);let best=Math.max(...eligible.map(([,v])=>v));g.winners=eligible.filter(([,v])=>v===best).map(([k])=>k);}break;
 case 'rebid':if(!g||g.type!=='pricing'||g.phase!=='revealed'||g.winners.length)throw Error('Rebid only when everyone went over');g.bids={};g.phase='bidding';break;
 case 'pricingPoints':if(!g||g.type!=='pricing'||g.phase!=='revealed'||g.awarded)throw Error('No unawarded result');if(!Number.isSafeInteger(Number(a.amount)))throw Error('Invalid points');g.winners.forEach(x=>state.players.find(p=>p.id===x).points+=Number(a.amount));g.awarded=true;break;
 case 'message':state.message=String(a.message).slice(0,200);state.game=null;break;
 case 'resetEvent':state=initial();save();io.emit('eventReset');break;
 default:throw Error('Unknown action');}
 broadcast();cb({ok:true});}catch(e){cb({error:e.message})}});
 socket.on('bet',(a,cb=()=>{})=>{try{let p=player(a.token),m=state.markets.find(x=>x.id===a.id),n=Number(a.amount);if(m&&m.status==='open'&&m.closesAt&&Date.now()>=m.closesAt){m.status='closed';broadcast();}if(!p||!m||m.status!=='open'||!m.options.includes(a.option)||!Number.isSafeInteger(n)||n<=0||n>p.coins)throw Error('Betting is closed or the wager is invalid');p.coins-=n;m.bets.push({playerId:p.id,option:a.option,amount:n});broadcast();cb({ok:true});}catch(e){cb({error:e.message})}});
 socket.on('answer',(a,cb=()=>{})=>{try{let p=player(a.token),g=state.game;if(!p||!g||g.type!=='trivia'||g.phase!=='question'||!g.active.includes(p.id)||g.safe.includes(p.id))throw Error('You cannot answer right now');if(matches(a.answer,g.accepted)){g.progress[p.id]++;g.lastCorrect=p.id;g.revealedAnswer=g.accepted[0];g.phase='result';if(g.progress[p.id]>=g.target)g.safe.push(p.id);g.nextAt=Date.now()+Number(process.env.TRIVIA_RESULT_MS||5000);scheduleTriviaAdvance(g);broadcast();cb({correct:true});}else cb({correct:false});}catch(e){cb({error:e.message})}});
 socket.on('bid',(a,cb=()=>{})=>{try{let p=player(a.token),g=state.game,n=Number(a.bid);if(!p||!g||g.type!=='pricing'||g.phase!=='bidding'||!g.contestants.includes(p.id)||g.bids[p.id]!==undefined||!Number.isFinite(n)||n<=0)throw Error('Cannot submit that bid');g.bids[p.id]=Math.round(n*100)/100;broadcast();cb({ok:true});}catch(e){cb({error:e.message})}});
});
server.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('Game night listening on port '+(process.env.PORT||3000)));
