
// Vanilla JS for Interactive Boxes Task
document.addEventListener('DOMContentLoaded', function(){
  const boxes = document.querySelectorAll('.box');

  // Utility to collapse all boxes
  function collapseAll(){
    boxes.forEach(b => {
      b.classList.remove('expanded');
    });
  }

  // Attach click for each box header to toggle expand
  boxes.forEach(box => {
    const header = box.querySelector('.box-header');
    const colorButtons = box.querySelectorAll('.color-btn');
    const sizeButtons = box.querySelectorAll('.size-btn');
    const content = box.querySelector('.box-content');

    header.addEventListener('click', (e) => {
      const isExpanded = box.classList.contains('expanded');
      if(!isExpanded){
        collapseAll();
        box.classList.add('expanded');
        // set default size active
        sizeButtons.forEach(btn => btn.classList.remove('active'));
        const defaultBtn = box.querySelector('.size-btn[data-size="medium"]');
        if(defaultBtn) defaultBtn.classList.add('active');
      } else {
        box.classList.remove('expanded');
      }
    });

    // Color change handler
    colorButtons.forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation(); // prevent header toggle
        const color = btn.getAttribute('data-color');
        box.style.borderColor = color;
        box.style.boxShadow = `0 12px 28px ${hexToRgba(color, .12)}`;
      });
    });

    // Size handler
    sizeButtons.forEach(sbtn => {
      sbtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        sizeButtons.forEach(b => b.classList.remove('active'));
        sbtn.classList.add('active');
        const size = sbtn.getAttribute('data-size');
        applySize(size, box);
      });
    });
  });

  // Apply visual size change
  function applySize(size, box){
    if(size === 'small'){
      box.style.transform = 'scale(0.98)';
      box.style.padding = '8px';
    } else if(size === 'medium'){
      box.style.transform = 'scale(1.01)';
      box.style.padding = '14px';
    } else if(size === 'large'){
      box.style.transform = 'scale(1.04)';
      box.style.padding = '20px';
    }
  }

  // Helper: convert hex to rgba with alpha
  function hexToRgba(hex, alpha){
    const h = hex.replace('#','');
    const bigint = parseInt(h, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // Close expanded box when clicking outside
  document.addEventListener('click', (e) => {
    const isClickInsideAny = Array.from(boxes).some(b => b.contains(e.target));
    if(!isClickInsideAny){
      collapseAll();
    }
  });

  // Keyboard accessibility: allow Enter to toggle focused header
  document.querySelectorAll('.box-header').forEach(header => {
    header.setAttribute('tabindex','0');
    header.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        header.click();
      }
    });
  });
});
