
(function(){
  // Preloader
  var pre=document.getElementById('preloader');
  function hidePre(){ if(pre) pre.classList.add('done'); }
  window.addEventListener('load',function(){ setTimeout(hidePre,650); });
  setTimeout(hidePre,2600);

  // Mobile nav
  var burger=document.querySelector('.burger'), nav=document.querySelector('nav.main');
  if(burger&&nav){ burger.addEventListener('click',function(){ nav.classList.toggle('open'); }); }

  // Reveal on scroll (sections fully in view before animating in)
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{threshold:.25});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  // Pinned hero: scroll progress drives headline change + layer parallax
  var pin=document.querySelector('.hero-pin');
  if(pin){
    var heads=pin.querySelectorAll('.hero-head'), dots=pin.querySelectorAll('.hero-dots i');
    var sun=pin.querySelector('.l-sun'), clouds=pin.querySelector('.l-clouds'), hillsB=pin.querySelector('.l-hills-b'), hillsF=pin.querySelector('.l-hills-f'), house=pin.querySelector('.l-house');
    var ticking=false;
    function heroUpdate(){
      var r=pin.getBoundingClientRect(), total=pin.offsetHeight-window.innerHeight;
      var p=Math.min(1,Math.max(0,-r.top/total));
      var idx=p<.34?0:(p<.67?1:2);
      heads.forEach(function(h,i){ h.classList.toggle('on',i===idx); });
      dots.forEach(function(d,i){ d.classList.toggle('on',i===idx); });
      if(sun) sun.style.transform='translateY('+(-p*46)+'px)';
      if(clouds) clouds.style.transform='translateX('+(p*70)+'px)';
      if(hillsB) hillsB.style.transform='translateY('+(p*16)+'px)';
      if(hillsF) hillsF.style.transform='translateY('+(p*34)+'px)';
      if(house) house.style.transform='translateY('+(p*10)+'px) scale('+(1+p*.04)+')';
      ticking=false;
    }
    window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(heroUpdate);} },{passive:true});
    heroUpdate();
  }

  // Chair selector
  var chairData={
    manshiyat:{tag:'Tark-e-Manshiyat',title:'Freedom from drug addiction, step by step',body:'Care begins with a confidential discussion about the situation, followed by a doctor led assessment. The treatment plan is made after assessment, and the family stays involved at every step so recovery is supported at home as well.',doctor:'Doctor led assessment: Dr Gulabshah (MBBS, MD, RMP Pak, Registration No. 12343-N) assesses each case before a treatment plan is decided.',next:'Next step: call or WhatsApp to discuss the situation confidentially and arrange an assessment.'},
    zehni:{tag:'Zehni Amraz',title:'Care for mental disorders with dignity',body:'Mental health concerns are discussed privately and respectfully. After a doctor led assessment, a care plan is prepared and explained to the family, including how they can support their loved one during treatment.',doctor:'Doctor led assessment: Dr Gulabshah (MBBS, MD, RMP Pak, Registration No. 12343-N) assesses each case before a treatment plan is decided.',next:'Next step: call or WhatsApp to talk through the concern and arrange an assessment.'},
    nafsiati:{tag:'Nafsiati Amraz',title:'Support for psychological disorders',body:'Psychological difficulties need patient, structured support. The centre starts with listening: a private conversation, a doctor led assessment, then a care plan with family involvement and follow-up guidance.',doctor:'Doctor led assessment: Dr Gulabshah (MBBS, MD, RMP Pak, Registration No. 12343-N) assesses each case before a treatment plan is decided.',next:'Next step: call or WhatsApp to discuss the situation confidentially and arrange an assessment.'},
    family:{tag:'Family Guidance',title:'Guidance for families, from the first call',body:'Many families call before their loved one agrees to come. The centre guides families on how to start the conversation at home, what to expect at assessment, and how to stay involved during treatment and aftercare.',doctor:'Families can speak with the centre first. A doctor led assessment is arranged when the patient is ready to visit either branch.',next:'Next step: call or WhatsApp as a family member and ask for guidance. You do not need to wait.'}
  };
  var opts=document.querySelectorAll('.chair-opt'), panel=document.querySelector('.chair-panel');
  if(opts.length&&panel){
    var pTag=panel.querySelector('.cp-tag'), pTitle=panel.querySelector('h3'), pBody=panel.querySelector('.cp-body'), pDoc=panel.querySelector('.cp-doctor'), pNext=panel.querySelector('.cp-next-text');
    opts.forEach(function(o){ o.addEventListener('click',function(){
      opts.forEach(function(x){x.classList.remove('on');}); o.classList.add('on');
      var d=chairData[o.getAttribute('data-k')]; if(!d) return;
      panel.classList.remove('cp-fade'); void panel.offsetWidth; panel.classList.add('cp-fade');
      pTag.textContent=d.tag; pTitle.textContent=d.title; pBody.textContent=d.body; pDoc.innerHTML=d.doctor; pNext.textContent=d.next;
    });});
  }

  // Journey progress rail
  var railFill=document.querySelector('.rail-fill'), steps=document.querySelectorAll('.j-step');
  if(railFill&&steps.length){
    var sio=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); } }); },{threshold:.5});
    steps.forEach(function(s){ sio.observe(s); });
    var journey=document.querySelector('.journey');
    window.addEventListener('scroll',function(){
      if(!journey) return; var r=journey.getBoundingClientRect();
      var p=Math.min(1,Math.max(0,(window.innerHeight-r.top)/(r.height+window.innerHeight*.4)));
      railFill.style.height=(p*100)+'%';
    },{passive:true});
  }

  // FAQ accordion
  document.querySelectorAll('.acc-item').forEach(function(item){
    var q=item.querySelector('.acc-q'), a=item.querySelector('.acc-a');
    q.addEventListener('click',function(){
      var open=item.classList.contains('open');
      document.querySelectorAll('.acc-item.open').forEach(function(x){ x.classList.remove('open'); x.querySelector('.acc-a').style.maxHeight='0px'; });
      if(!open){ item.classList.add('open'); a.style.maxHeight=a.scrollHeight+'px'; }
    });
  });

  // WhatsApp float fades out at footer credit line
  var wa=document.querySelector('.wa-float'), credit=document.querySelector('.credit-line');
  if(wa&&credit){
    var cio=new IntersectionObserver(function(es){ es.forEach(function(e){ wa.classList.toggle('hide',e.isIntersecting); }); },{threshold:.4});
    cio.observe(credit);
  }
})();
