(function(){
  function here(){
    var p=location.pathname.replace(/\/index\.html?$/,'/');
    var m=p.match(/\/(honey|headphones|tee|services|living|kitchen|elephant|product-template)\//);
    return m?m[1]:'hub';
  }
  var cur=here();
  var inSub = cur!=='hub';
  var base = inSub ? '../' : '';

  // nav
  var links=document.querySelector('.nav .links');
  if(links){
    var html='';
    PRODUCTS.forEach(function(pr){
      if(pr.soon) return;
      html+='<a href="'+base+pr.slug+'/"'+(cur===pr.slug?' class="active"':'')+'>'+pr.name+'</a>';
    });
    links.innerHTML=html;
  }

  // hub cards
  var cards=document.querySelector('.cards');
  if(cards){
    cards.innerHTML=PRODUCTS.filter(function(pr){return !pr.soon}).map(function(pr){
      return '<li><a href="'+pr.slug+'/">'
        +'<span class="tile" style="background:'+pr.tile+'">'+pr.icon+'</span>'
        +'<span class="name">'+pr.name+'</span>'
        +'<span class="store">'+pr.store+'</span>'
        +'<span class="go">شاهد الصفحة ←</span>'
        +'</a></li>';
    }).join('');
  }

  // modal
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
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape') document.querySelectorAll('.modal.open').forEach(function(m){m.classList.remove('open')});
  });

  // tabs
  document.querySelectorAll('[data-tabs]').forEach(function(group){
    var btns=group.querySelectorAll('.tab-btn');
    btns.forEach(function(btn){
      btn.addEventListener('click',function(){
        btns.forEach(function(b){b.classList.remove('active')});
        btn.classList.add('active');
        var target=btn.getAttribute('data-tab');
        group.querySelectorAll('.tab-panel').forEach(function(p){
          p.classList.toggle('active', p.id===target);
        });
      });
    });
  });

  // swatches (tee): swap the illustrated shirt color between the colors offered on the source page
  var sw=document.querySelector('[data-swatches]');
  if(sw){
    var shirt=document.querySelector('#tee-shirt-fill');
    var label=document.querySelector('.swatch-label');
    sw.querySelectorAll('.swatch').forEach(function(s){
      s.addEventListener('click',function(){
        sw.querySelectorAll('.swatch').forEach(function(x){x.classList.remove('active')});
        s.classList.add('active');
        if(shirt) shirt.setAttribute('fill', s.getAttribute('data-color'));
        if(label) label.textContent=s.getAttribute('data-name');
      });
    });
  }
})();
