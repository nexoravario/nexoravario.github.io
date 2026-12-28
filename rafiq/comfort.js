/* Rafiq reading comfort: large text, high contrast, calm motion. Local only, no data leaves the device. */
(function(){
'use strict';
var KEY='rafiq-comfort';
var T={
ar:{btn:'راحة القراءة',title:'راحة القراءة',sub:'اختر واش يريّح عينيك. اختيارك يبقى في جهازك برك وما يتبعث لحتى واحد',large:'خط كبير',contrast:'تباين عالي',calm:'حركة هادئة',on:'مفعّل',off:'طافي'},
fr:{btn:'Confort de lecture',title:'Confort de lecture',sub:'Choisissez ce qui repose vos yeux. Votre choix reste sur votre appareil et n\u2019est envoyé à personne',large:'Texte agrandi',contrast:'Contraste élevé',calm:'Mouvements réduits',on:'activé',off:'désactivé'},
en:{btn:'Reading comfort',title:'Reading comfort',sub:'Choose what rests your eyes. Your choice stays on your device and is sent to no one',large:'Large text',contrast:'High contrast',calm:'Calm motion',on:'on',off:'off'}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{large:!!s.large,contrast:!!s.contrast,calm:!!s.calm}}catch(e){}return{large:false,contrast:false,calm:window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}}
var state=load();
function apply(){var h=document.documentElement;h.classList.toggle('rafiq-large',state.large);h.classList.toggle('rafiq-contrast',state.contrast);h.classList.toggle('rafiq-calm',state.calm)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
apply();
function render(){
 var t=T[lang()],actions=document.querySelector('.top-actions'),main=document.getElementById('main');
 if(!actions||!main)return;
 var btn=document.getElementById('comfortBtn');
 if(!btn){btn=document.createElement('button');btn.id='comfortBtn';btn.className='comfort-btn';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','comfortPanel');actions.appendChild(btn);
  btn.addEventListener('click',function(){var p=document.getElementById('comfortPanel');var open=p.hidden;p.hidden=!open;btn.setAttribute('aria-expanded',String(open));if(open){var f=p.querySelector('button');if(f)f.focus()}});}
 btn.textContent='Aa '+t.btn;
 var panel=document.getElementById('comfortPanel');
 if(!panel){panel=document.createElement('section');panel.id='comfortPanel';panel.className='comfort-panel';panel.hidden=true;main.parentNode.insertBefore(panel,main);}
 panel.innerHTML='<div class="comfort-card"><h2>'+t.title+'</h2><p>'+t.sub+'</p><div class="comfort-row">'
  +['large','contrast','calm'].map(function(k){return '<button type="button" class="comfort-toggle" data-comfort="'+k+'" aria-pressed="'+state[k]+'" aria-label="'+t[k]+': '+(state[k]?t.on:t.off)+'"><span>'+t[k]+'</span><span class="dot" aria-hidden="true"></span></button>'}).join('')
  +'</div></div>';
 panel.querySelectorAll('[data-comfort]').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-comfort');state[k]=!state[k];apply();save();var wasOpen=!panel.hidden;render();document.getElementById('comfortPanel').hidden=!wasOpen;var nb=document.querySelector('[data-comfort="'+k+'"]');if(nb)nb.focus()})});
}
function init(){render();document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
