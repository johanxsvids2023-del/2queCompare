
document.addEventListener('DOMContentLoaded', function(){
  const phrases = document.querySelectorAll('.phrase');
  // fade in phrases one by one
  phrases.forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(8px)';
    setTimeout(()=> {
      el.style.transition = 'all 600ms cubic-bezier(.2,.8,.2,1)';
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }, 300 + i*180);
  });
});
