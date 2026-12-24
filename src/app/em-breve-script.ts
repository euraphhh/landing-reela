/**
 * Tela "onde a reela foi parar?": cobre o site inteiro até VOLTA_EM e sai sozinha.
 * O site é estático, então quem decide é o navegador: roda inline no <head>, antes da primeira
 * pintura. Na hora marcada a página recarrega e o site entra normalmente (com a entrada do hero).
 * O observer repõe a classe se o React refizer o <html> (acontece quando a hidratação falha).
 * Depois da data dá para apagar este arquivo, o uso no layout e o bloco .em-breve do globals.css.
 */
export const VOLTA_EM = "2027-01-06T20:00:00-03:00"; // 20h de Brasília
export const emBreveScript = `(function(){var f=${Date.parse(VOLTA_EM)};if(Date.now()>=f)return;var c=document.documentElement.classList,p=function(){if(!c.contains("em-breve"))c.add("em-breve")};p();new MutationObserver(p).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});setInterval(function(){if(Date.now()>=f)location.reload()},1000)})();`;
