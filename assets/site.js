(function(){
  function here(){
    var p=location.pathname.replace(/\/index\.html?$/,'/');
    var m=p.match(/\/(honey|headphones|tee|services|living|kitchen|elephant|product-template)\//);
    return m?m[1]:'hub';
  }
  var cur=here();
  var inSub = cur!=='hub';
  var base = inSub ? '../' : '';
  var links=document.querySelector('.nav .links');
  if(links){
    var html='<a href="'+base+'index.html"'+(cur==='hub'?' class="active"':'')+'>الرئيسية</a>';
    PRODUCTS.forEach(function(pr){
      if(pr.soon) return;
      html+='<a href="'+base+pr.slug+'/"'+(cur===pr.slug?' class="active"':'')+'>'+pr.name+'</a>';
    });
    links.innerHTML=html;
  }
  var cards=document.querySelector('.cards');
  if(cards){
    cards.innerHTML=PRODUCTS.filter(function(pr){return !pr.soon}).map(function(pr){
      return '<li><a href="'+pr.slug+'/"><span class="name">'+pr.name+'</span><span class="store">'+pr.store+'</span></a></li>';
    }).join('');
  }
  document.querySelectorAll('[data-modal-open]').forEach(function(b){
    b.addEventListener('click',function(){
      var m=document.querySelector(b.getAttribute('data-modal-open'));
      if(m) m.classList.add('open');
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach(function(b){
    b.addEventListener('click',function(){ b.closest('.modal').classList.remove('open'); });
  });
  document.querySelectorAll('.modal').forEach(function(m){
    m.addEventListener('click',function(e){ if(e.target===m) m.classList.remove('open'); });
  });
})();
