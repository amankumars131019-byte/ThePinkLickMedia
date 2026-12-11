/**
 * One IntersectionObserver for every <Reveal> and in-view <TextReveal> on the page.
 *
 * Rendered as an inline script at the end of <body> so it runs as soon as the HTML is
 * parsed, before the JS bundles load and hydrate. Content that is already on screen
 * is shown at first paint without a transition (it shares the first paint with the
 * hero), which keeps LCP equal to FCP. Everything below the fold fades up on scroll. A MutationObserver picks up
 * elements added later (client navigation, filters). Each element is revealed once.
 */
const script = `(function(){
if(!('IntersectionObserver' in window)){document.documentElement.classList.remove('js');return}
var S='[data-reveal]:not(.is-revealed),[data-reveal-words]:not(.is-revealed)';
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-revealed');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
function scan(){document.querySelectorAll(S).forEach(function(el){io.observe(el)})}
var h=window.innerHeight;
document.querySelectorAll(S).forEach(function(el){var r=el.getBoundingClientRect();if(r.top<h&&r.bottom>0)el.classList.add('is-revealed','reveal-instant')});
scan();var f=0;
new MutationObserver(function(){cancelAnimationFrame(f);f=requestAnimationFrame(scan)}).observe(document.body,{childList:true,subtree:true});
})();`;

export function RevealObserver() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
