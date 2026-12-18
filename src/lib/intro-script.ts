/**
 * Script que roda de forma síncrona no parse do HTML, antes da primeira pintura:
 * decide se o overlay de entrada (IntroBlinds) toca — primeira visita da sessão e sem
 * prefers-reduced-motion — e marca <html data-intro="play|skip">.
 * Sem isso, o servidor não sabe se é a primeira visita e a Hero piscaria antes do overlay.
 * Fica fora do componente "use client" para poder ser importado no layout (Server Component).
 */
export const INTRO_SCRIPT = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("intro-played")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="skip"}else{d.dataset.intro="play";sessionStorage.setItem("intro-played","1")}}catch(e){d.dataset.intro="skip"}})()`;
