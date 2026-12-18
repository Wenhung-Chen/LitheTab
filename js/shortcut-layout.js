export function applyLayout(settings){
 const root=document.documentElement,grid=document.querySelector('#shortcuts');
 root.style.setProperty('--max-width',`${settings.maxWidth}px`);
 root.style.setProperty('--side-margin',`${settings.sideMargin}px`);
 document.querySelector('#sideMarginValue').textContent=`${settings.sideMargin} px`;
 root.style.setProperty('--icon-size',`${settings.iconSize}px`);
 root.style.setProperty('--gap-x',`${settings.gapX}px`);
 root.style.setProperty('--gap-y',`${settings.gapY}px`);
 root.style.setProperty('--cell-min',`${Math.max(76,Number(settings.iconSize)+32)}px`);
 root.style.setProperty('--columns',settings.columns);
 grid.classList.toggle('manual',settings.layoutMode==='manual');
 grid.classList.toggle('hide-names',!settings.showNames);
 grid.classList.toggle('transparent-icons',!!settings.iconTransparent);
 if(settings.layoutMode==='manual')grid.style.gridTemplateColumns=`repeat(${Math.max(1,Number(settings.columns)||1)}, minmax(calc(var(--icon-size) + 8px), 1fr))`;
 else grid.style.gridTemplateColumns='';
}
