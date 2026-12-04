// The app replaces screen markup at runtime. Apply the same Bootstrap
// components to the initial document and to new controls as they appear.
(() => {
  const components=[
    ['#app button:not(.option,.correct,.wrong,.selected), footer button, #install-app, #push-welcome button, #study-welcome-dialog button, .notice-lightbox button','btn'],
    ['#app input:not([type]), #app input:is([type=text],[type=number],[type=search],[type=email],[type=password],[type=url],[type=tel],[type=file],[type=date]), #app textarea','form-control','form-control-sm'],
    ['#app select','form-select','form-select-sm'],
    ['#app table','table','table-sm'],
    ['#app .tile:not(button)','rounded-3'],
    ['#app .actions','gap-2']
  ];

  function applyComponents(root) {
    if(root.nodeType!==Node.ELEMENT_NODE)return;
    for(const [selector,...classes] of components){
      if(root.matches(selector))root.classList.add(...classes);
      for(const element of root.querySelectorAll(selector))element.classList.add(...classes);
    }
  }

  applyComponents(document.body);
  const observer=new MutationObserver(records=>{
    for(const record of records){
      for(const node of record.addedNodes)applyComponents(node);
    }
  });
  observer.observe(document.body,{childList:true,subtree:true});

  function syncTheme(){
    document.documentElement.dataset.bsTheme=document.body.classList.contains('dark')?'dark':'light';
  }
  syncTheme();
  new MutationObserver(syncTheme).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
