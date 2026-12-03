import { watchMaterial } from './lifecycle.js';
import { createGlass } from './glass.js';
import { createLiquidLogo } from './liquid-logo.js';

// The semantic page is complete before this optional module runs.
if ('IntersectionObserver' in window && 'ResizeObserver' in window && 'WebGLRenderingContext' in window) {
  const controllers=[];
  const button=document.getElementById('hero-cta'),logo=document.querySelector('.footer-logo'),footer=document.querySelector('.footer');
  if(button?.classList.contains('glass-cta')) controllers.push(watchMaterial(button,()=>createGlass(button)));
  if(logo) controllers.push(watchMaterial(logo,()=>createLiquidLogo(logo)));
  if(footer && document.getElementById('footer-ambient')) controllers.push(watchMaterial(footer,async()=>{
    const { mountGradient }=await import('./footer-gradient.jsx');
    return mountGradient(document.getElementById('footer-ambient'));
  }));
  window.addEventListener('pagehide',event=>{if(!event.persisted)controllers.forEach(controller=>controller.destroy());});
}
