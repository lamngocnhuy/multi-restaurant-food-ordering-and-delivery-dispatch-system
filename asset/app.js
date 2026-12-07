/* Gather — same-origin, role-aware ordering application. */
'use strict';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const attr=esc;
const money=v=>new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND',maximumFractionDigits:0}).format(Number(v)||0);
const num=v=>new Intl.NumberFormat('en-US').format(Number(v)||0);
const date=v=>v?new Date(v).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'—';
const title=v=>String(v||'pending').replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());
const safeImage=v=>typeof v==='string'&&(/^https:\/\//.test(v)||/^\/static\//.test(v))?v:'/static/images/food-fallback.svg';
const icons={
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/>',
  bag:'<path d="M5 7h14l1 14H4Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
  cart:'<path d="M3 3h2l2 12h12l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
  star:'<path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9Z"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  'chevron-down':'<path d="m6 9 6 6 6-6"/>',
  'arrow-right':'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  'arrow-left':'<path d="M20 12H4m6-6-6 6 6 6"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  heart:'<path d="M20.5 4.8a5.5 5.5 0 0 0-8.5 1 5.5 5.5 0 0 0-8.5-1C-1 9.5 12 20 12 20s13-10.5 8.5-15.2Z"/>',
  leaf:'<path d="M20 3S7 1 4 10c-2 6 3 11 8 8 7-4 8-15 8-15Z"/><path d="M4 21 16 8"/>',
  bike:'<circle cx="5" cy="17" r="4"/><circle cx="19" cy="17" r="4"/><path d="m5 17 5-10 5 10-7-5h9M8 4h4m3 3h3l2 4"/>',
  layers:'<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 8.5a2.5 2.5 0 1 1 4 2c-1.3.8-1.5 1.5-1.5 2.5m0 4h.01"/>',
  utensils:'<path d="M4 3v5c0 3 6 3 6 0V3M7 3v18m12 0V3c-5 3-5 10 0 10"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  'password-eye':'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="password-slash" d="m3 3 18 18"/>',
  shield:'<path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6Z"/><path d="m8 12 3 3 5-6"/>',
  check:'<path d="m5 12 4 4L20 5"/>',
  tag:'<path d="M21 12 12 3H3v9l9 9Z"/><circle cx="7.5" cy="7.5" r="1"/>',
  store:'<path d="m3 9 2-6h14l2 6M4 10v11h16V10M8 21v-7h5v7"/><path d="M3 9c0 4 5 4 5 0 0 4 8 4 8 0 0 4 5 4 5 0"/>',
  chart:'<path d="M4 3v18h18M8 17v-5m5 5V7m5 10V4"/>',
  wallet:'<path d="M21 7H4a2 2 0 0 1 0-4h14v4M3 6v13a2 2 0 0 0 2 2h16V7M16 11h5v6h-5Z"/>',
  settings:'<path d="m9 3-1 3-3 1-2 4 2 3v3l4 3 3-1 3 1 4-3v-3l2-3-2-4-3-1-1-3Z"/><circle cx="12" cy="12" r="3"/>',
  logout:'<path d="M9 4H4v16h5m-1-8h13m-4-4 4 4-4 4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  edit:'<path d="m15 4 5 5L8 21H3v-5ZM13 6l5 5"/>',
  refresh:'<path d="M20 7v5h-5M4 17v-5h5M5 7a8 8 0 0 1 13-2l2 3M4 16l2 3a8 8 0 0 0 13-2"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  warning:'<path d="m12 3 10 18H2Z"/><path d="M12 9v5m0 3h.01"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h3"/>',
  cash:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9H5v6h1m12-6h1v6h-1"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
};
function icon(n){return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[n]||icons.info}</svg>`;}
function hydrateIcons(root=document){$$('[data-icon]',root).forEach(e=>{e.innerHTML=icon(e.dataset.icon);e.removeAttribute('data-icon');});}
function loadFavorites(){try{const favorites=JSON.parse(localStorage.getItem('gather-favorites')||'[]');return Array.isArray(favorites)?favorites:[];}catch{return [];}}
const state={user:null,restaurants:[],cart:{items:[],groups:[],subtotal:0,item_count:0},quote:null,promo:'',q:'',category:'All',openOnly:false,sort:'recommended',address:null,addressBook:[],view:'explore',roleTab:'orders',adminTab:'overview',driverTab:'active',dish:null,editCartId:null,orders:[],dashboard:null,currentOrder:null,modalReturnFocus:null,searchTimer:null,poll:null,eventStream:null,gpsWatch:null,gpsTimer:null,lastGpsSent:0,latestPosition:null,map:null,mapMarkers:[],mapDriverMarker:null,mapDeliveryRoute:null,mapAnimation:null,mapFollowing:true,mapFitDone:false,addressMap:null,addressMarker:null,addressLookupId:0,addressLookupTimer:null,rating:5,favorites:loadFavorites()};
async function api(path,opts={}){const response=await fetch(path,{credentials:'same-origin',headers:{'Content-Type':'application/json',...(opts.headers||{})},...opts,body:opts.body===undefined?undefined:JSON.stringify(opts.body)});let result={};try{result=await response.json();}catch{}if(!response.ok){if(response.status===401)redirectToSignIn();let detail=result.detail||'We could not complete that action. Please try again.';if(Array.isArray(detail))detail=detail.map(x=>`${(x.loc||[]).filter(p=>p!=='body').join(' ')}: ${x.msg}`).join('; ');const error=new Error(detail);error.status=response.status;throw error;}return result;}
function toast(message,error=false){const e=document.createElement('div');e.className=`app-toast${error?' error':''}`;e.innerHTML=icon(error?'warning':'check')+`<span>${esc(message)}</span>`;$('#toast-region').append(e);setTimeout(()=>e.remove(),5000);}
function errorText(e){return e?.message||'Something went wrong. Please refresh and try again.';}
function status(s){return `<span class="status ${attr(s)}">${esc(title(s))}</span>`;}
function loading(){return '<div class="initial-loading"><span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Just a moment…</div>';}
function empty(heading,message,action='explore',button='Explore restaurants',ic='bag'){return `<div class="empty-state">${icon(ic)}<h3>${esc(heading)}</h3><p>${esc(message)}</p>${action?`<button class="primary-button" data-action="${attr(action)}">${esc(button)} ${icon('arrow-right')}</button>`:''}</div>`;}
function setMain(html){$('#main-content').innerHTML=html;}
const workspaces={restaurant:{icon:'store',label:'Restaurant studio'},driver:{icon:'bike',label:'Driver workspace'},admin:{icon:'chart',label:'Operations'}};
function startEventStream(){
  state.eventStream?.close();
  state.eventStream=null;
  if(!state.user||!window.EventSource)return;
  const userId=state.user.id,source=new EventSource('/api/events');
  state.eventStream=source;
  source.addEventListener('order',event=>{
    if(state.user?.id!==userId)return;
    let update;
    try{update=JSON.parse(event.data);}catch{toast('A live order update could not be read. Refresh your workspace.',true);return;}
    if(document.visibilityState==='hidden'||!$('#app-modal').hidden)return;
    const role=state.user.role,route=getRoute();
    if(role==='customer'){
      if(route===`orders/${update.order_id}`)renderTracking(update.order_id,{silent:true}).catch(error=>toast(errorText(error),true));
      else if(route==='orders')renderOrders().catch(error=>toast(errorText(error),true));
    }else if(role==='restaurant'){
      if(update.status==='pending')toast('A new order is ready for your kitchen.');
      if(route==='restaurant')renderRestaurantWorkspace({silent:true}).catch(error=>toast(errorText(error),true));
    }else if(role==='driver'&&route==='driver')renderDriverWorkspace({silent:true}).catch(error=>toast(errorText(error),true));
    else if(role==='admin'&&route==='admin')renderAdminWorkspace({silent:true}).catch(error=>toast(errorText(error),true));
  });
}
function isCustomer(){return state.user?.role==='customer';}
function redirectToSignIn(){location.replace('/sign-in');}
function homeRoute(){return isCustomer()?'explore':workspaces[state.user?.role]?state.user.role:null;}
function resolveRoute(route){
  if(!isCustomer())return homeRoute();
  return ['explore','orders','reviews'].includes(route)||/^(menu|orders|payment)\/[^/]+$/.test(route)?route:'explore';
}
function currentView(route,userId){return state.user?.id===userId&&resolveRoute(getRoute())===route;}
function resetSessionViews(){
  clearInterval(state.poll);state.poll=null;
  state.eventStream?.close();state.eventStream=null;
  clearTimeout(state.searchTimer);state.searchTimer=null;
  disposeMap();
  Object.assign(state,{restaurants:[],catalogLoaded:false,catalogRequest:null,menu:[],restaurant:null,dish:null,editCartId:null,cart:{items:[],groups:[],subtotal:0,item_count:0},orders:[],dashboard:null,currentOrder:null,addressBook:[],searchItems:[],searchQuery:'',q:'',category:'All',sort:'recommended',openOnly:false,roleTab:'orders',adminTab:'overview',driverTab:'active'});
  $('.basket-panel').classList.remove('mobile-open');
  $('#global-search').value='';
}
function updateAccount(){
  const u=state.user,customer=isCustomer(),workspace=workspaces[u?.role];
  $$('[data-customer-only]').forEach(e=>e.hidden=!customer);
  document.body.classList.toggle('workspace-layout',!customer);
  $('.brand').href=customer?'/order':workspace?`/${homeRoute()}`:'/sign-in';
  $('#navigation-label').textContent=customer?'YOUR DAILY GOOD':'YOUR WORKSPACE';
  $('#topbar-context').hidden=customer;
  $('#topbar-context').textContent=workspace?.label||'Gather';
  $('#role-nav').innerHTML=customer?'':workspace?`<a class="nav-link" href="#${attr(u.role)}" data-nav="${attr(u.role)}">${icon(workspace.icon)}${esc(workspace.label)}</a>`:'';
  const footer=$('.mobile-footer');
  footer.hidden=!u;
  footer.innerHTML=customer?`<a href="/order" data-action="explore" aria-label="Order food">${icon('compass')}</a><a href="#orders" aria-label="My orders">${icon('bag')}</a><button data-action="account" aria-label="Account">${icon('user')}</button><button data-action="cart" aria-label="Basket">${icon('cart')}</button>`:workspace?`<a href="#${attr(u.role)}" aria-label="${attr(workspace.label)}">${icon(workspace.icon)}</a><button data-action="account" aria-label="Account">${icon('user')}</button><button data-action="help" aria-label="Help">${icon('help')}</button>`:'';
  $('#account-label').textContent=u?u.name.split(' ')[0]:'Account';
  $('#account-button').setAttribute('aria-label','Your account');
  if(!customer){$('#basket-content').replaceChildren();$('#mobile-cart-count').textContent='0';}
  $('.account-button .avatar').textContent=u?u.name.charAt(0).toUpperCase():'G';
  if(typeof updateDeliveryLabel==='function')updateDeliveryLabel();
}
function showModal(html,{wide=false}={}){state.modalReturnFocus=document.activeElement;$('#modal-content').innerHTML=html;$('#app-modal').classList.toggle('wide-modal',wide);$('#modal-backdrop').hidden=false;$('#app-modal').hidden=false;document.body.style.overflow='hidden';hydrateIcons($('#app-modal'));setTimeout(()=>{const focus=$('input:not([type=hidden]),select,textarea,button:not(.modal-close)', $('#modal-content'));(focus||$('.modal-close')).focus();},40);}
function closeModal(){disposeAddressMap();$('#app-modal').hidden=true;$('#modal-backdrop').hidden=true;document.body.style.overflow='';state.modalReturnFocus?.focus?.();}
function formError(form,error){let e=$('.form-error',form);if(!e){e=document.createElement('div');e.className='form-error';e.setAttribute('role','alert');form.prepend(e);}e.textContent=errorText(error);e.scrollIntoView({block:'nearest'});}
async function submitTask(form,task){const submit=$('[type=submit]',form);if(submit?.disabled)return;if(submit)submit.disabled=true;$('.form-error',form)?.remove();try{await task();}catch(e){formError(form,e);}finally{if(submit?.isConnected)submit.disabled=false;}}
function go(requested){
  const route=resolveRoute(requested);
  if(!route)return redirectToSignIn();
  if(route==='explore'){
    if(location.pathname!=='/order'||location.hash)history.pushState(null,'','/order');
    routeView();
  }else if(location.hash===`#${route}`)routeView();else location.hash=route;
  $('.sidebar').classList.remove('mobile-open');
}
function requireCustomer(){if(!state.user){redirectToSignIn();return false;}if(!isCustomer()){toast('A customer account is required to order food.',true);return false;}return true;}
function getRoute(){
  if(location.hash)return location.hash.slice(1);
  const parts=location.pathname.split('/').filter(Boolean);
  if(parts[0]==='order'&&parts.length===1)return 'explore';
  if(parts[0]==='restaurants')return parts[1]?'menu/'+parts[1]:'explore';
  return parts.join('/')||homeRoute();
}
async function loadCatalog(){
  if(!isCustomer()||state.catalogLoaded)return;
  if(!state.catalogRequest){
    const userId=state.user.id;
    const params=new URLSearchParams();
    if(state.address){params.set('lat',state.address.lat);params.set('lng',state.address.lng);params.set('radius_km','15');}
    const query=params.toString();
    const request=api('/api/restaurants'+(query?'?'+query:'')).then(({restaurants})=>{
      if(!Array.isArray(restaurants))throw new Error('Gather did not receive a restaurant list. Try loading the page again.');
      if(state.catalogRequest===request&&state.user?.id===userId){state.restaurants=restaurants;state.catalogLoaded=true;}
    }).finally(()=>{if(state.catalogRequest===request)state.catalogRequest=null;});
    state.catalogRequest=request;
  }
  await state.catalogRequest;
}
async function routeView(){
  if(!state.sessionReady)return;
  clearInterval(state.poll);state.poll=null;disposeMap();
  const requested=getRoute(),route=resolveRoute(requested),userId=state.user?.id;
  if(!route)return redirectToSignIn();
  if(route!==requested)history.replaceState(null,'',route==='explore'?'/order':'/#'+route);
  state.view=route.split('/')[0];
  $('.sidebar').classList.remove('mobile-open');
  $$('[data-nav]').forEach(e=>{
    const active=e.dataset.nav===state.view||(e.dataset.nav==='explore'&&state.view==='menu');
    e.classList.toggle('active',active);
    if(active)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current');
  });
  $('#global-search').value=state.q;
  try{
    if(route==='explore'){
      if(!state.catalogLoaded){setMain(loading());await loadCatalog();}
      if(currentView(route,userId))renderExplore();
      return;
    }
    setMain(loading());
    if(route.startsWith('menu/'))return await renderRestaurant(route.slice(5));
    if(route==='orders')return await renderOrders();
    if(route.startsWith('orders/'))return await renderTracking(route.slice(7));
    if(route==='reviews')return await renderReviews();
    if(route==='restaurant')return await renderRestaurantWorkspace();
    if(route==='driver')return await renderDriverWorkspace();
    if(route==='admin')return await renderAdminWorkspace();
    if(route.startsWith('payment/'))return await renderPayment(route.slice(8));
  }catch(e){if(currentView(route,userId))setMain(empty('A little hiccup',errorText(e),'retry','Try again','warning'));}
}
function cuisineMatch(r){const category=state.category==='Pizza'?'Italian':state.category;return category==='All'||`${r.category} ${(r.tags||[]).join(' ')}`.toLowerCase().includes(category.toLowerCase());}
function renderExplore(){if(!isCustomer()||!state.catalogLoaded)return;state.view='explore';const hour=new Date().getHours();const greeting=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';const displayName=state.user?.role==='customer'?`, ${state.user.name.split(' ')[0]}`:'';let restaurants=state.restaurants.filter(cuisineMatch).filter(r=>!state.openOnly||r.accepting_orders);if(state.q){const query=state.q.toLowerCase();restaurants=restaurants.filter(r=>`${r.name} ${r.category} ${r.description} ${(r.tags||[]).join(' ')}`.toLowerCase().includes(query));}if(state.sort==='rating')restaurants.sort((a,b)=>b.rating-a.rating);if(state.sort==='time')restaurants.sort((a,b)=>a.delivery_minutes-b.delivery_minutes);if(state.sort==='fee')restaurants.sort((a,b)=>a.delivery_fee-b.delivery_fee);const cuisine=[['All','🍽️','All cravings'],['Vietnamese','🍜','Vietnamese'],['Healthy','🥗','Healthy'],['Burgers','🍔','Burgers'],['Japanese','🍣','Japanese'],['Pizza','🍕','Pizza'],['Drinks','🧋','Drinks'],['Korean','🍚','Korean'],['Bakery','🥐','Bakery']];setMain(`
<div class="welcome-line"><div><h1>${esc(greeting+displayName)} <span style="font-size:20px">☀️</span></h1><p>Choose a restaurant menu to start your order.</p></div><div class="date-pill">${icon('pin')} YOUR NEIGHBORHOOD, DELIVERED</div></div>
<label class="mobile-search-box">${icon('search')}<input type="search" id="mobile-search" aria-label="Search restaurants and food" value="${attr(state.q)}" placeholder="What are you craving?"></label><section class="hero" aria-label="Discover local favorites"><div class="hero-copy"><div class="section-eyebrow"><span></span> A LITTLE LOCAL. A LOT TO LOVE.</div><h2>Good food.<br><em>Great company.</em></h2><p>Your neighborhood favorites, brought together in one happy delivery.</p><button class="hero-link" data-action="browse">Browse menus ${icon('arrow-right')}</button></div><span class="hero-spark" aria-hidden="true">✳</span><img class="hero-photo" src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=85" alt="A fresh and colorful bowl of vegetables, grains and greens"><div class="hero-small-badge"><span class="badge-leaf">${icon('leaf')}</span><div><strong>Fresh from your neighborhood</strong><small>Good things are closer than you think.</small></div></div></section>
<div class="benefit-strip"><div class="benefit"><span>${icon('layers')}</span>More restaurants. One basket.</div><div class="benefit"><span>${icon('bike')}</span>Good food, right to your door.</div><div class="benefit"><span>${icon('leaf')}</span>Support a little local.</div></div>
<section aria-labelledby="craving-heading"><div class="section-heading"><h2 id="craving-heading">What’s your craving?</h2><button class="text-link" data-action="all-cuisines">Something for everyone ${icon('arrow-right')}</button></div><div class="cuisine-row">${cuisine.map(([v,e,label])=>`<button class="cuisine-chip ${state.category===v?'active':''}" data-action="cuisine" data-category="${v}" aria-pressed="${state.category===v}"><span class="emoji" aria-hidden="true">${e}</span>${label}</button>`).join('')}</div></section>
<section id="restaurants-section" aria-labelledby="restaurants-heading"><div class="section-heading restaurants-heading"><div><h2 id="restaurants-heading">${state.q?'A match for your craving':'Choose a restaurant'}<span class="count-text">${restaurants.length} places</span></h2><p>${state.q?`Results for “${esc(state.q)}”`:'Handpicked local spots. Big on flavor, close to home.'}</p></div><div class="filter-controls"><button class="filter-button ${state.openOnly?'active':''}" data-action="open-only" aria-pressed="${state.openOnly}">${icon('clock')}Open now</button><select class="sort-select" id="restaurant-sort" aria-label="Sort restaurants"><option value="recommended" ${state.sort==='recommended'?'selected':''}>Recommended</option><option value="rating" ${state.sort==='rating'?'selected':''}>Top rated</option><option value="time" ${state.sort==='time'?'selected':''}>Fastest delivery</option><option value="fee" ${state.sort==='fee'?'selected':''}>Delivery fee</option></select></div></div>
${restaurants.length?`<div class="restaurant-grid">${restaurants.map(restaurantCard).join('')}</div>`:empty('No bites found just yet','Try a different food, neighborhood or cuisine to find your next favorite.','clear-filters','Clear filters','search')}
</section><div class="discovery-footer">${icon('leaf')} A good meal starts with a good neighborhood.</div>`);if(state.q&&state.searchQuery===state.q)renderSearchDishes(state.searchItems||[]);}
function restaurantCard(r){const saved=state.favorites.includes(r.id);return `<article class="restaurant-card" tabindex="0" role="link" data-restaurant="${attr(r.id)}" aria-label="View ${attr(r.name)} menu"><div class="restaurant-image"><img src="${attr(safeImage(r.image))}" alt="${attr(r.name)} food" loading="lazy"><span class="restaurant-tag">${icon(r.featured?'leaf':'clock')}${r.featured?'NEIGHBORHOOD FAVORITE':r.accepting_orders?'FRESHLY MADE FOR YOU':'CURRENTLY CLOSED'}</span><button class="favorite-button ${saved?'saved':''}" data-action="favorite" data-id="${attr(r.id)}" aria-label="${saved?'Unsave':'Save'} ${attr(r.name)}" aria-pressed="${saved}">${icon('heart')}</button><span class="image-delivery">${num(r.delivery_minutes)}–${num(Number(r.delivery_minutes)+10)} min</span></div><div class="restaurant-info"><div class="restaurant-title-row"><h3>${esc(r.name)}</h3><span class="rating">${icon('star')}${r.rating==null?'New':Number(r.rating).toFixed(1)} <small>(${num(r.review_count)})</small></span></div><div class="restaurant-categories">${esc(r.category)} <span>·</span> ${esc((r.tags||[]).slice(0,2).join(' · ')||r.description)}</div><div class="restaurant-meta"><span>${icon('clock')}${num(r.delivery_minutes)}–${num(Number(r.delivery_minutes)+10)} min</span><i class="meta-dot"></i><span>${icon('bike')}${r.delivery_fee?money(r.delivery_fee):'Free delivery'}</span><span class="delivery-free">${r.accepting_orders?'Open now':'Closed'}</span></div><div class="restaurant-menu-link" aria-hidden="true">View menu ${icon('arrow-right')}</div></div></article>`;}
async function refreshCart(){if(state.user?.role==='customer'){state.cart=await api('/api/cart');state.quote=null;}else{state.cart={items:[],groups:[],subtotal:0,item_count:0};state.quote=null;}renderBasket();}
function deliveryAddressKey(){
  return state.user?.role==='customer' ? 'gather-delivery-address:'+state.user.id : null;
}
function validDeliveryCoordinates(lat,lng){
  return Number.isFinite(lat)&&Math.abs(lat)<=90&&Number.isFinite(lng)&&Math.abs(lng)<=180;
}
function loadDeliveryAddress(){
  state.address=null;
  state.quote=null;
  state.promo='';
  const key=deliveryAddressKey();
  if(!key)return;
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'null');
    if(typeof saved?.address==='string'&&saved.address.trim().length>=5&&saved.address.length<=300&&validDeliveryCoordinates(saved.lat,saved.lng)){
      state.address={address:saved.address,lat:saved.lat,lng:saved.lng,phone:typeof saved.phone==='string'?saved.phone.slice(0,30):''};
    }
  }catch{
    // A stale or inaccessible browser preference must not prevent sign-in.
  }
}
function saveDeliveryAddress(address){
  state.address=address;
  const key=deliveryAddressKey();
  if(key){
    try{localStorage.setItem(key,JSON.stringify(address));}catch{}
  }
}
async function refreshAddressBook(){
  if(state.user?.role!=='customer'){state.addressBook=[];return [];}
  const {addresses}=await api('/api/addresses');
  state.addressBook=addresses;
  return addresses;
}
function updateDeliveryLabel(){
  const label=$('#delivery-label');
  label.textContent=state.address?.address||'Set delivery address';
  label.title=state.address?.address||'';
}
async function refreshQuote(restaurantId){
  const address=state.address;
  const userId=state.user?.id;
  if(!address||!state.cart.item_count||!restaurantId||state.user?.role!=='customer'){
    state.quote=null;
    return null;
  }
  try{
    const quote=await api('/api/cart/quote',{method:'POST',body:{restaurant_id:restaurantId,address:address.address,lat:address.lat,lng:address.lng,promo_code:state.promo}});
    if(state.address!==address||state.user?.id!==userId)return null;
    state.quote=quote;
    return quote;
  }catch(e){
    if(state.address===address&&state.user?.id===userId)state.quote=null;
    throw e;
  }
}
function renderBasket(){
  const c=state.cart,emptyCart=!c.items.length;
  $('#mobile-cart-count').textContent=c.item_count||0;
  $('#basket-content').innerHTML=`<button class="icon-button basket-close" style="display:none" data-action="close-cart" aria-label="Close basket">${icon('x')}</button><div class="basket-title"><h2>Your basket<span style="color:#7f9960">.</span></h2><span class="basket-count">${c.item_count||0} ${(c.item_count||0)===1?'item':'items'}</span></div><button class="basket-delivery" data-action="address" style="width:100%;text-align:left">${icon('bike')}<span><strong>${state.address?esc(state.address.address):'Set delivery address'}</strong><small>${state.address?'Change delivery details':'Add your address to calculate delivery fees.'}</small></span></button>${emptyCart?`<div class="basket-empty"><div class="basket-illustration">${icon('bag')}</div><h3>Good things go in here.</h3><p>Find a dish you love and add it to your basket. Your next good meal is waiting.</p></div><div class="basket-bottom-note">${icon('layers')}<span>Mix favorites from different restaurants. Each checkout places one restaurant order; other dishes stay in your basket.</span></div>`:c.groups.map(g=>`<div class="basket-group"><div class="basket-group-name">${icon('store')}${esc(g.restaurant_name)}</div>${g.items.map(i=>`<div class="basket-item"><img src="${attr(safeImage(i.image))}" alt=""><div class="basket-item-body"><div class="basket-item-title"><span>${esc(i.name)}</span><span>${money(i.line_total)}</span></div><div class="basket-item-options">${esc(optionText(i.options))}${i.note?' · '+esc(i.note):''}</div><div class="basket-item-foot"><div class="quantity-control" aria-label="Quantity for ${attr(i.name)}"><button data-action="cart-qty" data-id="${attr(i.id)}" data-qty="${i.quantity-1}" aria-label="Remove one ${attr(i.name)}">−</button><span>${i.quantity}</span><button data-action="cart-qty" data-id="${attr(i.id)}" data-qty="${i.quantity+1}" aria-label="Add one ${attr(i.name)}">+</button></div><button class="small-text-button" data-action="cart-edit" data-id="${attr(i.id)}">Edit</button></div></div></div>`).join('')}<div class="total-row"><span>${esc(g.restaurant_name)} subtotal</span><strong>${money(g.subtotal)}</strong></div><button class="primary-button checkout-button" data-action="checkout" data-restaurant-id="${attr(g.restaurant_id)}" ${g.items.some(i=>!i.available)?'disabled':''}><span>Order from this restaurant</span>${icon('arrow-right')}</button></div>`).join('')}
${!emptyCart?`<form class="promo-entry" id="promo-form">${icon('tag')}<input aria-label="Promo code" name="promo" placeholder="Got a little treat? Add a code" value="${attr(state.promo)}"><button type="submit">Apply</button></form>`:''}<hr class="basket-divider"><div class="basket-totals"><div class="total-row"><span>All basket items</span><span>${money(c.subtotal)}</span></div><div class="total-row grand"><span>Delivery and discounts are calculated per restaurant at checkout</span></div></div><div class="basket-payment-note">${icon('lock')} Each restaurant checkout creates a separate order.</div>${!emptyCart?'<button class="small-text-button" style="display:block;margin:15px auto" data-action="clear-cart">Clear basket</button>':''}`;
}
function optionText(o){if(!o)return '';return [o.size,o.sugar&&o.sugar+' sugar',o.ice&&o.ice+' ice',...(o.toppings||[])].filter(Boolean).join(' · ');}
async function renderRestaurant(id){const userId=state.user?.id;const {restaurant:r,menu}=await api(`/api/restaurants/${encodeURIComponent(id)}`);if(!currentView('menu/'+id,userId))return;state.menu=menu;state.restaurant=r;const categories=[...new Set(menu.map(i=>i.category))];setMain(`<button class="back-button" data-action="explore">${icon('arrow-left')} Back to your neighborhood</button><img class="restaurant-banner" src="${attr(safeImage(r.image))}" alt="${attr(r.name)}"><div class="detail-heading"><div class="section-eyebrow">YOUR NEIGHBORHOOD FAVORITES</div><h1 style="margin-top:8px">${esc(r.name)}</h1><p class="muted" style="font-size:11px">${esc(r.description)}</p><div class="detail-meta"><span>${icon('star')}${r.rating==null?'New':Number(r.rating).toFixed(1)} (${num(r.review_count)} reviews)</span><span>${icon('clock')}${num(r.delivery_minutes)}–${num(r.delivery_minutes+10)} min</span><span>${icon('pin')}${esc(r.address)}</span>${status(r.accepting_orders?'open':'closed')}</div></div>${!r.accepting_orders?'<div class="form-error">This restaurant is taking a break. Please choose another spot for now.</div>':''}${categories.map(cat=>`<h2 class="category-label">${esc(cat)}</h2><div class="menu-grid">${menu.filter(i=>i.category===cat).map(i=>`<button class="menu-card" data-action="dish" data-id="${attr(i.id)}" ${!i.available||!r.accepting_orders?'disabled':''}><div class="menu-card-info"><h3>${esc(i.name)}</h3><div class="menu-description">${esc(i.description)}</div><div class="menu-card-foot"><strong>${money(i.price)}</strong>${i.available?'<span class="add-round">+</span>':'<span class="status">Sold out</span>'}</div></div><img src="${attr(safeImage(i.image))}" alt="${attr(i.name)}" loading="lazy"></button>`).join('')}</div>`).join('')||empty('A fresh menu is on the way','This restaurant is preparing something good. Check back soon.','explore','Explore other restaurants','utensils')}`);}
async function showDish(id,cartId=null){if(!isCustomer())return;const userId=state.user.id;let item=state.menu?.find(i=>i.id===id);if(!item)item=(await api(`/api/menu/${encodeURIComponent(id)}`)).item;if(!isCustomer()||state.user.id!==userId)return;state.dish=item;state.editCartId=cartId;const cartItem=state.cart.items.find(i=>i.id===cartId);const o=cartItem?.options||{};const options=item.options||{};showModal(`<img class="modal-photo" src="${attr(safeImage(item.image))}" alt="${attr(item.name)}"><div class="modal-body-custom"><div class="section-eyebrow">MAKE IT JUST RIGHT</div><h2 id="modal-title" style="margin-top:8px">${esc(item.name)}</h2><p>${esc(item.description)}</p><form id="dish-form"><input type="hidden" name="menu_item_id" value="${attr(item.id)}">${options.sizes?.length?`<div class="form-field"><label class="field-label">Pick your size</label><div class="choice-row">${options.sizes.map((s,n)=>`<label class="option-label"><input type="radio" name="size" value="${attr(s.name)}" ${o.size===s.name||!o.size&&!n?'checked':''}>${esc(s.name)}${s.price?`<small>+${money(s.price)}</small>`:''}</label>`).join('')}</div></div>`:''}${['sugar','ice'].map(key=>options[key]?.length?`<div class="form-field"><label class="field-label" for="dish-${key}">${key==='sugar'?'Sweetness level':'Ice level'}</label><select class="form-select" id="dish-${key}" name="${key}">${options[key].map(s=>`<option ${o[key]===s?'selected':''}>${esc(s)}</option>`).join('')}</select></div>`:'').join('')}${options.toppings?.length?`<div class="form-field"><label class="field-label">A little extra? <span class="muted" style="font-weight:400">Optional</span></label><div class="choice-row">${options.toppings.map(t=>`<label class="option-label"><input type="checkbox" name="toppings" value="${attr(t.name)}" ${(o.toppings||[]).includes(t.name)?'checked':''}>${esc(t.name)} <small>+${money(t.price)}</small></label>`).join('')}</div></div>`:''}<div class="form-field"><label class="field-label" for="dish-note">Anything we should know? <span class="muted" style="font-weight:400">Optional</span></label><textarea class="form-control" name="note" id="dish-note" maxlength="300" rows="2" placeholder="No onions, extra delicious…">${esc(cartItem?.note||'')}</textarea><p class="field-hint">Food allergies? Please contact the restaurant before ordering. Maximum 300 characters.</p></div><div class="modal-actions"><div class="quantity-control"><button type="button" data-action="dish-qty" data-step="-1" aria-label="Decrease quantity">−</button><input type="number" name="quantity" id="dish-quantity" min="1" max="99" value="${cartItem?.quantity||1}" aria-label="Dish quantity" style="width:25px;border:0;background:none;text-align:center;-moz-appearance:textfield"><button type="button" data-action="dish-qty" data-step="1" aria-label="Increase quantity">+</button></div><button type="submit" class="primary-button"><span>${cartId?'Update basket':'Add to basket'}</span><span id="dish-total">${money(item.price)}</span></button></div></form></div>`);updateDishTotal();}
function dishPayload(form){const fd=new FormData(form);return {menu_item_id:state.dish.id,quantity:Number(fd.get('quantity')),note:fd.get('note'),options:{...(fd.get('size')?{size:fd.get('size')}:{}),...(fd.get('sugar')?{sugar:fd.get('sugar')}:{}),...(fd.get('ice')?{ice:fd.get('ice')}:{}),toppings:fd.getAll('toppings')}};}
function updateDishTotal(){const form=$('#dish-form');if(!form||!state.dish)return;const p=dishPayload(form),o=state.dish.options||{};let price=Number(state.dish.price);price+=Number(o.sizes?.find(s=>s.name===p.options.size)?.price||0);for(const t of o.toppings||[])if(p.options.toppings.includes(t.name))price+=Number(t.price);$('#dish-total').textContent=money(price*p.quantity);}
function showAccount(){if(!state.user)return redirectToSignIn();const u=state.user;showModal(`<div class="modal-body-custom"><h2 id="modal-title">Your little corner.</h2><div class="account-detail" style="margin-top:24px"><span class="avatar">${esc(u.name.charAt(0))}</span><div><strong>${esc(u.name)}</strong><p>${esc(u.email)}</p><p>${esc(title(u.role))} account</p></div></div><div class="account-menu">${u.role==='customer'?`<button data-action="account-orders">${icon('bag')}Your orders</button><button data-action="profile">${icon('user')}Profile & saved addresses</button><button data-action="address">${icon('pin')}Delivery details</button>`:`<button data-action="workspace">${icon(u.role==='driver'?'bike':u.role==='restaurant'?'store':'chart')}Open ${esc(u.role)} workspace</button>`}<button data-action="logout">${icon('logout')}Sign out</button></div></div>`);}
async function showProfile(){
  if(!requireCustomer())return;
  const u=state.user,addresses=await refreshAddressBook();
  if(state.user?.id!==u.id)return;
  showModal(`<div class="modal-body-custom"><div class="section-eyebrow">YOUR LITTLE CORNER</div><h2 id="modal-title" style="margin-top:10px">Profile & saved addresses</h2><form id="profile-form"><div class="form-field"><label class="field-label" for="profile-name">Full name</label><input class="form-control" id="profile-name" name="name" value="${attr(u.name)}" required minlength="2" maxlength="120"></div><div class="form-field"><label class="field-label" for="profile-phone">Phone number</label><input class="form-control" id="profile-phone" name="phone" type="tel" value="${attr(u.phone||'')}" maxlength="30"></div><button class="primary-button" type="submit" style="width:100%">Save profile ${icon('check')}</button></form><div class="section-heading" style="margin-top:28px"><div><h3>Delivery addresses</h3><p>Choose your default or remove an old address.</p></div><button class="secondary-button" data-action="address">${icon('plus')}Add address</button></div>${addresses.length?addresses.map(a=>`<div class="panel-card"><div class="order-head"><strong>${esc(a.label)} ${a.is_default?'<span class="status active">Default</span>':''}</strong>${!a.is_default?`<button class="small-text-button" data-action="address-default" data-id="${attr(a.id)}">Make default</button>`:''}</div><p>${esc(a.address)}</p><p class="muted">${esc(a.phone||'No phone number')}</p><button class="danger-button" data-action="address-delete" data-id="${attr(a.id)}">Remove address</button></div>`).join(''):empty('No saved addresses yet','Save an address while adding your delivery details.','address','Add an address','pin')}</div>`);
}
function showAddress(continueToCheckout=false){
  if(!requireCustomer())return;
  const address=state.address;
  showModal(`<div class="modal-body-custom">
    <div class="section-eyebrow">GOOD FOOD, RIGHT TO YOUR DOOR</div>
    <h2 id="modal-title" style="margin-top:10px">Delivery details</h2>
    <form id="address-form" data-next="${continueToCheckout?'checkout':''}">
      ${state.addressBook.length?`<div class="form-field"><label class="field-label" for="saved-address-select">Use a saved address</label><select class="form-select" id="saved-address-select" name="saved_address_id"><option value="">Enter or edit an address</option>${state.addressBook.map(a=>`<option value="${attr(a.id)}" ${state.address?.id===a.id?'selected':''}>${esc(a.label)}${a.is_default?' · Default':''} — ${esc(a.address)}</option>`).join('')}</select></div>`:''}
      <div class="form-field">
        <label class="field-label" for="address-map">Choose delivery point on map</label>
        <div id="address-map" class="address-picker-map" role="application" aria-label="Map picker. Click or drag the marker to choose your delivery point."><div class="map-placeholder">${icon('pin')}Loading map…</div></div>
        <p class="field-hint">Click the map or drag the pin to your delivery point. Map tiles and selected coordinates are handled by OpenStreetMap.</p>
      </div>
      <div class="form-field">
        <button type="button" class="secondary-button" data-action="locate-address">${icon('pin')} Use my current location</button>
        <p class="field-hint">GPS works on localhost or HTTPS. Allow browser location access; OpenStreetMap then looks up a matching address using your coordinates. Check the result and add your unit or apartment number.</p>
        <p class="field-hint delivery-location-status" id="address-location-status" role="status" hidden></p>
      </div>
      <div class="form-field delivery-address-field">
        <label class="field-label" for="address-name">Delivery address</label>
        <textarea class="form-control" id="address-name" name="address" rows="2" required minlength="5" maxlength="300" autocomplete="street-address" placeholder="Street address, building or apartment">${esc(address?.address||'')}</textarea>
      </div>
      <details class="form-field" id="address-coordinates">
        <summary class="field-label">Map coordinates</summary>
        <p class="field-hint">Your device fills these automatically. You can also enter the latitude and longitude of your delivery location.</p>
        <div class="form-row">
          <div class="form-field"><label class="field-label" for="address-lat">Latitude</label><input class="form-control" id="address-lat" type="number" step="any" name="lat" value="${attr(address?.lat??'')}"></div>
          <div class="form-field"><label class="field-label" for="address-lng">Longitude</label><input class="form-control" id="address-lng" type="number" step="any" name="lng" value="${attr(address?.lng??'')}"></div>
        </div>
      </details>
      <div class="form-field"><label class="field-label" for="address-phone">Delivery phone number <span class="muted">Optional</span></label><input class="form-control" id="address-phone" type="tel" name="phone" value="${attr(address?.phone||state.user?.phone||'')}" maxlength="30" placeholder="e.g. 0901234567" autocomplete="tel"></div>
      <label class="option-label" style="display:inline-flex;margin:0 0 16px"><input type="checkbox" name="save_address">Save this address to my address book</label>
      <div class="form-field"><label class="field-label" for="address-label">Address label</label><input class="form-control" id="address-label" name="address_label" maxlength="60" value="Home" placeholder="Home, Work…"></div>
      <button type="submit" class="primary-button" style="width:100%">${continueToCheckout?'Save and continue':'Save delivery details'} ${icon('check')}</button>
    </form>
  </div>`);
  requestAnimationFrame(()=>initializeAddressMap());
}
function addressLocationStatus(form,message,error=false){
  const line=$('#address-location-status',form);
  line.textContent=message;
  line.hidden=false;
  line.classList.toggle('location-error',error);
}
function addressFormActive(form){
  return $('#address-form')===form&&!$('#app-modal').hidden;
}
function disposeAddressMap(){
  clearTimeout(state.addressLookupTimer);
  state.addressLookupTimer=null;
  state.addressLookupId++;
  if(state.addressMap)state.addressMap.remove();
  state.addressMap=null;
  state.addressMarker=null;
}
async function lookupAddressAt(form,lat,lng,lookupId){
  if(!addressFormActive(form)||lookupId!==state.addressLookupId)return;
  addressLocationStatus(form,'Looking up the selected address…');
  try{
    const result=await api('/api/delivery/reverse-geocode',{method:'POST',body:{lat,lng}});
    if(!addressFormActive(form)||lookupId!==state.addressLookupId)return;
    $('#address-name',form).value=result.address.slice(0,300);
    addressLocationStatus(form,'Address found. Check it and add your building, unit or apartment number before saving.');
  }catch(error){
    if(addressFormActive(form)&&lookupId===state.addressLookupId)
      addressLocationStatus(form,`Coordinates are selected, but the address lookup failed: ${errorText(error)} Enter or edit the address manually.`,true);
  }
}
function selectAddressOnMap(lat,lng){
  const form=$('#address-form');
  if(!form||!validDeliveryCoordinates(lat,lng))return;
  $('#address-lat',form).value=lat.toFixed(6);
  $('#address-lng',form).value=lng.toFixed(6);
  setAddressMarker(lat,lng);
  state.addressMap?.setView([lat,lng],Math.max(16,state.addressMap.getZoom()),{animate:true});
  clearTimeout(state.addressLookupTimer);
  const lookupId=++state.addressLookupId;
  addressLocationStatus(form,'Delivery point selected. Looking up its street address…');
  state.addressLookupTimer=setTimeout(()=>lookupAddressAt(form,lat,lng,lookupId),500);
}
function setAddressMarker(lat,lng){
  if(!state.addressMap)return;
  const point=[lat,lng];
  if(state.addressMarker)state.addressMarker.setLatLng(point);
  else{
    state.addressMarker=L.marker(point,{draggable:true}).addTo(state.addressMap);
    state.addressMarker.on('dragend',event=>{
      const position=event.target.getLatLng();
      selectAddressOnMap(position.lat,position.lng);
    });
  }
}
function initializeAddressMap(){
  const form=$('#address-form');
  const container=$('#address-map',form||document);
  if(!form||!container||!addressFormActive(form))return;
  if(!window.L){container.innerHTML='<div class="map-placeholder">Map unavailable. Use GPS or enter your address and coordinates manually.</div>';return;}
  const hasSavedPoint=state.address?.lat!=null&&state.address?.lng!=null&&validDeliveryCoordinates(Number(state.address.lat),Number(state.address.lng));
  const center=hasSavedPoint?[Number(state.address.lat),Number(state.address.lng)]:[10.7769,106.7009];
  try{
    const map=L.map(container,{scrollWheelZoom:false}).setView(center,hasSavedPoint?16:13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
      maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    state.addressMap=map;
    if(hasSavedPoint)setAddressMarker(center[0],center[1]);
    map.on('click',event=>selectAddressOnMap(event.latlng.lat,event.latlng.lng));
    if(hasSavedPoint)state.addressMarker.bindPopup(document.createTextNode('Delivery point'));
    $('#address-name',form).addEventListener('input',()=>{
      clearTimeout(state.addressLookupTimer);
      state.addressLookupTimer=null;
      state.addressLookupId++;
    });
    setTimeout(()=>{if(state.addressMap===map)map.invalidateSize();},100);
  }catch{
    container.innerHTML='<div class="map-placeholder">Map unavailable. Use GPS or enter your address and coordinates manually.</div>';
  }
}
async function locateDeliveryAddress(button){
  const form=button.closest('#address-form');
  if(!form||!requireCustomer())return;
  const userId=state.user.id;
  const isActive=()=>state.user?.id===userId&&$('#address-form')===form&&!$('#app-modal').hidden;
  if(!navigator.geolocation){
    addressLocationStatus(form,'Location is unavailable in this browser. Enter your address and map coordinates manually.',true);
    return;
  }
  const submit=$('[type=submit]',form);
  button.disabled=submit.disabled=true;
  try{
    addressLocationStatus(form,'Finding your device location… Allow location access if your browser asks.');
    const locate=options=>new Promise((resolve,reject)=>navigator.geolocation.getCurrentPosition(resolve,reject,options));
    let position;
    try{
      position=await locate({enableHighAccuracy:true,timeout:15000,maximumAge:30000});
    }catch(error){
      if(error?.code===1)throw error;
      position=await locate({enableHighAccuracy:false,timeout:15000,maximumAge:60000});
    }
    if(!isActive())return;
    const {coords}=position;
    if(!validDeliveryCoordinates(coords.latitude,coords.longitude))throw new Error('Invalid device coordinates');
    clearTimeout(state.addressLookupTimer);
    state.addressLookupTimer=null;
    const lookupId=++state.addressLookupId;
    $('#address-lat',form).value=coords.latitude.toFixed(6);
    $('#address-lng',form).value=coords.longitude.toFixed(6);
    setAddressMarker(coords.latitude,coords.longitude);
    state.addressMap?.setView([coords.latitude,coords.longitude],16,{animate:true});
    await lookupAddressAt(form,coords.latitude,coords.longitude,lookupId);
    if(!isActive())return;
    $('#address-name',form).focus();
  }catch(error){
    if(isActive()){
      if(error?.code===1)addressLocationStatus(form,'Location permission was denied. Allow it in your browser settings, then try again or enter the address manually.',true);
      else if(error?.code===2||error?.code===3)addressLocationStatus(form,'Could not get a GPS fix. Check that location services are on, then try again or enter the address manually.',true);
      else if(error?.message==='Invalid device coordinates')addressLocationStatus(form,'Your device returned invalid coordinates. Try again or enter your address manually.',true);
      else addressLocationStatus(form,`Coordinates are ready, but the address lookup failed: ${errorText(error)} Enter or edit the address manually.`,true);
    }
  }finally{
    button.disabled=submit.disabled=false;
  }
}
async function showCheckout(restaurantId){
  if(!requireCustomer()||!state.cart.item_count)return;
  const group=state.cart.groups.find(item=>item.restaurant_id===restaurantId);
  if(!group){toast('Choose a restaurant that has dishes in your basket.',true);return;}
  state.pendingCheckoutRestaurantId=restaurantId;
  if(!state.address)return showAddress(true);
  let q;
  try{q=await refreshQuote(restaurantId);}catch(e){toast(errorText(e),true);return;}
  if(!q)return;
  renderBasket();
  showModal(`<div class="modal-body-custom"><div class="section-eyebrow">ONE RESTAURANT PER ORDER</div><h2 id="modal-title" style="margin-top:10px">A good meal is on its way.</h2><p>This order is from ${esc(group.restaurant_name)}. Dishes from other restaurants will remain in your basket.</p><form id="checkout-form"><input type="hidden" name="restaurant_id" value="${attr(restaurantId)}"><div class="form-field"><span class="field-label">Delivery address</span><p class="confirmed-delivery-address">${esc(state.address.address)}</p><button type="button" class="small-text-button" data-action="address" data-next="checkout">Change delivery details</button></div><div class="form-field"><label class="field-label" for="checkout-phone">Contact number</label><input id="checkout-phone" name="phone" class="form-control" type="tel" value="${attr(state.address.phone||state.user.phone||'')}" required minlength="8" maxlength="20" autocomplete="tel" placeholder="Your driver will contact you here"></div><div class="form-field"><label class="field-label" for="checkout-note">Delivery note <span class="muted">Optional</span></label><textarea id="checkout-note" class="form-control" name="note" maxlength="300" rows="2" placeholder="Building, floor, a little direction…"></textarea></div><label class="field-label">How would you like to pay?</label><div class="choice-row"><label class="option-label"><input name="payment_method" type="radio" value="cod" checked>${icon('cash')}Cash on delivery</label><label class="option-label"><input name="payment_method" type="radio" value="online">${icon('card')}Online sandbox</label></div><p class="field-hint">Online payments use a clearly labeled local test gateway. No bank or card information is collected.</p><div class="checkout-summary">${q.groups.map(g=>`<div class="total-row"><span>${esc(g.restaurant_name)}<small style="display:block;font-size:8px;margin-top:3px">${money(g.subtotal)} food + ${money(g.delivery_fee)} delivery${g.discount?' − '+money(g.discount)+' savings':''}</small></span><span>${money(g.total)}</span></div>`).join('')}<div class="total-row grand"><span>Total to pay</span><span>${money(q.total)}</span></div></div><button class="primary-button" type="submit" style="width:100%;justify-content:space-between"><span>Place this restaurant order</span><span>${money(q.total)} ${icon('arrow-right')}</span></button><p class="field-hint" style="text-align:center;margin-top:12px">One restaurant per order. You can place another restaurant order from your remaining basket afterward.</p></form></div>`);
}
function workspaceHeading(heading,description,extra=''){return `<div class="workspace-heading"><div><div class="section-eyebrow" style="margin-bottom:9px">YOUR GATHER NEIGHBORHOOD</div><h1>${esc(heading)}</h1><p>${esc(description)}</p></div>${extra}</div>`;}
function metric(label,value,note=''){return `<div class="metric"><small>${esc(label)}</small><strong>${esc(value)}</strong>${note?`<p>${esc(note)}</p>`:''}</div>`;}
function orderCard(o,{actions=''}={}){const restaurants=(o.suborders||[]).map(s=>s.restaurant_name).join(' + ');return `<article class="panel-card order-card" data-order="${attr(o.id)}" tabindex="0" role="link" aria-label="View order ${attr(o.code)}"><div class="order-head"><div><strong>${esc(o.code)}</strong><div class="order-date">${date(o.created_at)}</div></div>${status(o.status)}</div><div class="order-restaurants">${esc(restaurants||'Your restaurant order')}</div><p>${esc(o.address)}</p><div class="order-foot"><span>${(o.suborders||[]).reduce((n,s)=>n+(s.items||[]).reduce((sum,i)=>sum+i.quantity,0),0)} items · ${esc(title(o.payment_method))} ${status(o.payment_status)}</span><strong>${money(o.payable_total??o.total)}</strong></div>${actions}</article>`;}
async function renderOrders(){if(!state.user)return redirectToSignIn();if(state.user.role!=='customer'){setMain(workspaceHeading('Your workspace is ready.','Manage the part of the neighborhood that makes you, you.')+empty('Let’s get to work',`Your ${state.user.role} account has its own tools and dashboard.`,'workspace','Open workspace','store'));return;}const userId=state.user.id;const {orders}=await api('/api/orders');if(!currentView('orders',userId))return;state.orders=orders;const active=orders.filter(o=>!['delivered','cancelled','rejected'].includes(o.status)),past=orders.filter(o=>['delivered','cancelled','rejected'].includes(o.status));setMain(workspaceHeading('Your good food, on the way.','From the first bite to the next favorite. It’s all here.',`<button class="secondary-button" data-action="refresh-orders">${icon('refresh')} Refresh</button>`)+ (orders.length?`${active.length?`<h2 class="category-label">On the way <span class="count-text">${active.length} orders</span></h2>${active.map(o=>orderCard(o)).join('')}`:''}${past.length?`<h2 class="category-label">Good meals gone by</h2>${past.map(o=>orderCard(o)).join('')}`:''}`:empty('Your first good meal is waiting','Your orders will appear here, from the moment your favorite restaurant receives them.','explore','Find something delicious','bag')));}
async function renderTracking(id,{silent=false}={}){if(!silent){clearInterval(state.poll);state.poll=null;}if(!state.user)return redirectToSignIn();const userId=state.user.id;const {order:o}=await api(`/api/orders/${encodeURIComponent(id)}`);if(!currentView('orders/'+id,userId))return;state.currentOrder=o;if(silent){const marker=$('#tracking-live-status');if(marker)marker.innerHTML=trackingDriver(o);if(state.map)updateMap(o);const signature=JSON.stringify([o.status,o.payment_status,o.suborders.map(s=>s.status),o.events.length]);if(state.trackSignature!==signature){clearInterval(state.poll);state.poll=null;await renderTracking(id); }return;}state.trackSignature=JSON.stringify([o.status,o.payment_status,o.suborders.map(s=>s.status),o.events.length]);const cancelled=['cancelled','rejected'].includes(o.status);const canCancel=['pending','awaiting_payment','payment_failed','accepted'].includes(o.status);setMain(`<button class="back-button" data-action="orders">${icon('arrow-left')} Your orders</button>${workspaceHeading(o.status==='delivered'?'A little delicious, delivered.':cancelled?'Let’s find your next good meal.':'Something good is on the way.',`Order ${o.code} · ${date(o.created_at)}`,status(o.status))}<div class="panel-card"><div class="order-head"><div><strong>${esc((o.suborders||[]).map(s=>s.restaurant_name).join(' + '))}</strong><p style="margin-top:6px">${esc(o.address)}</p></div><strong>${money(o.payable_total??o.total)}</strong></div><div id="tracking-live-status" style="margin-top:16px">${trackingDriver(o)}</div>${o.trip?`<h3 class="detail-subheading">Pickup route <span class="muted" style="font-weight:400">(geographic estimate)</span></h3><div class="route-map-legend"><span><i style="background:#4c89b1"></i>Tài xế</span><span><i style="background:#b9a15e"></i>Điểm lấy hàng</span><span><i style="background:#287b4b"></i>Địa điểm giao</span><span><i style="background:#287b4b;height:5px;border-radius:3px"></i>Đường đến khách</span></div><div id="tracking-map" class="tracking-map" aria-label="Delivery tracking map"><div class="map-placeholder">${icon('pin')} Loading delivery map…</div></div>`:''}${o.payment_method==='online'&&['pending','failed','unpaid'].includes(o.payment_status)?`<div class="form-error">Your online payment ${o.payment_status==='failed'?'did not go through':'is awaiting confirmation'}. Restaurants receive your order once payment succeeds.<button class="secondary-button" data-action="retry-payment" data-id="${attr(o.id)}" style="margin-top:10px">Continue sandbox payment ${icon('arrow-right')}</button></div>`:''}${o.refund_amount?`<div class="form-success">${money(o.refund_amount)} was credited for cancelled or rejected restaurant items. Final amount payable: ${money(o.payable_total??o.total)}.</div>`:''}</div><div class="tracking-grid"><section class="panel-card"><h3>Your delivery story</h3><div class="timeline">${(o.events||[]).slice().reverse().map(e=>`<div class="timeline-item"><strong>${esc(e.message||title(e.status))}</strong><small>${date(e.created_at)}</small></div>`).join('')||'<p>Your order has been created.</p>'}</div></section><section class="panel-card"><h3>A little of everything</h3>${o.suborders.map(s=>`<div class="detail-subheading">${esc(s.restaurant_name)} ${status(s.status)}</div>${(s.items||[]).map(i=>`<div class="order-item-line"><span>${i.quantity} × ${esc(i.name)}<small>${esc(optionText(i.options))}${i.note?' · '+esc(i.note):''}</small></span><span>${money(i.line_total)}</span></div>`).join('')}<div class="total-row" style="font-size:9px"><span>Restaurant delivery fee</span><span>${money(s.delivery_fee)}</span></div>`).join('')}<hr class="basket-divider"><div class="total-row"><span>Food subtotal</span><span>${money(o.subtotal)}</span></div><div class="total-row"><span>Delivery fees</span><span>${money(o.delivery_fee)}</span></div>${o.discount?`<div class="total-row"><span>Savings</span><span>−${money(o.discount)}</span></div>`:''}<div class="total-row grand"><span>Total</span><span>${money(o.total)}</span></div><p>${esc(title(o.payment_method))} · ${esc(title(o.payment_status))}</p></section></div>${o.can_review?`<div class="panel-card"><h3>A little feedback goes a long way.</h3><p>Tell us about your meal and the person who brought it to you.</p><div class="btn-row" style="margin-top:13px">${o.suborders.filter(s=>s.status==='delivered'&&!o.reviews.some(r=>r.target_type==='restaurant'&&r.target_id===s.restaurant_id)).map(s=>`<button class="secondary-button" data-action="review" data-order-id="${attr(o.id)}" data-target="${attr(s.restaurant_id)}" data-type="restaurant" data-name="${attr(s.restaurant_name)}">${icon('star')}Review ${esc(s.restaurant_name)}</button>`).join('')}${o.trip?.driver&&!o.reviews.some(r=>r.target_type==='driver'&&r.target_id===o.trip.driver.id)?`<button class="secondary-button" data-action="review" data-order-id="${attr(o.id)}" data-target="${attr(o.trip.driver.id)}" data-type="driver" data-name="${attr(o.trip.driver.name)}">${icon('star')}Review your driver</button>`:''}</div></div>`:''}${(o.reviews||[]).length?`<div class="panel-card"><h3>Your good food stories</h3>${o.reviews.map(r=>`<div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><p>${esc(r.comment||'Thanks for sharing your rating.')}</p>`).join('')}</div>`:''}${canCancel&&state.user.role==='customer'?`<button class="small-text-button" data-action="cancel-order" data-id="${attr(o.id)}">Need to cancel this order?</button>`:''}`);if(o.trip)initializeMap(o);if(!['delivered','cancelled','rejected'].includes(o.status))state.poll=setInterval(()=>renderTracking(id,{silent:true}).catch(e=>{const el=$('#tracking-live-status');if(el)el.innerHTML=`<div class="form-error">Tracking connection interrupted. ${esc(errorText(e))} We’ll try again in 5 seconds.</div>`;}),5000);}
function trackingDriver(o){
  const driver=o.trip?.driver;
  if(!driver)return `<div class="gps-status">${icon('bike')} ${o.status==='delivered'?'Your delivery is complete. Thank you for gathering with us.':['cancelled','rejected'].includes(o.status)?'This order is no longer active.':'We’ll connect your order to a nearby driver when your restaurants are ready.'}</div>`;
  const hasGps=Number.isFinite(driver.lat)&&Number.isFinite(driver.lng);
  const age=driver.last_location_at?Math.max(0,Math.floor((Date.now()-new Date(driver.last_location_at))/1000)):null;
  const rating=driver.rating==null?'New driver':`★ ${Number(driver.rating).toFixed(1)} (${num(driver.review_count)} reviews)`;
  return `<div class="gps-status">${icon('bike')} <strong>${esc(driver.name)}</strong> · ${esc(rating)} ${driver.phone?`· ${esc(driver.phone)}`:''}<br>${o.status==='delivered'?'Delivery complete.':hasGps?`Location updated ${age===null?'recently':age+' seconds ago'}${age>20?' · Location is stale; your driver may have a connection issue.':''}.`:'Waiting for your driver to share their GPS location.'}</div>`;
}
function disposeMap(){if(state.mapAnimation)cancelAnimationFrame(state.mapAnimation);if(state.map){state.map.remove();state.map=null;}state.mapMarkers=[];state.mapDriverMarker=null;state.mapDeliveryRoute=null;state.mapAnimation=null;state.mapFollowing=true;state.mapFitDone=false;}
function initializeMap(o,{containerId='tracking-map'}={}){
  const container=document.getElementById(containerId);
  if(!container)return;
  if(!window.L){container.innerHTML='<div class="map-placeholder">Map unavailable. Your delivery status continues to update above.</div>';return;}
  try{
    disposeMap();
    const map=L.map(container,{scrollWheelZoom:false}).setView([o.lat,o.lng],13);
    map.on('dragstart',()=>{state.mapFollowing=false;});
    map.on('zoomstart',()=>{state.mapFollowing=false;});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
    state.map=map;updateMap(o);
    setTimeout(()=>{if(state.map===map)map.invalidateSize();},200);
  }catch{container.innerHTML='<div class="map-placeholder">Map unavailable. Your delivery details remain below.</div>';}
}
function updateMap(o){
  if(!state.map)return;
  state.mapMarkers.forEach(marker=>marker.remove());state.mapMarkers=[];
  if(state.mapDeliveryRoute){state.mapDeliveryRoute.remove();state.mapDeliveryRoute=null;}
  const positions=[];
  const valid=(lat,lng)=>Number.isFinite(lat)&&Number.isFinite(lng);
  const add=(lat,lng,label,color,stopNumber=null)=>{
    if(!valid(lat,lng))return;
    const marker=L.circleMarker([lat,lng],{radius:stopNumber?11:8,color:'#fff',weight:3,fillColor:color,fillOpacity:1}).addTo(state.map);
    marker.bindPopup(document.createTextNode(label));
    if(stopNumber)marker.bindTooltip(String(stopNumber),{permanent:true,direction:'center',className:'route-stop-label'});
    state.mapMarkers.push(marker);positions.push([lat,lng]);
  };
  const pickups=[...(o.trip?.pickups||[])].sort((a,b)=>a.sequence-b.sequence);
  add(o.lat,o.lng,'Customer drop-off','#287b4b');
  pickups.forEach(p=>add(p.lat,p.lng,`Stop ${p.sequence}: ${p.restaurant_name}${p.picked_up?' · Picked up':' · Pickup'}`,p.picked_up?'#a6b49a':'#b9a15e',p.sequence));
  const driver=o.trip?.driver;
  if(driver&&valid(driver.lat,driver.lng)){
    positions.push([driver.lat,driver.lng]);
    if(state.mapAnimation)cancelAnimationFrame(state.mapAnimation);
    if(!state.mapDriverMarker){
      const driverIconFactory=L.divIcon({
        className:'live-driver-marker',
        html:`<span class="live-driver-pulse"></span><span class="live-driver-icon">${icon('bike')}</span><span class="live-driver-label">Tài xế</span>`,
        iconSize:[58,58],
        iconAnchor:[29,29]
      });
      state.mapDriverMarker=L.marker([driver.lat,driver.lng],{icon:driverIconFactory,zIndexOffset:1000}).addTo(state.map);
      state.mapDriverMarker.bindPopup(document.createTextNode(driver.name+' · Tài xế đang di chuyển'));
    }else{
      const start=state.mapDriverMarker.getLatLng();
      const end=L.latLng(driver.lat,driver.lng);
      const bearing=Math.atan2(end.lng-start.lng,end.lat-start.lat)*180/Math.PI;
      const element=state.mapDriverMarker.getElement();
      const driverIcon=element?.querySelector('.live-driver-icon');
      if(driverIcon)driverIcon.style.setProperty('--driver-heading',`${bearing}deg`);
      const startTime=performance.now();
      const duration=4200;
      const animate=(now)=>{
        if(!state.map||!state.mapDriverMarker?.getElement?.())return;
        const progress=Math.min(1,(now-startTime)/duration);
        const eased=1-Math.pow(1-progress,3);
        const lat=start.lat+(end.lat-start.lat)*eased;
        const lng=start.lng+(end.lng-start.lng)*eased;
        state.mapDriverMarker.setLatLng([lat,lng]);
        if(state.mapFollowing)state.map.panTo([lat,lng],{animate:false});
        if(progress<1)state.mapAnimation=requestAnimationFrame(animate);
      };
      state.mapAnimation=requestAnimationFrame(animate);
    }
  }
  // The estimate follows the actual dispatch stop order, excluding completed pickups.
  const itinerary=[];
  if(driver&&valid(driver.lat,driver.lng))itinerary.push([driver.lat,driver.lng]);
  pickups.filter(p=>!p.picked_up&&valid(p.lat,p.lng)).forEach(p=>itinerary.push([p.lat,p.lng]));
  if(valid(o.lat,o.lng))itinerary.push([o.lat,o.lng]);
  if(itinerary.length>1){
    const estimate=L.polyline(itinerary,{
      color:'#6d9253',
      weight:3,
      dashArray:'8 9',
      opacity:.75
    }).addTo(state.map);
    state.mapMarkers.push(estimate);
  }
  if(driver&&valid(driver.lat,driver.lng)&&valid(o.lat,o.lng)&&o.trip?.status==='delivering'){
    state.mapDeliveryRoute=L.polyline([[driver.lat,driver.lng],[o.lat,o.lng]],{
      color:'#287b4b',
      weight:7,
      opacity:.95,
      lineCap:'round',
      lineJoin:'round'
    }).addTo(state.map);
    state.mapDeliveryRoute.bringToBack();
  }
  if(positions.length>1&&!state.mapFitDone){state.map.fitBounds(L.latLngBounds(positions),{padding:[35,35],maxZoom:15});state.mapFitDone=true;}
}
async function renderPayment(id){
  if(!state.user)return redirectToSignIn();
  const userId=state.user.id,{payment:p}=await api(`/api/payments/${encodeURIComponent(id)}`);
  if(!currentView('payment/'+id,userId))return;
  setMain(workspaceHeading('Thanh toán thử nghiệm','QR mô phỏng hiển thị số tiền và mã tham chiếu của đơn hàng.')+`<div class="panel-card payment-page" style="max-width:640px;margin:0 auto;padding:28px"><div class="payment-sandbox">${icon('shield')}<strong>VietQR demo — không phải mã chuyển khoản thật</strong>Thông tin ngân hàng và tài khoản bên dưới là giả. Mã QR chỉ dùng để xem thử, không tương thích để chuyển tiền qua ứng dụng ngân hàng. Chỉ dùng nút giả lập bên dưới; không chuyển tiền.</div><div class="payment-qr-card"><img class="payment-qr" src="${attr(p.qr_url)}" alt="QR demo Gather, không dùng để chuyển khoản thật"><div class="payment-qr-details"><div class="section-eyebrow">SỐ TIỀN CẦN THANH TOÁN</div><strong class="payment-amount">${money(p.amount)}</strong><p>Ngân hàng: <b>DEMO — giả lập</b></p><p>Tài khoản: <b>0000000000 — giả lập</b></p><p>Chủ tài khoản: <b>GATHER DEMO ONLY</b></p><p>Nội dung: <b>${esc(p.id)}</b></p><p>Trạng thái: ${status(p.status)}</p></div></div><div class="total-row grand"><span>Tổng đơn hàng</span><span>${money(p.amount)}</span></div>${p.status!=='pending'?`<button class="primary-button" data-action="track" data-id="${attr(p.order_id)}">Xem đơn hàng ${icon('arrow-right')}</button>${p.status==='failed'?`<button class="secondary-button" style="margin-left:8px" data-action="retry-payment" data-id="${attr(p.order_id)}">Thanh toán lại</button>`:''}`:`<div class="btn-row"><button class="primary-button" data-action="sandbox-payment" data-id="${attr(p.id)}" data-outcome="success">${icon('check')} Giả lập đã thanh toán</button><button class="danger-button" data-action="sandbox-payment" data-id="${attr(p.id)}" data-outcome="failure">${icon('x')} Giả lập thất bại</button></div><p class="field-hint" style="margin-top:20px">Thanh toán thất bại sẽ giữ đơn chưa thanh toán và cho phép thử lại. Thành công chỉ mô phỏng trạng thái trong ứng dụng.</p>`}</div>`);
}
function showReview(data){state.rating=5;showModal(`<div class="modal-body-custom"><div class="section-eyebrow">SPREAD A LITTLE GOOD</div><h2 id="modal-title" style="margin-top:10px">How was ${esc(data.name)}?</h2><p>Your feedback helps your neighborhood get a little better.</p><form id="review-form" data-order="${attr(data.orderId)}" data-target="${attr(data.target)}" data-type="${attr(data.type)}"><label class="field-label">Your rating</label><div class="star-rating" role="group" aria-label="Rating out of five">${[1,2,3,4,5].map(n=>`<button type="button" class="selected" data-action="rating" data-rating="${n}" aria-label="${n} ${n===1?'star':'stars'}" aria-pressed="${n===5}">★</button>`).join('')}</div><p class="stars-note" id="rating-label">5 out of 5 — Loved it</p><div class="form-field"><label class="field-label" for="review-comment">A few words <span class="muted">Optional</span></label><textarea class="form-control" id="review-comment" name="comment" rows="4" maxlength="1000" placeholder="The little things that made your meal…"></textarea></div><button class="primary-button" type="submit" style="width:100%">Share your good food story ${icon('star')}</button></form></div>`);}
async function renderReviews(){if(!state.user)return redirectToSignIn();if(state.user.role!=='customer')return go(state.user.role);const userId=state.user.id;const {orders}=await api('/api/orders');if(!currentView('reviews',userId))return;const reviews=orders.flatMap(o=>(o.reviews||[]).map(r=>({...r,order:o})));setMain(workspaceHeading('Your good food stories.','A little feedback helps local favorites keep doing what they love.')+(reviews.length?reviews.map(r=>`<div class="panel-card"><div class="order-head"><strong>${esc(r.target_type==='restaurant'?r.order.suborders.find(s=>s.restaurant_id===r.target_id)?.restaurant_name||'Restaurant':r.order.trip?.driver?.name||'Your driver')}</strong><span class="muted" style="font-size:9px">${esc(r.order.code)}</span></div><div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><p>${esc(r.comment||'A little rating, a lot of appreciation.')}</p></div>`).join(''):empty('Your first food story is waiting','Once your order arrives, you can rate each restaurant and your driver from the order details.','orders','View my orders','star')));}
function roleGate(role){if(!state.user){redirectToSignIn();return false;}if(state.user.role!==role){setMain(empty('This workspace belongs to another role',`You’re signed in as ${state.user.role}. Open your own workspace or sign in with the right account.`,'account','Your account','lock'));return false;}return true;}
async function renderRestaurantWorkspace({silent=false}={}){if(!roleGate('restaurant'))return;const userId=state.user.id;const d=await api('/api/restaurant/dashboard');if(!currentView('restaurant',userId))return;state.dashboard=d;const tab=state.roleTab;setMain(workspaceHeading(d.restaurant.name,'Your kitchen. Your neighborhood. A little good in every order.',`<label class="driver-toggle"><input type="checkbox" id="restaurant-open" ${d.restaurant.accepting_orders?'checked':''}> Accepting orders</label>`)+`<div class="metrics-grid">${metric('ORDERS TODAY',num(d.stats.orders_today))}${metric('REVENUE TODAY',money(d.stats.revenue_today),'Delivered food revenue')}${metric('AWAITING YOUR KITCHEN',num(d.stats.pending_orders),'New orders to review')}</div><div class="view-tabs">${[['orders','Incoming orders'],['menu','Your menu'],['reports','Revenue & history']].map(([id,label])=>`<button class="${tab===id?'active':''}" data-action="restaurant-tab" data-tab="${id}">${label}</button>`).join('')}</div><div id="restaurant-tab-content">${tab==='menu'?restaurantMenu(d):tab==='reports'?loading():restaurantIncoming(d)}</div>`);if(tab==='reports')await loadReports('#restaurant-tab-content');if(tab==='orders'&&!silent)state.poll=setInterval(()=>{if(!$('#app-modal').hidden)return;renderRestaurantWorkspace({silent:true}).catch(()=>{});},10000);}
function restaurantIncoming(d){const active=d.orders.filter(o=>!['awaiting_payment','payment_failed'].includes(o.status)).filter(o=>o.suborders.some(s=>s.restaurant_id===d.restaurant.id&&!['delivered','cancelled','rejected'].includes(s.status)));if(!active.length)return empty('A little quiet in the kitchen','New paid and cash-on-delivery orders will arrive here. Keep your menu fresh and your kitchen open.',null,'','utensils');return active.map(o=>{const s=o.suborders.find(s=>s.restaurant_id===d.restaurant.id);return `<div class="panel-card"><div class="order-head"><div><strong>${esc(o.code)}</strong><div class="order-date">${date(o.created_at)} · ${esc(o.customer?.name||'Customer')}</div></div>${status(s.status)}</div><div style="margin-top:16px">${s.items.map(i=>`<div class="order-item-line"><span><strong>${i.quantity} × ${esc(i.name)}</strong><small>${esc(optionText(i.options))}${i.note?' · '+esc(i.note):''}</small></span><span>${money(i.line_total)}</span></div>`).join('')}</div>${o.note?`<p style="padding-top:6px">Delivery note: ${esc(o.note)}</p>`:''}<div class="order-foot"><span>${esc(title(o.payment_method))} · ${esc(title(o.payment_status))}</span><strong>${money(s.subtotal)}</strong></div><div class="staff-order-actions">${['pending','pending_acceptance'].includes(s.status)?`<button class="primary-button" data-action="restaurant-status" data-id="${attr(s.id)}" data-status="accepted">${icon('check')}Accept order</button><button class="danger-button" data-action="restaurant-reject" data-id="${attr(s.id)}">Decline with reason</button>`:s.status==='accepted'?`<button class="primary-button" data-action="restaurant-status" data-id="${attr(s.id)}" data-status="preparing">${icon('utensils')}Start preparing</button>`:s.status==='preparing'?`<button class="primary-button" data-action="restaurant-status" data-id="${attr(s.id)}" data-status="ready">${icon('check')}Ready for pickup</button>`:`<span class="muted" style="font-size:10px">${s.status==='ready'?'Ready and waiting for your driver.':'Your driver is taking care of delivery.'}</span>`}</div></div>`;}).join('');}
function restaurantMenu(d){return `<div class="section-heading"><div><h2>A menu full of good things.</h2><p>${d.menu.length} dishes · Update availability instead of removing sold-out dishes.</p></div><button class="primary-button" data-action="new-menu">${icon('plus')}Add a dish</button></div>${d.menu.length?d.menu.map(i=>`<div class="panel-card menu-admin-card"><img src="${attr(safeImage(i.image))}" alt="${attr(i.name)}"><div><h3>${esc(i.name)}</h3><p>${esc(i.code)} · ${esc(i.category)} · ${money(i.price)}</p><span class="status ${i.available?'open':'pending'}" style="margin-top:7px">${i.available?'Available':'Sold out'}</span></div><div class="btn-row"><button class="secondary-button" data-action="edit-menu" data-id="${attr(i.id)}">${icon('edit')}Edit</button><button class="secondary-button" data-action="toggle-menu" data-id="${attr(i.id)}" data-available="${!i.available}">${i.available?'Mark sold out':'Make available'}</button></div></div>`).join(''):empty('Start with a little delicious','Add your first dish to let the neighborhood know what’s cooking.','new-menu','Add a dish','utensils')}`;}
function optionEditorRows(kind,rows){return rows.map(row=>`<div class="customization-option-row"><input class="form-control" name="${kind}_names" aria-label="${kind==='size'?'Size':'Extra'} name" placeholder="${kind==='size'?'e.g. Large':'e.g. Extra egg'}" value="${attr(row.name)}" maxlength="80"><input class="form-control" name="${kind}_prices" aria-label="Additional price in VND" type="number" min="0" max="10000000" step="1" placeholder="+ VND" value="${attr(row.price??0)}"><button type="button" class="icon-button" data-action="menu-option-remove" aria-label="Remove ${kind}">${icon('x')}</button></div>`).join('');}
function showMenuEditor(id){const i=state.dashboard?.menu?.find(i=>i.id===id)||{};showModal(`<div class="modal-body-custom"><div class="section-eyebrow">FRESH FROM YOUR KITCHEN</div><h2 id="modal-title" style="margin-top:10px">${id?'A little menu update.':'Make room for a new favorite.'}</h2><p>Give your dish a name, a price, and the details that make it yours.</p><form id="menu-form" data-id="${attr(id||'')}"><div class="form-row"><div class="form-field"><label class="field-label" for="menu-code">Unique dish code</label><input class="form-control" id="menu-code" name="code" value="${attr(i.code||'')}" required maxlength="30" placeholder="e.g. PHO-01"></div><div class="form-field"><label class="field-label" for="menu-category">Category</label><input class="form-control" id="menu-category" name="category" value="${attr(i.category||'Main dishes')}" required maxlength="80"></div></div><div class="form-field"><label class="field-label" for="menu-name">Dish name</label><input class="form-control" id="menu-name" name="name" value="${attr(i.name||'')}" required minlength="2" maxlength="150"></div><div class="form-field"><label class="field-label" for="menu-description">Ingredients and description</label><textarea class="form-control" id="menu-description" name="description" rows="3" maxlength="1000">${esc(i.description||'')}</textarea></div><div class="form-row"><div class="form-field"><label class="field-label" for="menu-price">Price (VND)</label><input class="form-control" id="menu-price" name="price" type="number" min="1" max="10000000" step="1" required value="${attr(i.price||'')}"></div><div class="form-field"><label class="field-label" for="menu-image">Image URL</label><input class="form-control" id="menu-image" name="image" type="url" value="${attr(i.image||'')}" placeholder="https://…"></div></div><div class="form-field"><label class="option-label" style="display:inline-flex"><input type="checkbox" name="available" ${i.available!==false?'checked':''}>Available to order</label></div><fieldset class="menu-customizations"><legend class="detail-subheading">Make it their own <span class="muted" style="font-weight:400">Optional</span></legend><div class="form-field"><label class="field-label">Sizes and size surcharges</label><div id="size-option-rows">${optionEditorRows('size',i.options?.sizes||[{name:'Regular',price:0}])}</div><button class="small-text-button" type="button" data-action="menu-option-add" data-kind="size">+ Add a size</button></div><div class="form-field"><label class="field-label">Toppings and extras</label><div id="topping-option-rows">${optionEditorRows('topping',i.options?.toppings||[])}</div><button class="small-text-button" type="button" data-action="menu-option-add" data-kind="topping">+ Add an extra</button></div><div class="form-field"><label class="field-label" for="menu-sugar">Sweetness choices</label><input class="form-control" id="menu-sugar" name="sugar_choices" value="${attr((i.options?.sugar||[]).join(', '))}" placeholder="e.g. 100%, 70%, 50%, 0%"><p class="field-hint">Separate choices with commas. Leave empty for dishes without sweetness options.</p></div><div class="form-field"><label class="field-label" for="menu-ice">Ice choices</label><input class="form-control" id="menu-ice" name="ice_choices" value="${attr((i.options?.ice||[]).join(', '))}" placeholder="e.g. Regular, Less ice, No ice"><p class="field-hint">The first choice is the default for customers.</p></div></fieldset><button class="primary-button" type="submit" style="width:100%">${id?'Save dish updates':'Add to your menu'} ${icon('check')}</button></form></div>`);}
async function loadReports(selector,from='',to='',orderStatus='',area='',restaurantId=''){
  const params=new URLSearchParams();
  if(from)params.set('from_date',from);
  if(to)params.set('to_date',to);
  if(orderStatus)params.set('status',orderStatus);
  if(area)params.set('area',area);
  if(restaurantId)params.set('restaurant_id',restaurantId);
  const container=$(selector);
  const d=await api('/api/reports?'+params);
  if(!container||$(selector)!==container)return;
  const s=d.summary,max=Math.max(...(d.daily||[]).map(row=>Number(row.revenue)),1);
  const statusOptions=['awaiting_payment','payment_failed','pending','accepted','preparing','ready','picking_up','picked_up','delivering','delivered','cancelled','rejected','incident'];
  const isAdmin=state.user?.role==='admin',isDriver=state.user?.role==='driver';
  const partnerFilter=isAdmin?`<div class="form-field"><label class="field-label" for="report-partner">Restaurant</label><select class="form-select" id="report-partner" name="restaurant_id"><option value="">All restaurants</option>${(d.partners||[]).map(r=>`<option value="${attr(r.id)}" ${restaurantId===r.id?'selected':''}>${esc(r.name)}</option>`).join('')}</select></div>`:'';
  const statusFilter=`<div class="form-field"><label class="field-label" for="report-status">Order status</label><select class="form-select" id="report-status" name="status"><option value="">All statuses</option>${statusOptions.map(value=>`<option value="${value}" ${orderStatus===value?'selected':''}>${esc(title(value))}</option>`).join('')}</select></div>`;
  const metricCards=isDriver
    ?`${metric('DELIVERED',num(s.successful_deliveries),num(s.failed_deliveries)+' failed / cancelled')}${metric('DELIVERY EARNINGS',money(s.earnings))}${metric('AVERAGE RATING',s.average_rating==null?'New':Number(s.average_rating).toFixed(1),num(s.review_count)+' reviews')}`
    :`${metric('COMPLETED ORDERS',num(s.completed_orders),num(s.total_orders)+' total orders')}${metric(isAdmin?'GMV':'GROSS REVENUE',money(s.gmv??s.gross_revenue))}${metric('CANCELLATION RATE',`${Number(s.cancellation_rate||0).toFixed(2)}%`,num(s.cancelled_orders)+' cancelled / rejected')}`;
  const salesDetails=isDriver
    ?`<div class="total-row"><span>Delivery earnings</span><span>${money(s.earnings)}</span></div><div class="total-row"><span>COD collected</span><span>${money(s.total_cod)}</span></div>`
    :`<div class="total-row"><span>Food revenue</span><span>${money(s.food_revenue)}</span></div><div class="total-row"><span>Delivery fees</span><span>${money(s.delivery_fees)}</span></div><div class="total-row"><span>Discounts</span><span>${money(s.discounts)}</span></div><div class="total-row"><span>Refunds</span><span>${money(s.refunds)}</span></div><div class="total-row"><span>Commission</span><span>${money(s.commission)}</span></div>${isAdmin?`<div class="total-row"><span>New users / partners</span><span>${num(s.new_users)} / ${num(s.new_partners)}</span></div>`:''}`;
  const insights=isDriver?'':`<div class="tracking-grid"><section class="panel-card"><h3>Top dishes</h3>${d.top_dishes?.length?`<div class="table-responsive"><table class="data-table"><thead><tr><th>Dish</th><th>Qty</th><th>Revenue</th></tr></thead><tbody>${d.top_dishes.map(item=>`<tr><td>${esc(item.name)}</td><td>${num(item.quantity)}</td><td>${money(item.revenue)}</td></tr>`).join('')}</tbody></table></div>`:'<p>No completed dish sales in this period.</p>'}</section><section class="panel-card"><h3>Peak ordering hours</h3>${d.peak_hours?.length?d.peak_hours.slice(0,6).map(item=>`<div class="total-row"><span>${String(item.hour).padStart(2,'0')}:00</span><strong>${num(item.orders)} orders</strong></div>`).join(''):'<p>No orders in this period.</p>'}</section></div>`;
  $(selector).innerHTML=`<form id="report-filter-form" data-selector="${attr(selector)}" class="form-row" style="align-items:end;margin-bottom:20px"><div class="form-field"><label class="field-label" for="report-from">From date</label><input class="form-control" id="report-from" type="date" name="from_date" value="${attr(from)}"></div><div class="form-field"><label class="field-label" for="report-to">To date</label><input class="form-control" id="report-to" type="date" name="to_date" value="${attr(to)}"></div>${statusFilter}<div class="form-field"><label class="field-label" for="report-area">Delivery area</label><input class="form-control" id="report-area" name="area" value="${attr(area)}" maxlength="100" placeholder="Street or neighborhood"></div>${partnerFilter}<div class="form-field"><button class="secondary-button" type="submit">Apply filters</button></div><div class="form-field btn-row"><button class="secondary-button" type="button" data-action="report-export" data-format="pdf" data-selector="${attr(selector)}">Export PDF</button><button class="secondary-button" type="button" data-action="report-export" data-format="xlsx" data-selector="${attr(selector)}">Export Excel</button></div></form><div class="metrics-grid">${metricCards}</div><div class="panel-card"><h3>A little progress, day by day.</h3>${d.daily.length?`<div class="report-bar" aria-label="Daily revenue chart">${d.daily.slice(-14).map(row=>`<div style="height:${Math.max(3,Number(row.revenue)/max*110)}px" title="${attr(row.date)}: ${money(row.revenue)}"><span>${esc(row.date.slice(5))}</span></div>`).join('')}</div><div style="height:10px"></div>`:'<p>Revenue appears here as deliveries are completed.</p>'}<hr class="basket-divider">${salesDetails}</div>${insights}<h3 class="category-label">Order history</h3>${d.orders.length?`<div class="table-responsive"><table class="data-table"><thead><tr><th>Order</th><th>Created</th><th>Status</th><th>Total</th></tr></thead><tbody>${d.orders.map(o=>`<tr><td>${esc(o.code)}</td><td>${date(o.created_at)}</td><td>${status(o.status)}</td><td>${money(o.payable_total??o.total)}</td></tr>`).join('')}</tbody></table></div>`:empty('A fresh start','Completed orders and transaction history will appear here.',null,'','chart')}`;
}
async function renderDriverWorkspace({silent=false}={}){
  if(!roleGate('driver'))return;
  const userId=state.user.id,d=await api('/api/driver/dashboard');
  if(!currentView('driver',userId))return;
  state.dashboard=d;
  const coords=d.driver.lat!=null?`${Number(d.driver.lat).toFixed(5)}, ${Number(d.driver.lng).toFixed(5)}`:'Not shared';
  const active=d.trips||[],routeOrder=active.find(o=>['accepted','picking_up','delivering'].includes(o.trip?.status)),shifts=d.shifts||[];
  const shiftPanel=shifts.length?`<section class="panel-card"><h3>Your upcoming shifts</h3>${shifts.map(s=>`<div class="total-row"><span>${date(s.starts_at)} – ${date(s.ends_at)}</span><span>${esc(s.note||'Scheduled')}</span></div>`).join('')}</section>`:'';
  state.driverMapTripId=state.driverTab==='active'?routeOrder?.trip.id:null;
  disposeMap();
  setMain(workspaceHeading('Good food needs a good ride.','Your next pickup, your daily progress, your neighborhood.',`<label class="driver-toggle"><input type="checkbox" id="driver-online" ${d.driver.online?'checked':''}> ${d.driver.online?'You’re online':'You’re offline'}</label>`)+`<div class="metrics-grid">${metric('COMPLETED TRIPS',num(d.stats.completed_trips))}${metric('DELIVERY EARNINGS',money(d.stats.earnings),'Before COD reconciliation')}${metric('CASH COLLECTED',money(d.stats.total_cod),'Returned during settlement')}${metric('AVERAGE RATING',d.driver.rating==null?'New':Number(d.driver.rating).toFixed(1),num(d.driver.review_count)+' reviews')}</div><div class="gps-status" id="driver-gps-status">${icon('pin')} <strong>${state.gpsWatch!==null?'Live GPS sharing is on.':'Share your location to keep deliveries moving.'}</strong><br>Last location: ${esc(coords)} · ${date(d.driver.last_location_at)}<div class="btn-row" style="margin-top:10px"><button class="secondary-button" data-action="${state.gpsWatch!==null?'stop-gps':'enable-gps'}">${icon('pin')}${state.gpsWatch!==null?'Pause GPS sharing':'Enable live GPS'}</button><button class="small-text-button" data-action="manual-gps">Set location manually</button></div><p class="field-hint">While a trip is active, location is sent every 9 seconds when your device provides a fresh GPS fix. Keep this page open and allow location access. HTTPS or localhost is required.</p></div>${shiftPanel}<div class="view-tabs">${[['active','Your trips'],['history','Trip history & wallet'],['reports','Reports']].map(([tab,label])=>`<button class="${state.driverTab===tab?'active':''}" data-action="driver-tab" data-tab="${tab}">${label}${tab==='active'&&active.length?` <span class="count-text">${active.length}</span>`:''}</button>`).join('')}</div>${state.driverTab==='reports'?'<div id="driver-report-content"></div>':state.driverTab==='history'?driverHistory(d):active.length?active.map(driverTripCard).join(''):empty(d.driver.online?'Ready when the neighborhood is.':'Take a little break.',d.driver.online?'New trip offers appear here automatically. Keep your GPS location current so dispatch can find you.':'Go online when you’re ready to receive your next trip.',null,'','bike')}`);
  if(state.driverMapTripId)initializeMap(routeOrder,{containerId:'driver-route-map-'+state.driverMapTripId});
  if(state.driverTab==='reports')await loadReports('#driver-report-content');
  if(!silent&&state.driverTab!=='reports')state.poll=setInterval(()=>{if(!$('#app-modal').hidden)return;renderDriverWorkspace({silent:true}).catch(()=>{});},5000);
}
function driverTripCard(o){const t=o.trip;const first=(t.pickups||[]).find(p=>!p.picked_up);return `<div class="panel-card"><div class="order-head"><div><strong>${esc(t.code)} · ${esc(o.code)}</strong><div class="order-date">${date(o.created_at)} · ${esc(o.customer?.name||'Customer')}</div></div>${status(t.status)}</div><div class="order-foot"><span>Your delivery fee</span><strong>${money(t.delivery_fee)}</strong></div>${state.driverMapTripId===t.id?`<h3 class="detail-subheading">Pickup route <span class="muted" style="font-weight:400">(geographic estimate)</span></h3><div class="route-map-legend"><span><i style="background:#4c89b1"></i>Driver</span><span><i style="background:#b9a15e"></i>Numbered pickups</span><span><i style="background:#287b4b"></i>Customer</span><span><i style="background:#287b4b;height:5px;border-radius:3px"></i>Route to customer</span></div><div id="driver-route-map-${attr(t.id)}" class="tracking-map driver-route-map" aria-label="Pickup route map showing ordered restaurant stops and customer drop-off"><div class="map-placeholder">${icon('pin')}Loading pickup route…</div></div>`:''}<h3 class="detail-subheading">Pickups, in order</h3>${(t.pickups||[]).map(p=>{const sub=o.suborders.find(s=>s.id===p.suborder_id);return `<div class="trip-stop"><span class="stop-number">${p.picked_up?icon('check'):p.sequence}</span><div><strong>${esc(p.restaurant_name)}</strong><p>${esc(p.address)}</p>${(sub?.items||[]).map(i=>`<p>${i.quantity} × ${esc(i.name)}${i.note?' · '+esc(i.note):''}</p>`).join('')}${status(p.picked_up?'picked_up':sub?.status||'pending')}${!p.picked_up&&first===p&&['accepted','picking_up'].includes(t.status)?`<button class="primary-button" data-action="driver-pickup" data-id="${attr(t.id)}" data-suborder="${attr(p.suborder_id)}" ${sub?.status!=='ready'?'disabled':''} style="margin:10px 0 0">${icon('bag')}${sub?.status==='ready'?'Confirm food collected':'Waiting for kitchen'}</button>`:''}</div></div>`;}).join('')}<h3 class="detail-subheading">Then, a little delicious to their door</h3><div class="trip-stop"><span class="stop-number">${icon('pin')}</span><div><strong>${esc(o.customer?.name||'Customer')} · ${esc(o.phone)}</strong><p>${esc(o.address)}</p>${o.note?`<p>Note: ${esc(o.note)}</p>`:''}<p>${o.payment_method==='cod'?`Cash to collect: <strong>${money(t.cod_amount)}</strong>`:'Paid online — do not collect cash.'}</p></div></div>${o.payment_method==='cod'?`<div class="field-hint" style="margin-bottom:12px">COD by restaurant: ${o.suborders.filter(s=>!['rejected','cancelled'].includes(s.status)).map(s=>`${esc(s.restaurant_name)}: ${money(s.total)}`).join(' · ')}</div>`:''}<div class="staff-order-actions">${t.status==='offered'?`<button class="primary-button" data-action="driver-accept" data-id="${attr(t.id)}">${icon('check')}Accept this trip</button><button class="danger-button" data-action="driver-decline" data-id="${attr(t.id)}">Decline offer</button>`:t.status==='delivering'?`<button class="primary-button" data-action="driver-complete" data-id="${attr(t.id)}" data-cod="${o.payment_method==='cod'}" data-amount="${t.cod_amount}">${icon('check')}Confirm delivery</button>`:''}${['accepted','picking_up','delivering'].includes(t.status)?`<button class="secondary-button" data-action="driver-incident" data-id="${attr(t.id)}">${icon('warning')}Report a problem</button>`:t.status==='incident'?'<span class="muted" style="font-size:11px">Support is reviewing your incident. Keep the food secure and wait for instructions.</span>':''}</div></div>`;}
function driverHistory(d){return `<div class="panel-card"><h3>Your wallet, explained.</h3><p>Delivery fees are your earnings. Cash collected includes the restaurant’s food payment and is balanced during weekly reconciliation. A negative settlement means cash is owed back to the platform.</p><div style="margin-top:17px"><div class="total-row"><span>Delivery earnings</span><span>${money(d.stats.earnings)}</span></div><div class="total-row"><span>Cash collected from customers</span><span>${money(d.stats.total_cod)}</span></div><div class="total-row grand"><span>Net before settlement</span><span>${money(d.stats.earnings-d.stats.total_cod)}</span></div></div></div>${d.history?.length?d.history.map(o=>`<div class="panel-card"><div class="order-head"><strong>${esc(o.trip?.code||o.code)}</strong>${status(o.trip?.status||o.status)}</div><p style="margin:9px 0">${esc(o.address)} · ${date(o.delivered_at||o.created_at)}</p><div class="order-foot"><span>Delivery fee</span><strong>${money(o.trip?.delivery_fee)}</strong></div></div>`).join(''):empty('Your first trip is out there','Complete a delivery and your trip history will appear here.',null,'','bike')}`;}
function startGPS(){if(!navigator.geolocation){toast('This browser does not support GPS. Use Set location manually to share your current coordinates.',true);return;}if(state.gpsWatch!==null)return;const onPosition=p=>{state.latestPosition={lat:p.coords.latitude,lng:p.coords.longitude,fixAt:p.timestamp||Date.now()};sendGPS();};const onError=e=>{const reason=e.code===1?'Location permission was denied. Allow it in browser settings, or set your location manually.':e.code===2?'Your device could not find a GPS position. Move to an open area and try again.':'GPS took too long. Check location services and try again.';toast(reason,true);stopGPS();};state.gpsWatch=navigator.geolocation.watchPosition(onPosition,onError,{enableHighAccuracy:true,maximumAge:0,timeout:15000});state.gpsTimer=setInterval(()=>{if(state.user?.role!=='driver')return stopGPS();navigator.geolocation.getCurrentPosition(onPosition,onError,{enableHighAccuracy:true,maximumAge:0,timeout:8000});},9000);toast('Live GPS enabled. Keep this page open while delivering.');renderDriverWorkspace({silent:true}).catch(()=>{});}
async function sendGPS(){if(!state.latestPosition||Date.now()-state.lastGpsSent<8500||Date.now()-state.latestPosition.fixAt>20000)return;state.lastGpsSent=Date.now();try{await api('/api/driver/location',{method:'POST',body:{lat:state.latestPosition.lat,lng:state.latestPosition.lng}});const el=$('#driver-gps-status');if(el){const line=el.querySelector('strong');if(line)line.textContent=`Live GPS shared at ${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'})}.`;}}catch(e){toast('GPS update failed: '+errorText(e),true);}}
function stopGPS(){if(state.gpsWatch!==null)navigator.geolocation?.clearWatch(state.gpsWatch);clearInterval(state.gpsTimer);state.gpsWatch=null;state.gpsTimer=null;state.latestPosition=null;if(state.view==='driver')renderDriverWorkspace({silent:true}).catch(()=>{});}
function manualGPS(){const d=state.dashboard?.driver;showModal(`<div class="modal-body-custom"><h2 id="modal-title">Share your current location.</h2><p>Enter your actual location. Manual coordinates are useful when device GPS is unavailable; update them as you move.</p><form id="gps-form"><div class="form-row"><div class="form-field"><label class="field-label" for="gps-lat">Latitude</label><input id="gps-lat" class="form-control" type="number" min="-90" max="90" step="any" name="lat" value="${attr(d?.lat??'')}" required></div><div class="form-field"><label class="field-label" for="gps-lng">Longitude</label><input id="gps-lng" class="form-control" type="number" min="-180" max="180" step="any" name="lng" value="${attr(d?.lng??'')}" required></div></div><button class="primary-button" type="submit" style="width:100%">Update location ${icon('pin')}</button></form></div>`);}
function confirmDelivery(data){showModal(`<div class="modal-body-custom"><div class="section-eyebrow">ONE LAST LITTLE THING</div><h2 id="modal-title" style="margin-top:10px">Good food, delivered?</h2><p>Confirm that you handed the full order to the customer.${data.cod==='true'?' Collect the cash amount below before completing delivery.':''}</p><form id="complete-form" data-id="${attr(data.id)}">${data.cod==='true'?`<div class="checkout-summary"><div class="total-row grand" style="margin-top:0;border:0;padding-top:0"><span>Cash to collect</span><span>${money(data.amount)}</span></div></div><label class="option-label" style="margin-bottom:20px"><input name="cod_received" type="checkbox" required>I collected ${money(data.amount)} from the customer.</label>`:'<div class="form-success">Paid online. Do not collect cash from the customer.</div>'}<button class="primary-button" type="submit" style="width:100%">Confirm successful delivery ${icon('check')}</button></form></div>`);}
async function renderAdminWorkspace({silent=false}={}){if(!roleGate('admin'))return;const userId=state.user.id;const d=await api('/api/admin/dashboard');if(!currentView('admin',userId))return;state.dashboard=d;const s=d.stats;setMain(workspaceHeading('A neighborhood, running smoothly.','A clear view of the orders, people and little details that keep us moving.',`<button class="secondary-button" data-action="refresh-admin">${icon('refresh')}Refresh</button>`)+`<div class="metrics-grid">${metric('ACTIVE ORDERS',num(s.active_orders),num(s.total_orders)+' total orders')}${metric('REVENUE',money(s.revenue),'Completed orders')}${metric('ONLINE DRIVERS',num(s.online_drivers),num(s.total_customers)+' customers')}</div><div class="view-tabs">${[['overview','Live operations'],['accounts','Accounts'],['reports','Revenue reports'],['settlements','Settlements'],['settings','Dispatch settings']].map(([tab,label])=>`<button class="${state.adminTab===tab?'active':''}" data-action="admin-tab" data-tab="${tab}">${label}</button>`).join('')}</div><div id="admin-tab-content">${state.adminTab==='accounts'?adminAccounts(d):state.adminTab==='settings'?adminSettings(d):state.adminTab==='settlements'?adminSettlements(d):state.adminTab==='reports'?loading():adminOperations(d)}</div>`);if(state.adminTab==='reports')await loadReports('#admin-tab-content');if(state.adminTab==='overview'&&!silent)state.poll=setInterval(()=>{if(!$('#app-modal').hidden)return;renderAdminWorkspace({silent:true}).catch(()=>{});},10000);}
function adminOperations(d){const active=d.orders.filter(o=>!['delivered','cancelled','rejected'].includes(o.status));return `<div class="section-heading"><h2>Every delivery, a little closer.</h2><span class="muted" style="font-size:10px">Live data · refreshes every 10s</span></div>${active.length?active.map(o=>`<div class="panel-card"><div class="order-head"><div><strong>${esc(o.code)}</strong><div class="order-date">${date(o.created_at)} · ${esc(o.customer?.name||'Customer')}</div></div>${status(o.status)}</div><div class="order-restaurants">${esc(o.suborders.map(s=>s.restaurant_name+' ('+title(s.status)+')').join(' + '))}</div><p>${esc(o.address)} · ${esc(o.phone)}</p><p style="margin-top:7px">${o.trip?'Driver: '+esc(o.trip.driver?.name||'Unassigned')+' · '+esc(title(o.trip.status)):'No driver assigned yet.'}</p><div class="order-foot"><span>${esc(title(o.payment_method))} · ${esc(title(o.payment_status))}</span><strong>${money(o.payable_total??o.total)}</strong></div><div class="staff-order-actions"><button class="secondary-button" data-action="admin-dispatch" data-id="${attr(o.id)}">${icon('bike')}Try dispatch</button>${o.status==='incident'?`<button class="secondary-button" data-action="admin-retry" data-id="${attr(o.id)}">${icon('refresh')}Resolve & retry dispatch</button>`:''}<button class="danger-button" data-action="admin-cancel" data-id="${attr(o.id)}">Cancel & refund</button></div>${o.status==='incident'?`<div class="form-error">${esc(o.events?.findLast?.(e=>e.status==='incident')?.message||'A driver reported a delivery incident. Review the order and resolve it.')}</div>`:''}</div>`).join(''):empty('All caught up. Good things take teamwork.','There are no active orders to manage right now. New orders appear here automatically.',null,'','check')}<h3 class="category-label">Your driver network</h3><div class="table-responsive"><table class="data-table"><thead><tr><th>Driver</th><th>Availability</th><th>Last GPS fix</th></tr></thead><tbody>${(d.drivers||[]).map(driver=>`<tr><td>${esc(driver.name)}</td><td>${status(driver.online?(driver.available?'available':'on_trip'):'offline')}</td><td>${date(driver.last_location_at)}</td></tr>`).join('')||'<tr><td colspan="3">No drivers registered yet.</td></tr>'}</tbody></table></div>`;}
function adminAccounts(d){
  const drivers=d.users.filter(u=>u.role==='driver'&&u.active);
  const applications=d.driver_applications||[],shifts=d.driver_shifts||[];
  return `<div class="section-heading"><div><h2>Good people, working together.</h2><p>Create staff accounts and manage access for every role.</p></div><button class="primary-button" data-action="new-account">${icon('plus')}Add account</button></div><div class="table-responsive"><table class="data-table"><thead><tr><th>Person</th><th>Role</th><th>Status</th><th>Access</th></tr></thead><tbody>${d.users.map(u=>`<tr><td><strong>${esc(u.name)}</strong><div class="muted" style="font-size:9px;margin-top:4px">${esc(u.email)}</div></td><td>${esc(title(u.role))}</td><td>${status(u.active?'active':'disabled')}</td><td>${u.id===state.user.id?'<span class="muted">Your account</span>':`<button class="${u.active?'secondary':'primary'}-button" data-action="account-active" data-id="${attr(u.id)}" data-active="${!u.active}">${u.active?'Disable':'Enable'}</button>`}</td></tr>`).join('')}</tbody></table></div><h2 class="category-label">Driver applications</h2>${applications.length?`<div class="table-responsive"><table class="data-table"><thead><tr><th>Applicant</th><th>Contact</th><th>Status</th><th>Review</th></tr></thead><tbody>${applications.map(a=>`<tr><td>${esc(a.name)}<div class="muted" style="font-size:9px">${date(a.created_at)}</div></td><td>${esc(a.email)}<div class="muted" style="font-size:9px">${esc(a.phone||'No phone provided')}</div></td><td>${status(a.status)}${a.review_reason?`<div class="muted">${esc(a.review_reason)}</div>`:''}</td><td>${a.status==='pending'?`<button class="primary-button" data-action="driver-app-approve" data-id="${attr(a.id)}">Approve</button><button class="danger-button" data-action="driver-app-reject" data-id="${attr(a.id)}">Reject</button>`:'Reviewed'}</td></tr>`).join('')}</tbody></table></div>`:empty('No applications yet','Driver applications will appear here for review.',null,'','bike')}<h2 class="category-label">Schedule a driver shift</h2>${drivers.length?`<form id="driver-shift-form" class="panel-card"><div class="form-row"><div class="form-field"><label class="field-label" for="shift-driver">Driver</label><select class="form-select" id="shift-driver" name="driver_id" required>${drivers.map(driver=>`<option value="${attr(driver.id)}">${esc(driver.name)}</option>`).join('')}</select></div><div class="form-field"><label class="field-label" for="shift-start">Starts (Vietnam time)</label><input class="form-control" id="shift-start" name="starts_at" type="datetime-local" required></div><div class="form-field"><label class="field-label" for="shift-end">Ends (Vietnam time)</label><input class="form-control" id="shift-end" name="ends_at" type="datetime-local" required></div></div><div class="form-field"><label class="field-label" for="shift-note">Shift note</label><input class="form-control" id="shift-note" name="note" maxlength="300"></div><button class="primary-button" type="submit">Schedule shift ${icon('calendar')}</button></form>`:empty('No active drivers','Approve an application or create a driver account first.',null,'','bike')}<h2 class="category-label">Scheduled shifts</h2>${shifts.length?`<div class="table-responsive"><table class="data-table"><thead><tr><th>Driver</th><th>Start</th><th>End</th><th>Status</th><th></th></tr></thead><tbody>${shifts.map(s=>`<tr><td>${esc(s.driver_name)}</td><td>${date(s.starts_at)}</td><td>${date(s.ends_at)}</td><td>${status(s.status)}</td><td>${s.status==='scheduled'?`<button class="danger-button" data-action="driver-shift-cancel" data-id="${attr(s.id)}">Cancel</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">No scheduled shifts.</p>'}`;
}
function adminSettings(d){const labels={max_group_distance_km:['Maximum restaurant grouping distance','km'],dispatch_radius_km:['Driver dispatch search radius','km'],base_delivery_fee:['Base delivery fee per restaurant','VND'],per_km_fee:['Additional delivery fee per km','VND'],commission_rate:['Restaurant commission rate','Fraction, e.g. 0.10 = 10%']};return `<div class="panel-card"><h3>The little rules that keep things moving.</h3><p>Distance rules validate multi-restaurant baskets. Drivers are offered trips by proximity and an efficient pickup route. Changes affect new quotes and dispatch attempts.</p><form id="config-form" style="margin-top:23px">${Object.entries(labels).map(([key,[label,hint]])=>`<div class="form-field"><label class="field-label" for="config-${key}">${label}</label><input class="form-control" id="config-${key}" name="${key}" type="number" step="${key==='commission_rate'?'0.01':key.includes('km')?'0.1':'1'}" min="${key.includes('km')?'0.1':'0'}" ${key==='commission_rate'?'max="0.5"':''} value="${attr(d.config[key])}" required><p class="field-hint">${hint}</p></div>`).join('')}<button class="primary-button" type="submit">Save dispatch settings ${icon('check')}</button></form></div>`;}
function adminSettlements(d){return `<div class="section-heading"><div><h2>A fair share for everyone.</h2><p>Weekly settlement · Sundays at 23:59, Ho Chi Minh City</p></div></div><p class="settlement-note">Restaurant payout = food revenue minus commission. Driver net = delivery earnings minus COD collected. Negative driver balances are owed to the platform. Each delivery is reconciled once.</p><div class="btn-row" style="margin-bottom:20px"><button class="primary-button" data-action="run-settlements" data-current="false">${icon('wallet')}Reconcile due periods</button><button class="secondary-button" data-action="confirm-current-settlement">Include current period</button></div>${d.settlements?.length?`<div class="table-responsive"><table class="data-table"><thead><tr><th>Recipient / period</th><th>Gross</th><th>Commission / COD</th><th>Net</th><th>Status</th><th>Action</th></tr></thead><tbody>${d.settlements.map(s=>`<tr><td><strong>${esc(s.party_name)}</strong><div class="muted" style="font-size:9px;margin-top:5px">${esc(title(s.party_type))} · ${esc(String(s.period_start).slice(0,10))}–${esc(String(s.period_end).slice(0,10))}</div></td><td>${money(s.gross_amount)}</td><td>${money(s.party_type==='driver'?s.cod_collected:s.commission)}</td><td style="color:${s.amount<0?'#b66b4f':'#56803c'}">${money(s.amount)}${s.amount<0?'<div style="font-size:8px">Owed to platform</div>':''}</td><td>${status(s.status)}</td><td>${s.status!=='paid'?`<button class="secondary-button" data-action="settlement-confirm" data-id="${attr(s.id)}" data-name="${attr(s.party_name)}" data-amount="${s.amount}">Mark paid</button>`:'—'}</td></tr>`).join('')}</tbody></table></div>`:empty('A clean slate, ready to reconcile.','Complete deliveries to create restaurant and driver settlements. Weekly processing is idempotent.',null,'','wallet')}`;}
function showAccountCreator(){showModal(`<div class="modal-body-custom"><div class="section-eyebrow">GROW THE NEIGHBORHOOD</div><h2 id="modal-title" style="margin-top:10px">A new face at Gather.</h2><p>Create an account with the right access. Restaurant accounts receive their own restaurant and menu.</p><form id="account-create-form"><div class="form-row"><div class="form-field"><label class="field-label" for="new-name">Full name</label><input class="form-control" id="new-name" name="name" required minlength="2" maxlength="100"></div><div class="form-field"><label class="field-label" for="new-role">Account role</label><select class="form-select" name="role" id="new-role"><option value="customer">Customer</option><option value="restaurant">Restaurant owner</option><option value="driver">Driver</option><option value="admin">Administrator</option></select></div></div><div class="form-field"><label class="field-label" for="new-email">Email address</label><input class="form-control" id="new-email" name="email" type="email" required></div><div class="form-row"><div class="form-field"><label class="field-label" for="new-password">Initial password</label><div class="password-field"><input class="form-control" id="new-password" name="password" type="password" autocomplete="new-password" spellcheck="false" autocapitalize="none" minlength="8" required><button class="password-toggle" type="button" data-action="toggle-password" aria-controls="new-password" aria-label="Show password" title="Show password">${icon('password-eye')}</button></div></div><div class="form-field"><label class="field-label" for="new-phone">Phone number</label><input class="form-control" id="new-phone" name="phone" type="tel"></div></div><fieldset id="new-restaurant-fields" hidden><legend class="detail-subheading">Restaurant details</legend><div class="form-field"><label class="field-label" for="new-r-name">Restaurant name</label><input class="form-control" id="new-r-name" name="r_name" maxlength="150"></div><div class="form-row"><div class="form-field"><label class="field-label" for="new-r-category">Cuisine / category</label><input class="form-control" id="new-r-category" name="r_category" value="Vietnamese"></div><div class="form-field"><label class="field-label" for="new-r-image">Image URL</label><input class="form-control" id="new-r-image" name="r_image" type="url" placeholder="https://…"></div></div><div class="form-field"><label class="field-label" for="new-r-description">Description</label><textarea class="form-control" id="new-r-description" name="r_description" rows="2"></textarea></div><div class="form-field"><label class="field-label" for="new-r-address">Pickup address</label><input class="form-control" id="new-r-address" name="r_address"></div><div class="form-row"><div class="form-field"><label class="field-label" for="new-r-lat">Pickup latitude</label><input class="form-control" id="new-r-lat" name="r_lat" type="number" step="any" min="-90" max="90" value="10.7769"></div><div class="form-field"><label class="field-label" for="new-r-lng">Pickup longitude</label><input class="form-control" id="new-r-lng" name="r_lng" type="number" step="any" min="-180" max="180" value="106.7009"></div></div></fieldset><button class="primary-button" type="submit" style="width:100%">Create account ${icon('check')}</button></form></div>`);}
function showReason({kind,id,heading,description,action,status:nextStatus}){showModal(`<div class="modal-body-custom"><h2 id="modal-title">${esc(heading)}</h2><p>${esc(description)}</p><form id="reason-form" data-kind="${attr(kind)}" data-id="${attr(id)}" data-next-status="${attr(nextStatus||'')}"><div class="form-field"><label class="field-label" for="action-reason">A clear reason</label><textarea class="form-control" id="action-reason" name="reason" rows="3" minlength="5" maxlength="500" required placeholder="Tell us what happened and what needs to be done."></textarea></div><button class="${['cancel','admin-cancel','restaurant-reject'].includes(kind)?'danger':'primary'}-button" style="width:100%" type="submit">${esc(action)} ${icon('arrow-right')}</button></form></div>`);}
function showConfirmation({heading,description,action,data}){showModal(`<div class="modal-body-custom"><h2 id="modal-title">${esc(heading)}</h2><p>${esc(description)}</p><div class="btn-row"><button class="secondary-button" data-action="close-modal">Go back</button><button class="primary-button" data-action="${attr(action)}" ${Object.entries(data||{}).map(([k,v])=>`data-${k}="${attr(v)}"`).join(' ')}>Confirm ${icon('check')}</button></div></div>`);}
async function handleAction(action,el){const d=el.dataset;switch(action){
case 'home':closeModal();go(homeRoute());break;
case 'explore':closeModal();go('explore');break;
case 'browse':$('#restaurants-section')?.scrollIntoView({behavior:'smooth',block:'start'});break;
case 'orders':case 'account-orders':closeModal();go(state.user&&state.user.role!=='customer'?state.user.role:'orders');break;
case 'track':closeModal();go('orders/'+d.id);break;
case 'retry':await routeView();break;
case 'retry-session':await boot();break;
case 'account':showAccount();break;
case 'profile':await showProfile();break;
case 'address-default':await api(`/api/addresses/${d.id}/default`,{method:'POST',body:{}});await refreshAddressBook();showProfile();toast('Default delivery address updated.');break;
case 'address-delete':await api(`/api/addresses/${d.id}`,{method:'DELETE'});await refreshAddressBook();if(state.address?.id===d.id){const replacement=state.addressBook.find(a=>a.is_default);saveDeliveryAddress(replacement||null);updateDeliveryLabel();}showProfile();toast('Saved address removed.');break;
case 'toggle-password':{
  const field=el.closest('.password-field')?.querySelector('input');
  if(!field)break;
  const visible=field.type==='password';
  field.type=visible?'text':'password';
  const label=visible?'Hide password':'Show password';
  el.setAttribute('aria-label',label);el.title=label;
  break;
}
case 'workspace':closeModal();if(state.user)go(state.user.role==='customer'?'orders':state.user.role);else redirectToSignIn();break;
case 'logout':await api('/api/auth/logout',{method:'POST',body:{}});state.user=null;loadDeliveryAddress();state.view='signed-out';stopGPS();resetSessionViews();updateAccount();closeModal();setMain(loading());redirectToSignIn();break;
case 'close-modal':closeModal();break;
case 'mobile-nav':$('.sidebar').classList.toggle('mobile-open');break;
case 'cart':if(!isCustomer())break;$('.basket-panel').classList.add('mobile-open');$('.sidebar').classList.remove('mobile-open');break;
case 'close-cart':$('.basket-panel').classList.remove('mobile-open');break;
case 'cuisine':state.category=d.category;renderExplore();break;
case 'all-cuisines':state.category='All';state.q='';$('#global-search').value='';renderExplore();$('#restaurants-section').scrollIntoView({behavior:'smooth'});break;
case 'open-only':state.openOnly=!state.openOnly;renderExplore();break;
case 'clear-filters':state.category='All';state.q='';state.openOnly=false;$('#global-search').value='';renderExplore();break;
case 'favorite':if(state.favorites.includes(d.id))state.favorites=state.favorites.filter(id=>id!==d.id);else state.favorites.push(d.id);try{localStorage.setItem('gather-favorites',JSON.stringify(state.favorites));}catch{}el.classList.toggle('saved',state.favorites.includes(d.id));el.setAttribute('aria-pressed',String(state.favorites.includes(d.id)));toast(state.favorites.includes(d.id)?'Saved as a neighborhood favorite.':'Removed from your favorites.');break;
case 'dish':await showDish(d.id);break;
case 'dish-qty':{const input=$('#dish-quantity');input.value=Math.min(99,Math.max(1,Number(input.value)+Number(d.step)));updateDishTotal();break;}
case 'cart-qty':if(Number(d.qty)<=0)state.cart=await api('/api/cart/items/'+d.id,{method:'DELETE'});else state.cart=await api('/api/cart/items/'+d.id,{method:'PATCH',body:{quantity:Number(d.qty)}});state.quote=null;renderBasket();break;
case 'cart-edit':{const item=state.cart.items.find(i=>i.id===d.id);if(item)await showDish(item.menu_item_id,item.id);break;}
case 'clear-cart':showConfirmation({heading:'A fresh start for your basket?',description:'This will remove all dishes and customizations in your basket.',action:'clear-cart-confirm'});break;
case 'clear-cart-confirm':state.cart=await api('/api/cart',{method:'DELETE'});state.quote=null;state.promo='';renderBasket();closeModal();toast('Your basket is ready for something new.');break;
case 'checkout':await showCheckout(d.restaurantId);break;
case 'address':showAddress(d.next==='checkout');break;
case 'locate-address':await locateDeliveryAddress(el);break;
case 'retry-payment':{const r=await api(`/api/orders/${d.id}/retry-payment`,{method:'POST',body:{}});go(r.payment_url.replace(/^\//,''));break;}
case 'sandbox-payment':{const {order}=await api(`/api/payments/${d.id}/sandbox`,{method:'POST',body:{outcome:d.outcome}});toast(d.outcome==='success'?'Sandbox payment successful. Your restaurants have received the order.':'Sandbox payment failed. You can retry from your order details.',d.outcome!=='success');go('orders/'+order.id);break;}
case 'refresh-orders':await renderOrders();toast('Your orders are up to date.');break;
case 'cancel-order':showReason({kind:'cancel',id:d.id,heading:'Change of plans?',description:'You can cancel before preparation or pickup starts. Eligible online payments are credited automatically.',action:'Cancel this order'});break;
case 'review':showReview(d);break;
case 'rating':state.rating=Number(d.rating);$$('.star-rating button').forEach(b=>{b.classList.toggle('selected',Number(b.dataset.rating)<=state.rating);b.setAttribute('aria-pressed',String(Number(b.dataset.rating)===state.rating));});$('#rating-label').textContent=`${state.rating} out of 5 — ${['','Not so good','Could be better','It was okay','Really good','Loved it'][state.rating]}`;break;
case 'restaurant-tab':state.roleTab=d.tab;clearInterval(state.poll);state.poll=null;await renderRestaurantWorkspace();break;
case 'new-menu':showMenuEditor();break;
case 'menu-option-add':$('#'+d.kind+'-option-rows').insertAdjacentHTML('beforeend',optionEditorRows(d.kind,[{name:'',price:0}]));$('#'+d.kind+'-option-rows .customization-option-row:last-child input').focus();break;
case 'menu-option-remove':el.closest('.customization-option-row').remove();break;
case 'edit-menu':showMenuEditor(d.id);break;
case 'toggle-menu':await api('/api/restaurant/menu/'+d.id,{method:'PATCH',body:{available:d.available==='true'}});await renderRestaurantWorkspace({silent:true});toast(d.available==='true'?'Your dish is back on the menu.':'Marked sold out. The dish stays on your menu.');break;
case 'restaurant-status':await api('/api/restaurant/suborders/'+d.id+'/status',{method:'POST',body:{status:d.status}});await renderRestaurantWorkspace({silent:true});toast('Order updated: '+title(d.status)+'.');break;
case 'restaurant-reject':showReason({kind:'restaurant-reject',id:d.id,heading:'Can’t make this order?',description:'Only your restaurant’s portion is declined. The customer receives a credit, and their other restaurants can continue.',action:'Decline your portion'});break;
case 'driver-tab':state.driverTab=d.tab;clearInterval(state.poll);state.poll=null;await renderDriverWorkspace();break;
case 'driver-app-approve':await api(`/api/admin/driver-applications/${d.id}/review`,{method:'POST',body:{status:'approved',reason:''}});toast('Driver application approved. A driver account has been created.');await renderAdminWorkspace({silent:true});break;
case 'driver-app-reject':showReason({kind:'driver-app-reject',id:d.id,heading:'Decline this application?',description:'Add a clear reason so the applicant understands the decision.',action:'Reject application'});break;
case 'driver-shift-cancel':await api(`/api/admin/driver-shifts/${d.id}/cancel`,{method:'POST',body:{}});toast('Driver shift cancelled.');await renderAdminWorkspace({silent:true});break;
case 'enable-gps':startGPS();break;
case 'stop-gps':stopGPS();toast('GPS sharing paused. Enable it again before your next active trip.');break;
case 'manual-gps':manualGPS();break;
case 'driver-accept':await api('/api/driver/trips/'+d.id+'/accept',{method:'POST',body:{}});await renderDriverWorkspace({silent:true});toast('Trip accepted. Head to the first pickup.');break;
case 'driver-decline':showReason({kind:'driver-decline',id:d.id,heading:'Passing on this one?',description:'The system will offer this delivery to another nearby available driver.',action:'Decline this offer'});break;
case 'driver-pickup':await api('/api/driver/trips/'+d.id+'/pickup',{method:'POST',body:{suborder_id:d.suborder}});await renderDriverWorkspace({silent:true});toast('Pickup confirmed. Follow the next stop on your route.');break;
case 'driver-complete':confirmDelivery(d);break;
case 'driver-incident':showReason({kind:'driver-incident',id:d.id,heading:'A little help is on the way.',description:'Tell the operations team what happened. If you cannot reach the customer, keep the food safe and wait for support.',action:'Report delivery incident'});break;
case 'admin-tab':state.adminTab=d.tab;clearInterval(state.poll);state.poll=null;await renderAdminWorkspace();break;
case 'report-export':{const filter=$('#report-filter-form');if(!filter)throw new Error('Apply report filters before exporting.');const data=new FormData(filter),params=new URLSearchParams();for(const key of ['from_date','to_date','status','area','restaurant_id']){const value=String(data.get(key)||'').trim();if(value)params.set(key,value);}params.set('format',d.format);location.assign('/api/reports/export?'+params);break;}
case 'refresh-admin':clearInterval(state.poll);state.poll=null;await renderAdminWorkspace();toast('Operations are up to date.');break;
case 'account-active':await api('/api/admin/users/'+d.id,{method:'PATCH',body:{active:d.active==='true'}});await renderAdminWorkspace({silent:true});toast(d.active==='true'?'Account access enabled.':'Account access disabled.');break;
case 'new-account':showAccountCreator();break;
case 'admin-dispatch':{const {order}=await api('/api/admin/orders/'+d.id+'/dispatch',{method:'POST',body:{}});await renderAdminWorkspace({silent:true});toast(order.trip?'A driver has been offered this delivery.':'No eligible driver yet. The order remains in the dispatch queue.');break;}
case 'admin-cancel':showReason({kind:'admin-cancel',id:d.id,heading:'Cancel and resolve this order?',description:'This closes the active delivery, releases the driver and records any applicable refund. Tell the customer and team why.',action:'Cancel & record refund'});break;
case 'admin-retry':showReason({kind:'admin-retry',id:d.id,heading:'Resolve the incident and find a driver.',description:'The current delivery assignment is released and the order is sent back through dispatch.',action:'Resolve & retry dispatch'});break;
case 'run-settlements':await api('/api/admin/settlements/run',{method:'POST',body:{include_current:d.current==='true'}});closeModal();await renderAdminWorkspace({silent:true});toast('Settlement processing complete. Each completed delivery is included once.');break;
case 'confirm-current-settlement':showConfirmation({heading:'Reconcile the current week too?',description:'This manually processes completed deliveries before Sunday’s regular settlement. Deliveries already reconciled will be skipped.',action:'run-settlements',data:{current:'true'}});break;
case 'settlement-confirm':showConfirmation({heading:'Has this balance been settled?',description:Number(d.amount)<0?`${d.name} owes ${money(Math.abs(Number(d.amount)))} to the platform. Confirm only after the money has been received.`:`Confirm ${money(d.amount)} has been paid to ${d.name}. This records the completed payment.`,action:'settlement-paid',data:{id:d.id}});break;
case 'settlement-paid':await api('/api/admin/settlements/'+d.id+'/paid',{method:'POST',body:{}});closeModal();await renderAdminWorkspace({silent:true});toast('Settlement marked paid.');break;
case 'help':if(!isCustomer()){
  const role=state.user?.role;
  const details={restaurant:'Use Restaurant studio to manage your menu, accept orders, and see revenue.',driver:'Use Driver workspace to see trip offers, record pickups and deliveries, and review earnings.',admin:'Use Operations to manage accounts, dispatch, reports, and settlements.'};
  showModal(`<div class="modal-body-custom"><h2 id="modal-title">Need a hand?</h2><p>${esc(details[role]||'Sign in with your Gather account to access your workspace. If you want to order food, create a customer account.')}</p><button class="primary-button" data-action="close-modal" style="width:100%">Got it ${icon('check')}</button></div>`);break;
}showModal(`<div class="modal-body-custom"><h2 id="modal-title">A little help, right here.</h2><p>Everything you need for your next good meal.</p><div class="checklist"><span>${icon('check')}Browse restaurants and open a menu to customize your dish.</span><span>${icon('check')}Add dishes from several nearby restaurants to one basket.</span><span>${icon('check')}Use WELCOME10 for 10% off food, up to 50,000₫.</span><span>${icon('check')}Use FREESHIP for up to 30,000₫ off delivery.</span><span>${icon('check')}Track every restaurant and your driver under My orders.</span></div><p>Need to change an order? Open the order details to cancel before preparation starts. Delivery problems can be reported by the driver and handled in the operations workspace.</p><button class="primary-button" data-action="close-modal" style="width:100%">Got it ${icon('check')}</button></div>`);break;
case 'how-it-works':if(!isCustomer())break;showModal(`<div class="modal-body-custom"><div class="section-eyebrow">A LITTLE OF EVERYTHING</div><h2 id="modal-title" style="margin-top:10px">Different cravings?<br>Gather them together.</h2><p>Phở for you. Pizza for your friend. Something green on the side.</p><div class="checklist"><span>${icon('store')}Pick dishes from different nearby restaurants.</span><span>${icon('layers')}Make them yours and put everything in one basket.</span><span>${icon('card')}Pay once. We create a separate order for each kitchen.</span><span>${icon('bike')}Your driver collects each stop, then comes to you.</span></div><p>Delivery is calculated for each restaurant. If restaurants are too far apart to group, we’ll ask you to split your basket.</p><button class="primary-button" data-action="close-modal" style="width:100%">Sounds delicious ${icon('arrow-right')}</button></div>`);break;
}}
document.addEventListener('click',async e=>{const actionEl=e.target.closest('[data-action]');if(actionEl){e.preventDefault();e.stopPropagation();if(actionEl.disabled)return;const action=actionEl.dataset.action;const isMutation=['cart-qty','driver-accept','driver-pickup','restaurant-status','toggle-menu','admin-dispatch','account-active','settlement-paid','run-settlements','sandbox-payment'].includes(action);if(isMutation)actionEl.disabled=true;try{await handleAction(action,actionEl);}catch(err){toast(errorText(err),true);}finally{if(isMutation&&actionEl.isConnected)actionEl.disabled=false;}return;}const restaurant=e.target.closest('[data-restaurant]');if(restaurant)return go('menu/'+restaurant.dataset.restaurant);const order=e.target.closest('[data-order]');if(order&&!e.target.closest('form'))return go('orders/'+order.dataset.order);if($('.sidebar.mobile-open')&&!e.target.closest('.sidebar'))$('.sidebar').classList.remove('mobile-open');});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#app-modal').hidden)closeModal();$('.sidebar').classList.remove('mobile-open');$('.basket-panel').classList.remove('mobile-open');}if(isCustomer()&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(state.view!=='explore')go('explore');if($('#global-search').offsetParent)$('#global-search').focus();else requestAnimationFrame(()=>$('#mobile-search')?.focus());}if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-restaurant],[data-order]')){e.preventDefault();e.target.click();}if(e.key==='Tab'&&!$('#app-modal').hidden){const focusables=$$('a,button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]',$('#app-modal')).filter(el=>el.offsetParent!==null);const first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}});
$('#modal-backdrop').addEventListener('click',closeModal);
document.addEventListener('change',async e=>{try{if(e.target.closest('#dish-form'))updateDishTotal();if(e.target.id==='restaurant-sort'){state.sort=e.target.value;renderExplore();}if(e.target.id==='restaurant-open'){await api('/api/restaurant/profile',{method:'PATCH',body:{accepting_orders:e.target.checked}});toast(e.target.checked?'Your kitchen is open for orders.':'Your kitchen is taking a break.');}if(e.target.id==='driver-online'){await api('/api/driver/status',{method:'POST',body:{online:e.target.checked}});if(!e.target.checked)stopGPS();await renderDriverWorkspace({silent:true});toast(e.target.checked?'You’re online and ready for nearby deliveries.':'You’re offline. Enjoy your break.');}if(e.target.id==='new-role'){const show=e.target.value==='restaurant';$('#new-restaurant-fields').hidden=!show;['#new-r-name','#new-r-address','#new-r-category','#new-r-lat','#new-r-lng'].forEach(s=>$(s).required=show);}}catch(err){if(e.target.type==='checkbox')e.target.checked=!e.target.checked;toast(errorText(err),true);}});
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement&&!e.target.src.endsWith('/static/images/food-fallback.svg'))e.target.src='/static/images/food-fallback.svg';},true);
document.addEventListener('input',e=>{if(e.target.closest('#dish-form'))updateDishTotal();});
function searchInput(value){
  if(!isCustomer())return;
  const userId=state.user.id;
  state.q=value.trim().slice(0,100);$('#global-search').value=value;
  clearTimeout(state.searchTimer);
  state.searchTimer=setTimeout(async()=>{
    if(!isCustomer()||state.user.id!==userId)return;
    const isMobile=document.activeElement?.id==='mobile-search',caret=document.activeElement?.selectionStart;
    if(state.view!=='explore')go('explore');else renderExplore();
    if(isMobile){$('#mobile-search')?.focus();try{$('#mobile-search').setSelectionRange(caret,caret);}catch{}}
    if(state.q){const q=state.q;try{
      const {items}=await api('/api/menu?q='+encodeURIComponent(q));
      if(currentView('explore',userId)&&state.q===q){state.searchItems=items;state.searchQuery=q;renderSearchDishes(items);}
    }catch(err){if(currentView('explore',userId))toast(errorText(err),true);}}
  },250);
}
$('#global-search').addEventListener('input',e=>searchInput(e.target.value));
document.addEventListener('input',e=>{if(e.target.id==='mobile-search')searchInput(e.target.value);});
document.addEventListener('change',e=>{if(e.target.id!=='saved-address-select')return;const address=state.addressBook.find(a=>a.id===e.target.value);if(!address)return;const form=e.target.closest('#address-form');if(!form)return;$('#address-name',form).value=address.address;$('#address-lat',form).value=address.lat;$('#address-lng',form).value=address.lng;$('#address-phone',form).value=address.phone||'';if(state.addressMap){setAddressMarker(Number(address.lat),Number(address.lng));state.addressMap.setView([Number(address.lat),Number(address.lng)],16,{animate:true});}});
function renderSearchDishes(items){if(!isCustomer()||!state.q||state.view!=='explore'||!$('#restaurants-section'))return;$('#dish-search-results')?.remove();const matches=items.filter(i=>state.category==='All'||state.restaurants.find(r=>r.id===i.restaurant_id&&cuisineMatch(r)));const section=document.createElement('section');section.id='dish-search-results';section.style.marginBottom='27px';section.innerHTML=`<div class="section-heading"><div><h2>A little delicious by name</h2><p>${matches.length} dishes match “${esc(state.q)}”</p></div></div>${matches.length?`<div class="menu-grid">${matches.slice(0,12).map(i=>`<button class="menu-card" data-action="dish" data-id="${attr(i.id)}" ${i.available?'':'disabled'}><div class="menu-card-info"><h3>${esc(i.name)}</h3><div class="menu-description">${esc(i.restaurant_name)} · ${esc(i.description)}</div><div class="menu-card-foot"><strong>${money(i.price)}</strong><span class="add-round">+</span></div></div><img src="${attr(safeImage(i.image))}" alt="${attr(i.name)}"></button>`).join('')}</div>`:'<p class="muted" style="font-size:11px">No dishes matched. Try another name or explore a restaurant below.</p>'}`;$('#restaurants-section').before(section);}
let routeFrame=null;
function scheduleRouteView(){if(routeFrame===null)routeFrame=requestAnimationFrame(()=>{routeFrame=null;routeView();});}
window.addEventListener('hashchange',scheduleRouteView);
window.addEventListener('popstate',scheduleRouteView);
window.addEventListener('pagehide',event=>{if(event.persisted)document.body.hidden=true;});
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
document.addEventListener('submit',async e=>{const form=e.target;if(!form.matches('#dish-form,#promo-form,#address-form,#checkout-form,#review-form,#menu-form,#report-filter-form,#gps-form,#complete-form,#config-form,#account-create-form,#reason-form,#profile-form,#driver-shift-form'))return;e.preventDefault();await submitTask(form,async()=>{const fd=new FormData(form),data=Object.fromEntries(fd);switch(form.id){
case 'dish-form':{const p=dishPayload(form);if(!requireCustomer())return;if(!Number.isInteger(p.quantity)||p.quantity<1||p.quantity>99)throw new Error('Quantity must be a whole number between 1 and 99.');state.cart=await api(state.editCartId?'/api/cart/items/'+state.editCartId:'/api/cart/items',{method:state.editCartId?'PATCH':'POST',body:state.editCartId?{quantity:p.quantity,options:p.options,note:p.note}:p});state.quote=null;renderBasket();closeModal();toast(state.editCartId?'Your basket is just right.':'A little delicious, added to your basket.');break;}
case 'promo-form':{const promo=data.promo.trim().toUpperCase();if(!['','WELCOME10','FREESHIP'].includes(promo))throw new Error('Promo code is invalid. Use WELCOME10 or FREESHIP.');state.promo=promo;state.quote=null;renderBasket();toast(state.promo?'Your little treat will apply to the restaurant you check out.':'Promo removed.');break;}
case 'address-form':{
  if(!requireCustomer())return;
  const saved=state.addressBook.find(a=>a.id===data.saved_address_id);
  const lat=saved?Number(saved.lat):$('#address-lat',form).valueAsNumber;
  const lng=saved?Number(saved.lng):$('#address-lng',form).valueAsNumber;
  if(!validDeliveryCoordinates(lat,lng)){
    $('#address-coordinates',form).open=true;
    throw new Error('Use your current location or enter valid latitude and longitude for the delivery address.');
  }
  const selectedAddress=saved?.address||data.address.trim();
  if(selectedAddress.length<5)throw new Error('Enter the street address for your delivery.');
  let savedAddressId=saved?.id||null;
  if(fd.has('save_address')&&!saved){
    const result=await api('/api/addresses',{method:'POST',body:{label:data.address_label.trim()||'Home',address:selectedAddress,lat,lng,phone:data.phone.trim(),is_default:state.addressBook.length===0}});
    savedAddressId=result.address.id;
    await refreshAddressBook();
  }
  saveDeliveryAddress({id:savedAddressId,address:selectedAddress,lat,lng,phone:data.phone.trim()});
  state.quote=null;
  state.catalogLoaded=false;
  state.catalogRequest=null;
  updateDeliveryLabel();
  await loadCatalog();
  if(state.view==='explore')renderExplore();
  renderBasket();
  closeModal();
  toast('Delivery details saved.');
  if(form.dataset.next==='checkout')await showCheckout(state.pendingCheckoutRestaurantId);
  else{state.quote=null;renderBasket();}
  break;
}
case 'checkout-form':{
  if(!requireCustomer()||!state.address)return;
  const address=state.address;
  const userId=state.user.id;
  const body={restaurant_id:data.restaurant_id,address:address.address,lat:address.lat,lng:address.lng,phone:data.phone.trim(),note:data.note,payment_method:data.payment_method,promo_code:state.promo,idempotency_key:form.dataset.key||(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2))};
  form.dataset.key=body.idempotency_key;
  const result=await api('/api/orders',{method:'POST',body});
  if(state.user?.id!==userId)return;
  saveDeliveryAddress({...address,phone:body.phone});
  state.promo='';
  await refreshCart();
  updateDeliveryLabel();
  closeModal();
  $('.basket-panel').classList.remove('mobile-open');
  state.pendingCheckoutRestaurantId=null;
  toast('Your restaurant order is in. Other dishes remain in your basket.');
  go(result.payment_url?result.payment_url.replace(/^\//,''):'orders/'+result.order.id);
  break;
}
case 'review-form':await api('/api/orders/'+form.dataset.order+'/reviews',{method:'POST',body:{target_type:form.dataset.type,target_id:form.dataset.target,rating:state.rating,comment:data.comment}});closeModal();toast('Thanks for spreading a little good.');await renderTracking(form.dataset.order);break;
case 'menu-form':{const buildOptions=kind=>{const names=fd.getAll(kind+'_names');const prices=fd.getAll(kind+'_prices');return names.map((name,n)=>({name:String(name).trim(),price:Number(prices[n]||0)})).filter(v=>v.name);};const options={sizes:buildOptions('size'),toppings:buildOptions('topping'),sugar:String(data.sugar_choices||'').split(',').map(s=>s.trim()).filter(Boolean),ice:String(data.ice_choices||'').split(',').map(s=>s.trim()).filter(Boolean)};const payload={code:data.code.trim(),name:data.name.trim(),description:data.description.trim(),category:data.category.trim(),price:Number(data.price),image:data.image||'',available:fd.has('available'),options};await api('/api/restaurant/menu'+(form.dataset.id?'/'+form.dataset.id:''),{method:form.dataset.id?'PATCH':'POST',body:payload});closeModal();toast('Your menu is looking good.');await renderRestaurantWorkspace({silent:true});break;}
case 'report-filter-form':await loadReports(form.dataset.selector,data.from_date,data.to_date,data.status,data.area,data.restaurant_id);break;
case 'gps-form':await api('/api/driver/location',{method:'POST',body:{lat:Number(data.lat),lng:Number(data.lng)}});closeModal();toast('Your current location has been shared.');await renderDriverWorkspace({silent:true});break;
case 'complete-form':await api('/api/driver/trips/'+form.dataset.id+'/complete',{method:'POST',body:{cod_received:fd.has('cod_received')}});closeModal();toast('Delivered. Your earnings are recorded — thanks for the good ride.');await renderDriverWorkspace({silent:true});break;
case 'config-form':await api('/api/admin/config',{method:'PATCH',body:Object.fromEntries(Object.entries(data).map(([k,v])=>[k,Number(v)]))});toast('Dispatch settings saved for future quotes and deliveries.');await renderAdminWorkspace({silent:true});break;
case 'account-create-form':{const payload={name:data.name.trim(),email:data.email.trim(),password:data.password,phone:data.phone.trim(),role:data.role};if(data.role==='restaurant')payload.restaurant={name:data.r_name.trim(),description:data.r_description.trim(),category:data.r_category.trim(),address:data.r_address.trim(),lat:Number(data.r_lat),lng:Number(data.r_lng),image:data.r_image.trim()};await api('/api/admin/users',{method:'POST',body:payload});closeModal();toast('A new neighbor has an account.');await renderAdminWorkspace({silent:true});break;}
case 'profile-form':{const result=await api('/api/auth/profile',{method:'PATCH',body:{name:data.name.trim(),phone:data.phone.trim()}});state.user=result.user;updateAccount();closeModal();toast('Your profile is up to date.');break;}
case 'driver-shift-form':await api('/api/admin/driver-shifts',{method:'POST',body:{driver_id:data.driver_id,starts_at:data.starts_at,ends_at:data.ends_at,note:data.note.trim()}});toast('Driver shift scheduled.');await renderAdminWorkspace({silent:true});break;
case 'reason-form':{const {kind,id}=form.dataset;let path,body={reason:data.reason.trim()};if(kind==='cancel')path='/api/orders/'+id+'/cancel';if(kind==='restaurant-reject'){path='/api/restaurant/suborders/'+id+'/status';body.status='rejected';}if(kind==='driver-decline')path='/api/driver/trips/'+id+'/decline';if(kind==='driver-incident')path='/api/driver/trips/'+id+'/incident';if(kind==='driver-app-reject'){path='/api/admin/driver-applications/'+id+'/review';body.status='rejected';}if(kind==='admin-cancel'||kind==='admin-retry'){path='/api/admin/orders/'+id+'/resolve';body.action=kind==='admin-cancel'?'cancel':'retry_dispatch';}await api(path,{method:'POST',body});closeModal();toast(kind==='driver-incident'?'Incident reported. Support can now review this delivery.':'The update is saved. Everyone’s order status is current.');if(kind==='cancel')await renderTracking(id);else if(kind==='restaurant-reject')await renderRestaurantWorkspace({silent:true});else if(kind==='driver-app-reject'||kind.startsWith('admin'))await renderAdminWorkspace({silent:true});else if(kind.startsWith('driver'))await renderDriverWorkspace({silent:true});else await renderAdminWorkspace({silent:true});break;}
}});});
async function boot(){
  hydrateIcons();setMain(loading());
  try{
    const {user}=await api('/api/auth/me');
    if(!user)return redirectToSignIn();
    state.user=user;loadDeliveryAddress();state.sessionReady=true;
    updateAccount();
    if(isCustomer()){
      const addresses=await refreshAddressBook();
      const preferred=addresses.find(a=>a.id===state.address?.id)||addresses.find(a=>a.is_default);
      if(preferred)saveDeliveryAddress(preferred);
      renderBasket();
      refreshCart().catch(err=>{if(state.user?.id===user.id)toast(errorText(err),true);});
    }
    startEventStream();
    await routeView();
  }catch(e){setMain(empty('Gather couldn’t load',errorText(e),'retry-session','Try again','warning'));}
}
boot();
