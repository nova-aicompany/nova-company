(function(){
 const header=document.getElementById('site-header'),footer=document.getElementById('site-footer');
 if(header) header.innerHTML=`<header class="topbar wrap"><a class="brand" href="index.html"><span class="brand-mark">N</span><span>NOVA <small>COMPANY</small></span></a><nav><a href="index.html">خانه</a><a href="services.html">خدمات</a><a href="index.html#services">راهکارها</a><a href="index.html#about">درباره ما</a></nav><a class="header-cta" href="services.html">شروع همکاری <b>↗</b></a><button class="menu-toggle" aria-label="باز کردن منو">☰</button></header>`;
 if(footer) footer.innerHTML=`<footer class="footer"><div class="wrap footer-inner"><div><a class="brand" href="index.html"><span class="brand-mark">N</span><span>NOVA <small>COMPANY</small></span></a><p>فناوری، طراحی و هوشمندی در مسیر رشد کسب‌وکار.</p></div><div><b>دسترسی سریع</b><a href="services.html">خدمات</a><a href="service.html?id=ai-assistant">هوش مصنوعی</a><a href="services.html">ثبت سفارش</a></div><div><b>ارتباط با ما</b><a href="https://t.me/${(window.NOVA_CONFIG||{}).telegramUsername||'NovaSupport'}" target="_blank" rel="noopener">پشتیبانی تلگرام ↗</a><small>© Nova Company</small></div></div></footer>`;
 const render=(s)=>`<article class="service-card"><div class="card-top"><span class="service-icon">${s.icon}</span><span class="tag ${s.tagType}">${s.tag}</span></div><h3>${s.name}</h3><p>${s.desc}</p><div class="card-bottom"><strong>${s.priceLabel}</strong><a href="service.html?id=${s.id}" aria-label="جزئیات ${s.name}">↗</a></div></article>`;
 const home=document.getElementById('home-services'),all=document.getElementById('all-services');if(home)home.innerHTML=NOVA_SERVICES.slice(0,4).map(render).join('');if(all)all.innerHTML=NOVA_SERVICES.map(render).join('');

 const reviewTrack=document.getElementById('review-track'),reviewDots=document.getElementById('review-dots');
 if(reviewTrack&&reviewDots){
  const reviews=[
   ['آرمان رضایی','طراحی سایت','روند همکاری منظم بود و نتیجه نهایی از نظر ظاهر و تجربه کاربری بسیار حرفه‌ای از آب درآمد.'],
   ['نگار احمدی','فروشگاه اینترنتی','ساختار فروشگاه مرتب‌تر شد و مدیریت محصولات برای تیم ما ساده‌تر شده است.'],
   ['محمدحسین کریمی','دستیار هوشمند','ایده چت‌بات برای پاسخ به پرسش‌های پرتکرار مشتریان، مسیر پشتیبانی ما را هدفمندتر کرد.'],
   ['سارا محمدی','طراحی سایت','از توجه به جزئیات طراحی و هماهنگی رنگ‌ها و بخش‌های مختلف سایت رضایت داشتم.'],
   ['امیرعباس موسوی','اتوماسیون','فرایندهایی که قبلاً دستی انجام می‌دادیم حالا ساختار مشخص‌تری دارند و سریع‌تر پیش می‌روند.'],
   ['الهام شریفی','ورود محصولات','اطلاعات محصولات با نظم و دقت خوبی دسته‌بندی شد و ظاهر صفحات یکدست‌تر شد.'],
   ['پارسا نادری','وب‌سایت شرکتی','سایت حس حرفه‌ای‌تری به برند ما می‌دهد و در موبایل هم تجربه روانی دارد.'],
   ['مریم حیدری','هوش مصنوعی','سناریوهای گفت‌وگو با نیاز کسب‌وکار هماهنگ بود و مسیر پاسخ‌گویی به مشتری روشن‌تر شد.'],
   ['رضا اکبری','فروشگاه آنلاین','در انتخاب ساختار صفحات و نمایش محصولات راهنمایی خوبی دریافت کردیم.'],
   ['آتنا قاسمی','طراحی تجربه کاربری','چیدمان صفحات ساده و قابل فهم است و کاربر راحت‌تر به بخش موردنظرش می‌رسد.'],
   ['یاسر صادقی','راهکار اختصاصی','قبل از شروع، نیاز پروژه بررسی شد و راهکار پیشنهادی با مسئله ما تناسب داشت.'],
   ['دنیا رستگار','مدیریت محصولات','ثبت اطلاعات و ویژگی‌ها با نظم انجام شد و زمان زیادی از تیم ما ذخیره شد.'],
   ['سامان مرادی','وب‌سایت خدماتی','ظاهر مدرن و سرعت مناسب سایت برای معرفی خدمات ما اهمیت زیادی داشت و نتیجه رضایت‌بخش بود.'],
   ['ترانه میرزایی','چت‌بات سایت','پاسخ‌های پرتکرار ساختار مشخصی پیدا کردند و کاربران راحت‌تر راهنمایی می‌شوند.'],
   ['کیان بهرامی','همکاری دیجیتال','ارتباط و پیگیری مراحل شفاف بود و می‌دانستیم هر مرحله از پروژه در چه وضعیتی است.']
  ];
  let active=0;let timer;
  reviewTrack.innerHTML=reviews.map((r,i)=>`<article class="review-card" data-review="${i}"><div class="review-card-top"><span class="review-quote">“</span><span class="review-stars" aria-label="۵ ستاره">★★★★★</span></div><p>${r[2]}</p><div class="review-person"><span class="review-initial">${r[0].trim().charAt(0)}</span><div><b>${r[0]}</b><small>${r[1]}</small></div><span class="review-index">${String(i+1).padStart(2,'0')}</span></div></article>`).join('');
  reviewDots.innerHTML=reviews.map((_,i)=>`<button class="review-dot" data-to="${i}" aria-label="نمایش نظر ${i+1}"></button>`).join('');
  const paint=()=>{reviewTrack.querySelectorAll('.review-card').forEach((card,i)=>{let d=(i-active+reviews.length)%reviews.length;if(d>reviews.length/2)d-=reviews.length;const distance=Math.abs(d);card.style.transform=`translateX(calc(-50% + ${d*255}px)) translateZ(${-distance*115}px) rotateY(${d*-17}deg) scale(${1-distance*.105})`;card.style.opacity=String(Math.max(.04,1-distance*.34));card.style.zIndex=String(10-distance);card.style.filter=`blur(${distance*1.2}px)`;card.classList.toggle('is-active',d===0);card.setAttribute('aria-hidden',distance>1?'true':'false')});reviewDots.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('active',i===active);b.setAttribute('aria-current',i===active?'true':'false')})};
  const go=n=>{active=(n+reviews.length)%reviews.length;paint()};
  document.getElementById('review-prev')?.addEventListener('click',()=>go(active-1));document.getElementById('review-next')?.addEventListener('click',()=>go(active+1));reviewDots.addEventListener('click',e=>{const b=e.target.closest('[data-to]');if(b)go(Number(b.dataset.to))});
  const stage=document.getElementById('review-stage');const stop=()=>clearInterval(timer),start=()=>{stop();timer=setInterval(()=>go(active+1),4800)};stage.addEventListener('mouseenter',stop);stage.addEventListener('mouseleave',start);stage.addEventListener('focusin',stop);stage.addEventListener('focusout',start);paint();start();
 }

 const toggle=document.querySelector('.menu-toggle');if(toggle)toggle.addEventListener('click',()=>document.querySelector('.topbar nav')?.classList.toggle('open'));
})();
