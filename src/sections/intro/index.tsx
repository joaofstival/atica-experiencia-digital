"use client";
/**
 * Intro de primeira visita — dono: S1.
 *
 * Uma faísca acende no escuro, ATIÇA é prensada, a cedilha pinga e a faísca vira a máscara
 * circular que revela o hero (já renderizado por baixo).
 *
 * É toda em CSS, ligada por um script antes da pintura: não espera a hidratação, dura
 * 1,6 s, é pulável (clique, tecla, scroll), não trava a rolagem e só aparece na primeira
 * visita da sessão, nunca com movimento reduzido. Estado em html[data-intro]: play → done, ou skip → skipped; depois o atributo sai.
 */
import { Logo } from "@/components/brand/Logo";
import { InlineScript } from "./InlineScript";
import styles from "./intro.module.css";

const script = `(function(){try{
var d=document.documentElement,k='atica-intro';
if(sessionStorage.getItem(k)||d.getAttribute('data-motion')==='reduce'||matchMedia('(prefers-reduced-motion: reduce)').matches||location.hash||scrollY>0)return;
sessionStorage.setItem(k,'1');
d.setAttribute('data-intro','play');
var ev=['pointerdown','keydown','wheel','touchstart'],t;
function off(){ev.forEach(function(e){removeEventListener(e,skip,true)})}
function set(v){d.setAttribute('data-intro',v)}
function clear(){d.removeAttribute('data-intro')}
function skip(){off();clearTimeout(t);set('skip');setTimeout(function(){set('skipped');setTimeout(clear,1400)},200)}
ev.forEach(function(e){addEventListener(e,skip,{capture:true,passive:true})});
t=setTimeout(function(){off();set('done');setTimeout(clear,1200)},1600);
}catch(e){}})();`;

export function Intro() {
  return (
    <>
      <div className={styles.intro} aria-hidden="true">
        <div className={styles.dark} />
        <span className={styles.spark} />
        <div className={styles.word}>
          <Logo decorative />
        </div>
      </div>
      <InlineScript html={script} />
    </>
  );
}
