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
 handlers.state({...base,game:{type:'trivia',phase:'question',question:'What animal has black and white stripes?',active:['alice'],safe:[],progress:{alice:0},target:1}});
 let form=dom.window.document.querySelector('form');form.elements.answer.value='zebra';form.requestSubmit();
 assert.equal(sent.find(x=>x.event==='answer').data.answer,'zebra');
 handlers.state({...base,game:{type:'pricing',phase:'bidding',item:'Toaster',contestants:['alice']}});
 form=dom.window.document.querySelector('form');form.elements.bid.value='25';form.requestSubmit();
 assert.equal(sent.find(x=>x.event==='bid').data.bid,'25');
 dom.window.close();
});
