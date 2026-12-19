"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem("cookbox_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("cookbox_"+k,JSON.stringify(v))}};
const money=n=>"$"+Number(n).toFixed(2);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- Recipe catalogue: 24 recipes ---------- */
/* fields: id,name,category,tags,time,difficulty,calories,protein,carbs,fat,rating,reviewCount,image,description,main ingredients,allergens,tip,week */
const RAW=[
["herb-salmon","Herb-Crusted Salmon & Lemon Greens","Fish",["High Protein","Calorie Smart","Quick"],25,"Easy",520,38,24,28,4.9,2314,"262959","Flaky salmon with a crisp herb crumb, lemony greens and cherry tomatoes — the plate our cooks reach for on busy Tuesdays.","salmon fillets|lemon|parsley & dill|baby greens|cherry tomatoes","Fish, Gluten","Pat the salmon very dry before crumbing; that is what makes the crust stay crisp.","both"],
["smoky-skewers","Smoky Chicken Skewers & Herb Salad","Meat",["High Protein","Family"],30,"Easy",560,44,32,24,4.8,1876,"106343","Charred, spice-rubbed chicken skewers over a bright herb salad with warm flatbread for mopping up the juices.","chicken thigh|smoked paprika|flatbreads|herb salad leaves|yoghurt","Gluten, Milk","Soak wooden skewers for ten minutes so they do not scorch under the grill.","both"],
["shrimp-tagliatelle","Garlic Shrimp Tagliatelle","Fish",["Quick","High Protein"],20,"Easy",610,34,68,20,4.9,3021,"1279330","Silky tagliatelle tossed with garlic shrimp, chilli, spinach and a squeeze of lemon. Twenty minutes, one pan, zero fuss.","tagliatelle|shrimp|garlic & chilli|spinach|parmesan","Gluten, Shellfish, Milk, Egg","Save a mug of pasta water — a splash turns the sauce glossy.","both"],
["chicken-wraps","Grilled Chicken & Lime Wraps","Family",["Family","Quick","High Protein"],20,"Easy",590,40,54,20,4.7,1543,"461198","Juicy grilled chicken, crunchy slaw and lime crema folded into warm wraps. A family favourite that never lasts long.","chicken breast|tortilla wraps|cabbage slaw|lime|avocado","Gluten, Egg","Warm the wraps for twenty seconds a side so they fold without cracking.","both"],
["greek-salad","Village Greek Salad & Whipped Feta","Vegetarian",["Vegetarian","Calorie Smart","Quick"],15,"Easy",410,14,28,26,4.8,987,"1059905","Tomatoes, cucumber, olives and peppers over whipped feta with oregano oil and grilled sourdough.","feta|tomatoes|cucumber|olives|sourdough","Milk, Gluten","Salt the tomatoes first and let them sit — their juices become the dressing.","both"],
["tomato-soup","Roasted Tomato Soup & Basil Oil","Vegan",["Vegan","Vegetarian","Calorie Smart"],35,"Easy",360,9,48,13,4.7,1204,"539451","Slow-roasted tomatoes blended silky with basil oil and crusty bread for dunking.","tomatoes|onion & garlic|basil|vegetable stock|crusty bread","Gluten, Celery","Roast until the tomato edges darken; that caramel depth is the whole point.","this"],
["chicken-biryani","Saffron Chicken Biryani","Meat",["Family","High Protein"],45,"Medium",720,42,78,24,4.9,2765,"1624487","Layered saffron rice, spiced chicken and crispy onions, sealed and steamed the proper way.","chicken|basmati rice|saffron|fried onions|mint & coriander","Milk","Rest the biryani off the heat for ten minutes before opening the lid.","both"],
["chicken-ramen","Miso Chicken Ramen","Meat",["High Protein"],35,"Medium",640,41,70,20,4.8,1988,"884600","Rich miso broth, springy noodles, sliced chicken and a jammy egg with nori and spring onions.","ramen noodles|chicken|miso paste|eggs|nori & spring onion","Gluten, Soy, Egg, Sesame","Six and a half minutes is the sweet spot for a jammy yolk.","next"],
["veg-noodles","Rainbow Vegetable Noodles","Vegan",["Vegan","Vegetarian","Quick"],18,"Easy",480,13,76,13,4.6,876,"2456435","Wok-tossed noodles with peppers, greens and a ginger-soy glaze. Faster than ordering in.","noodles|peppers|pak choi|ginger|soy & sesame","Gluten, Soy, Sesame","Get the wok properly hot before anything goes in.","both"],
["sushi-night","Salmon Sushi Night Platter","Fish",["High Protein"],50,"Hard",580,32,72,16,4.9,1432,"2323398","Roll your own maki and nigiri with seasoned sushi rice, salmon, avocado and cucumber.","sushi rice|salmon|nori sheets|avocado|cucumber","Fish, Soy, Sesame","Wet your hands before shaping rice so it does not stick to your fingers.","next"],
["smash-burger","Double Smash Burger & Slaw","Family",["Family","High Protein"],25,"Easy",780,45,52,42,4.8,3210,"1639557","Two lacy-edged patties, melted cheddar and pickles in a brioche bun with crunchy slaw.","beef mince|brioche buns|cheddar|pickles|slaw mix","Gluten, Milk, Egg, Mustard","Press the patties thin and leave them alone — the crust is the flavour.","both"],
["sweet-potato","Loaded Sweet Potato Wedges","Vegan",["Vegan","Vegetarian","Calorie Smart"],35,"Easy",450,11,62,17,4.7,765,"1640772","Smoky wedges piled with black beans, salsa, herbs and a tahini drizzle.","sweet potatoes|black beans|tomato salsa|tahini|coriander","Sesame","Cut wedges the same thickness so they roast evenly.","this"],
["caesar","Chicken Caesar Crunch Salad","Meat",["High Protein","Calorie Smart","Quick"],20,"Easy",490,39,22,26,4.8,1675,"2097090","Grilled chicken, crisp romaine, sourdough croutons and a lemony Caesar dressing.","chicken breast|romaine|sourdough|parmesan|lemon","Gluten, Milk, Egg, Fish","Dress the leaves at the very last moment to keep them crisp.","both"],
["penne","Creamy Mushroom Penne","Vegetarian",["Vegetarian","Family"],25,"Easy",640,21,82,24,4.7,1345,"1438672","Golden mushrooms folded through penne in a garlic cream sauce with thyme and parmesan.","penne|mushrooms|cream|garlic|parmesan","Gluten, Milk","Brown the mushrooms in batches; crowding makes them steam instead.","both"],
["roast-chicken","Sunday Roast Chicken & Roots","Family",["Family","High Protein"],60,"Medium",690,48,44,34,4.9,2544,"2673353","Herb-butter chicken roasted over root vegetables with pan gravy. Sunday, sorted.","whole chicken|root vegetables|herb butter|stock|thyme","Milk, Celery","Rest the bird for fifteen minutes — the juices stay in the meat, not on the board.","next"],
["steak-asparagus","Steak, Asparagus & Stuffed Tomato","Meat",["High Protein","Calorie Smart"],30,"Medium",590,46,18,36,4.9,1120,"675951","Seared steak with asparagus, a herbed stuffed tomato and a glossy pan sauce.","beef steak|asparagus|tomatoes|herbs|butter","Milk","Bring the steak to room temperature before it meets the pan.","both"],
["lamb-rack","Herb Lamb Rack & Spring Vegetables","Meat",["High Protein"],45,"Hard",660,40,26,42,4.9,689,"323682","A showpiece rack of lamb with a herb crust, baby vegetables and red-wine jus.","rack of lamb|breadcrumbs & herbs|baby carrots|peas|red wine jus","Gluten, Milk","Use a thermometer: 54°C gives you blushing, tender lamb.","next"],
["samosas","Crisp Vegetable Samosas & Salad","Vegan",["Vegan","Vegetarian"],40,"Medium",520,12,68,21,4.6,543,"2474658","Spiced potato and pea samosas with a crunchy salad and tamarind dip.","potatoes|peas|pastry sheets|spice blend|tamarind","Gluten","Seal the pastry edges with water and press firmly — no leaks in the oil.","this"],
["pav-bhaji","Pav Bhaji & Buttered Buns","Vegetarian",["Vegetarian","Family"],35,"Easy",560,15,74,21,4.8,934,"5410400","Mumbai-style mashed vegetable curry with soft buttered buns and a squeeze of lime.","mixed vegetables|potatoes|pav buns|butter|lime & onion","Gluten, Milk","Mash half, leave half chunky — that contrast is what makes it sing.","both"],
["grain-bowl","Harvest Grain & Vegetable Bowl","Vegan",["Vegan","Vegetarian","Calorie Smart","High Protein"],25,"Easy",500,18,64,18,4.7,1287,"1640777","Quinoa, roasted vegetables, chickpeas and greens with a lemon-tahini dressing.","quinoa|chickpeas|seasonal vegetables|leafy greens|tahini","Sesame","Dress the grains while warm so they drink in the flavour.","both"],
["berry-salad","Avocado, Strawberry & Leaf Salad","Vegetarian",["Vegetarian","Calorie Smart","Quick"],15,"Easy",390,10,30,25,4.6,654,"1213710","Creamy avocado, sweet strawberries and peppery leaves with toasted seeds and rye crisps.","avocado|strawberries|salad leaves|seeds|rye bread","Gluten, Sesame","Slice the avocado last so it stays bright green.","next"],
["stir-bowls","Ginger Greens Stir-Fry Bowls","Vegan",["Vegan","Vegetarian","Quick","Calorie Smart"],20,"Easy",440,14,58,15,4.7,842,"3026808","Two generous bowls of ginger greens, carrots and mushrooms over rice with chilli crunch.","rice|mushrooms|carrots|greens|ginger & chilli","Soy, Sesame","Add the greens in handfuls; they wilt down faster than you think.","both"],
["sliced-steak","Sliced Steak & Garden Vegetables","Meat",["High Protein","Calorie Smart"],28,"Medium",570,44,24,32,4.8,976,"299348","Resting-board steak sliced over garden vegetables with herb butter melting through.","beef steak|garden vegetables|herb butter|garlic|rosemary","Milk","Slice against the grain for the tenderest bite.","this"],
["curry-feast","Family Curry Night & Naan","Family",["Family","High Protein"],45,"Medium",730,38,76,28,4.9,2210,"958545","Two curries, fluffy naan and all the trimmings — a proper family curry night at home.","chicken|curry spices|naan breads|rice|yoghurt & herbs","Gluten, Milk, Mustard","Bloom the spices in hot oil for thirty seconds before anything else.","both"]
];
const RECIPES=RAW.map(r=>({id:r[0],name:r[1],cat:r[2],tags:r[3],time:r[4],diff:r[5],cal:r[6],protein:r[7],carbs:r[8],fat:r[9],rating:r[10],reviews:r[11],img:"images/"+r[12]+".jpg",desc:r[13],mains:r[14].split("|"),allergens:r[15],tip:r[16],week:r[17]}));
const byId=id=>RECIPES.find(r=>r.id===id);
const CATS=["All","Meat","Fish","Vegetarian","Vegan","Family","Quick","Calorie Smart","High Protein"];
const ADDONS=[
 {id:"breakfast",name:"Breakfast Bundle",desc:"Pancake mix, berries, eggs and maple syrup for slow mornings.",price:12.99,img:"images/376464.jpg"},
 {id:"dessert",name:"Dessert Duo",desc:"Chocolate brownies and baked cheesecake, ready to warm and serve.",price:10.49,img:"images/3026804.jpg"},
 {id:"smoothie",name:"Smoothie Pack",desc:"Five fruit-and-greens smoothie kits, freezer-ready.",price:14.99,img:"images/1099680.jpg"},
 {id:"pantry",name:"Pantry Staples Box",desc:"Avocado toast kit, grains, oils and the everyday essentials.",price:16.99,img:"images/566566.jpg"}];

/* ---------- Plan pricing ---------- */
function perServing(people,meals){const base={3:7.99,4:7.49,5:6.99,6:6.49}[meals]||7.49;const off=people===4?0.5:people===6?0.9:0;return +(base-off).toFixed(2)}
function planMath(p,m){const per=perServing(p,m),box=+(per*p*m).toFixed(2);return{per,box,monthly:+(box*4.33).toFixed(2),first:+(box*0.6).toFixed(2),servings:p*m}}
function getPlan(){return store.get("plan",{people:2,meals:4,addons:[]})}
function setPlan(p){store.set("plan",p)}
function getBox(){return store.get("box",[])}
function setBox(b){store.set("box",b)}
function getFavs(){return store.get("favs",[])}
function session(){return store.get("session",null)}
function accounts(){return store.get("accounts",[])}
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}
function stars(r){const f=Math.round(r);return "★".repeat(f)+"☆".repeat(5-f)}

/* ---------- Theme ---------- */
function applyTheme(){document.documentElement.dataset.theme=store.get("theme","light")}
applyTheme();

/* ---------- Header / footer ---------- */
function headerHTML(){
 const s=session(),plan=getPlan(),box=getBox();
 return `<div class="topbar">First box 40% off with code WELCOME40 · Free delivery on every box · Skip, pause or cancel anytime</div>
 <header class="site"><div class="wrap nav">
  <a class="logo" href="index.html"><span class="logo-mark">▦</span>CookBox&nbsp;Daily</a>
  <nav class="navlinks"><a href="menu.html">This Week's Menu</a><a href="plans.html">Plans</a><a href="how.html">How It Works</a><a href="gift.html">Gift Cards</a><a href="about.html">About</a></nav>
  <div class="nav-actions">
   <button class="icon-btn" id="themeBtn" aria-label="Toggle dark and light theme" title="Theme">${store.get("theme","light")==="dark"?"☀":"☾"}</button>
   <a class="btn ghost small" href="menu.html">My Box (${box.length}/${plan.meals})</a>
   ${s?`<a class="btn green small" href="dashboard.html">Hi, ${esc(s.name.split(" ")[0])}</a><button class="btn ghost small" id="logoutBtn">Log out</button>`
      :`<a class="btn ghost small" href="login.html">Log in</a><a class="btn small" href="signup.html">Get 40% off</a>`}
  </div></div></header>
 <div class="mobile-cta"><a class="btn" href="plans.html">See plans · first box 40% off</a></div>`;
}
function footerHTML(){
 return `<footer class="site"><div class="wrap">
 <div class="foot-grid">
  <div><a class="logo" style="color:#fff8ec" href="index.html"><span class="logo-mark">▦</span>CookBox Daily</a>
  <p style="color:#cfe0c9">Dinner decided, ingredients measured. Fresh recipe boxes delivered to 2.4 million home cooks, with skip, pause and cancel in two taps.</p>
  <p class="small">hello@cookboxdaily.example · 0800 555 0142<br>Mon–Sat, 8am–8pm</p></div>
  <div><h4>Cook</h4><ul><li><a href="menu.html">This week's menu</a></li><li><a href="plans.html">Plans &amp; pricing</a></li><li><a href="how.html">How it works</a></li><li><a href="gift.html">Gift cards</a></li></ul></div>
  <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="contact.html">Contact</a></li><li><a href="faq.html">FAQ</a></li><li><a href="dashboard.html">My account</a></li></ul></div>
  <div><h4>Good to know</h4><ul><li><a href="policies.html#privacy">Privacy</a></li><li><a href="policies.html#terms">Terms</a></li><li><a href="policies.html#delivery">Delivery &amp; returns</a></li><li><a href="policies.html#allergens">Allergen guide</a></li></ul></div>
 </div>
 <hr style="border-color:#2c4630;margin:34px 0 18px">
 <p class="small" style="color:#9db894">© 2026 CookBox Daily Ltd. Photography via Pexels under the Pexels License. Prices include delivery. Subscription renews weekly until skipped, paused or cancelled.</p>
 </div></footer>`;
}
function mountChrome(){
 const h=$("#site-header"),f=$("#site-footer");
 if(h)h.innerHTML=headerHTML(); if(f)f.innerHTML=footerHTML();
 const tb=$("#themeBtn"); if(tb)tb.onclick=()=>{const next=store.get("theme","light")==="dark"?"light":"dark";store.set("theme",next);applyTheme();mountChrome();toast(next==="dark"?"Dark theme on — easier on the eyes at night.":"Light theme on.")};
 const lo=$("#logoutBtn"); if(lo)lo.onclick=()=>{store.set("session",null);toast("You are logged out. See you at dinner.");setTimeout(()=>location.href="index.html",700)};
}
function refreshBoxBadge(){mountChrome()}

/* ---------- Recipe cards / box / favourites ---------- */
function recipeCard(r){
 const fav=getFavs().includes(r.id),inBox=getBox().includes(r.id);
 return `<article class="card recipe-card">
  <a href="recipe.html?id=${r.id}"><img src="${r.img}" alt="${esc(r.name)}" loading="lazy"></a>
  <div class="recipe-body">
   <div>${r.tags.map(t=>`<span class="tag${t==="Quick"?" orange":""}">${t}</span>`).join("")}</div>
   <h3><a href="recipe.html?id=${r.id}">${esc(r.name)}</a></h3>
   <p class="muted small">${esc(r.desc)}</p>
   <div class="recipe-meta"><span>◷ ${r.time} min</span><span>${r.diff}</span><span>${r.cal} kcal</span><span class="stars">${stars(r.rating)}</span><span>${r.rating} (${r.reviews.toLocaleString()})</span></div>
   <div class="card-actions">
    <button class="btn small ${inBox?"green":""}" data-add="${r.id}">${inBox?"In your box ✓":"Add to box"}</button>
    <button class="heart ${fav?"on":""}" data-fav="${r.id}" aria-label="Save ${esc(r.name)} to favourites">${fav?"♥":"♡"}</button>
   </div>
  </div></article>`;
}
function bindCards(root=document){
 root.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>toggleBox(b.dataset.add));
 root.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
   let favs=getFavs();const id=b.dataset.fav;
   if(favs.includes(id)){favs=favs.filter(x=>x!==id);toast("Removed from favourites.")}else{favs.push(id);toast("Saved to favourites ♥")}
   store.set("favs",favs);document.dispatchEvent(new CustomEvent("cookbox:rerender"));
 });
}
function toggleBox(id){
 let box=getBox();const plan=getPlan();const r=byId(id);
 if(box.includes(id)){box=box.filter(x=>x!==id);setBox(box);toast(r.name+" removed from your box.")}
 else{
   if(box.length>=plan.meals){toast(`Your box holds ${plan.meals} meals. Remove one, or pick a bigger plan on the Plans page.`);return}
   box.push(id);setBox(box);toast(`${r.name} added — ${box.length} of ${plan.meals} meals chosen.`);
 }
 refreshBoxBadge();document.dispatchEvent(new CustomEvent("cookbox:rerender"));
}
function boxBarHTML(){
 const plan=getPlan(),box=getBox(),m=planMath(plan.people,plan.meals);
 const names=box.map(id=>byId(id)?.name).filter(Boolean);
 return `<div class="boxbar"><div><b>Your box: ${box.length} of ${plan.meals} meals</b> · for ${plan.people} people<br><span class="small">${names.length?esc(names.join(" · ")):"Pick recipes above to fill this week's box."}</span></div>
 <div style="text-align:right"><b>${money(m.box)}</b> <span class="small">per box · ${money(m.per)} per serving</span><br>
 <a class="btn small" href="${box.length?"checkout.html":"plans.html"}">${box.length?"Checkout":"Choose a plan"}</a></div></div>`;
}

/* ---------- Plan selector widget ---------- */
function planSelectorHTML(idPrefix){
 const p=getPlan();
 const btn=(kind,val,label)=>`<button type="button" class="choice ${p[kind]===val?"on":""}" data-plan-${kind}="${val}">${label}</button>`;
 return `<div class="selector" id="${idPrefix}">
  <p class="eyebrow">Build your box</p><h3 style="font-size:1.8rem">How many mouths, how many nights?</h3>
  <label>People</label><div class="choice-row">${[2,4,6].map(n=>btn("people",n,n+" people")).join("")}</div>
  <label>Meals per week</label><div class="choice-row">${[3,4,5,6].map(n=>btn("meals",n,n+" meals")).join("")}</div>
  <div class="price-line"><span>Per serving</span><b data-ps-per></b></div>
  <div class="price-line"><span>Per box (delivery included)</span><b data-ps-box></b></div>
  <div class="price-line"><span>First box with WELCOME40</span><b style="color:var(--carrot)" data-ps-first></b></div>
  <div class="price-line"><span>Typical month</span><b data-ps-month></b></div>
  <p class="small muted">Skip a week, pause for holidays or cancel anytime from your account — no phone call, no fuss. Change meals until Tuesday 11:59pm before delivery.</p>
  <a class="btn" href="menu.html" style="width:100%">Pick this week's recipes</a>
 </div>`;
}
function bindPlanSelector(root=document){
 const update=()=>{const p=getPlan(),m=planMath(p.people,p.meals);
  $$("[data-ps-per]").forEach(e=>e.textContent=money(m.per));
  $$("[data-ps-box]").forEach(e=>e.textContent=money(m.box));
  $$("[data-ps-first]").forEach(e=>e.textContent=money(m.first));
  $$("[data-ps-month]").forEach(e=>e.textContent=money(m.monthly));
  $$("[data-plan-people]").forEach(b=>b.classList.toggle("on",+b.dataset.planPeople===p.people));
  $$("[data-plan-meals]").forEach(b=>b.classList.toggle("on",+b.dataset.planMeals===p.meals));
 };
 $$("[data-plan-people]").forEach(b=>b.onclick=()=>{const p=getPlan();p.people=+b.dataset.planPeople;setPlan(p);let box=getBox();if(box.length>p.meals)setBox(box.slice(0,p.meals));update();refreshBoxBadge();document.dispatchEvent(new CustomEvent("cookbox:plan"))});
 $$("[data-plan-meals]").forEach(b=>b.onclick=()=>{const p=getPlan();p.meals=+b.dataset.planMeals;setPlan(p);let box=getBox();if(box.length>p.meals)setBox(box.slice(0,p.meals));update();refreshBoxBadge();document.dispatchEvent(new CustomEvent("cookbox:plan"))});
 update();
}

/* ---------- Postcode checker ---------- */
function checkPostcode(code){
 code=String(code||"").trim().toUpperCase();
 if(!/^[A-Z0-9][A-Z0-9 -]{2,9}$/.test(code))return{ok:false,msg:"Enter a postcode like SW1A 1AA or 10001 so we can check your street."};
 const n=[...code].reduce((a,c)=>a+c.charCodeAt(0),0);
 const days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
 return{ok:true,msg:`Great news — we deliver to ${code} on ${days[n%6]}s and ${days[(n+3)%6]}s, 7am–9pm. Your first box can arrive this week.`};
}
function bindPostcode(inputId,outId,btnId){
 const btn=document.getElementById(btnId);if(!btn)return;
 btn.onclick=()=>{const r=checkPostcode(document.getElementById(inputId).value);const o=document.getElementById(outId);
  o.textContent=r.msg;o.className=r.ok?"ok":"err";if(r.ok)store.set("postcode",document.getElementById(inputId).value.trim().toUpperCase())};
}

/* ---------- Auth: salted SHA-256, never plain text ---------- */
async function hashPassword(password,salt){
 const data=new TextEncoder().encode(salt+":"+password);
 const buf=await crypto.subtle.digest("SHA-256",data);
 return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
function newSalt(){return [...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join("")}
async function createAccount(name,email,password,extra={}){
 const list=accounts();
 if(list.some(a=>a.email===email))throw new Error("An account with that email already exists. Try logging in instead.");
 const salt=newSalt();const hash=await hashPassword(password,salt);
 const acct={name,email,salt,hash,created:new Date().toISOString(),diet:extra.diet||"No preference",household:extra.household||2,address:"",coins:250};
 list.push(acct);store.set("accounts",list);
 store.set("session",{name,email});return acct;
}
async function loginAccount(email,password){
 const acct=accounts().find(a=>a.email===email);
 if(!acct)throw new Error("No account found for that email. Check the spelling or create an account.");
 const hash=await hashPassword(password,acct.salt);
 if(hash!==acct.hash)throw new Error("That password does not match this account. Try again or reset it.");
 store.set("session",{name:acct.name,email:acct.email});return acct;
}
function currentAccount(){const s=session();return s?accounts().find(a=>a.email===s.email)||null:null}
function saveAccount(acct){store.set("accounts",accounts().map(a=>a.email===acct.email?acct:a))}
const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

/* ---------- Shared bits ---------- */
function newsletterHTML(){return `<div class="band"><div class="grid2" style="align-items:center">
 <div><p class="eyebrow" style="color:var(--gold)">The Sunday Menu Letter</p><h2>Next week's menu, in your inbox first</h2>
 <p class="muted">One email on Sunday: the new recipes, a cook's tip worth stealing, and subscriber-only offers. No noise.</p></div>
 <form id="newsForm"><label for="newsEmail" style="color:#fff8ec">Email address</label>
 <div style="display:flex;gap:10px;flex-wrap:wrap"><input id="newsEmail" type="email" style="flex:1;min-width:220px" autocomplete="email">
 <button class="btn" type="submit">Join free</button></div><p class="err" id="newsErr"></p></form></div></div>`}
function bindNewsletter(){const f=$("#newsForm");if(!f)return;f.onsubmit=e=>{e.preventDefault();const em=$("#newsEmail").value.trim().toLowerCase();
 if(!validEmail(em)){$("#newsErr").textContent="Enter a valid email address.";return}
 const list=store.get("newsletter",[]);if(!list.includes(em))list.push(em);store.set("newsletter",list);
 $("#newsErr").textContent="";toast("Welcome to the Sunday Menu Letter — first edition lands this Sunday.");f.reset()}}

const FAQS=[
["Where and when do you deliver?","We deliver nationwide, Monday to Saturday, in two-hour windows between 7am and 9pm. Enter your postcode on the home page to see your delivery days. Boxes stay chilled for up to 12 hours on the doorstep thanks to wool insulation and ice packs."],
["Can I skip, pause or cancel?","Yes — anytime, in two taps from your account page. Skip next week, pause for up to eight weeks, or cancel outright. There is no minimum term and no cancellation fee. Changes apply until Tuesday 11:59pm before your delivery day."],
["How does the first-box offer work?","New customers get 40% off their first box with code WELCOME40 at checkout. The discount applies to the box price; add-ons are charged at their listed price. One offer per household."],
["What if my box arrives damaged or an item is missing?","Tell us within 48 hours from the Contact page or your account and we will credit the affected meals to your next box or refund them — your choice. A photo helps us fix the packing line, but it is never required."],
["How is the packaging recycled?","Cardboard and paper go in household recycling, the wool insulation is compostable or returnable in your next box, and ice packs can be drained and recycled with soft plastics. Our boxes are 92% kerbside-recyclable by weight."],
["Can I choose vegetarian, vegan or calorie-conscious meals?","Every week includes at least eight vegetarian recipes, five vegan, six under 550 kcal and eight with 35g+ protein. Use the filters on the menu page, and save your preference in your account so your box is pre-filled your way."],
["How long do ingredients stay fresh?","Meat and fish are packed for five days from delivery, vegetables for seven. Cook fish and leafy recipes first; the recipe cards mark a 'cook first' order for your box."],
["Do gift cards expire?","Gift cards are valid for 24 months, can be spent across multiple boxes, and the remaining balance always shows in your account."]];
function faqHTML(list){return list.map((f,i)=>`<div class="faq-item"><button class="faq-q" type="button">${esc(f[0])}<span>＋</span></button><div class="faq-a"><p>${esc(f[1])}</p></div></div>`).join("")}
function bindFaq(root=document){root.querySelectorAll(".faq-q").forEach(q=>q.onclick=()=>q.parentElement.classList.toggle("open"))}

const REVIEWS=[
["Priya S.","London","We stopped the 6pm 'what's for dinner' argument entirely. The biryani tastes like my mum's, which I did not expect from a box.",5],
["Marcus T.","Manchester","Skipped two weeks for a holiday in about ten seconds. Ingredients are genuinely fresh and the 20-minute recipes are actually 20 minutes.",5],
["Elena R.","Bristol","The calorie-smart filter keeps me honest without sad salads. Down 4kg and still eating pasta on Fridays.",5],
["James & Aisha","Leeds","Family plan feeds four hungry people with leftovers for lunch. Kids now fight over who gets to stir.",4],
["Tom W.","Glasgow","Gifted a box to my dad after his surgery. He rang me just to describe the salmon. Customer care were lovely when a herb pot leaked.",5],
["Sofia M.","Cardiff","Vegetarian options that feel like main events, not afterthoughts. The pav bhaji is on monthly rotation in our house.",5]];
function reviewsHTML(n=3){return `<div class="grid3">${REVIEWS.slice(0,n).map(r=>`<article class="card review-card">
 <div style="display:flex;gap:12px;align-items:center"><span class="avatar">${esc(r[0][0])}</span><div><b>${esc(r[0])}</b><br><span class="muted small">${esc(r[1])} · verified customer</span></div></div>
 <p class="stars" style="margin:14px 0 6px">${stars(r[3])}</p><p>“${esc(r[2])}”</p></article>`).join("")}</div>`}

/* ---------- Page: home ---------- */
function pageHome(){
 const featured=RECIPES.filter(r=>r.week!=="next").slice(0,6);
 $("#featured").innerHTML=featured.map(recipeCard).join("");bindCards($("#featured"));
 $("#homePlan").innerHTML=planSelectorHTML("homePlanBox");bindPlanSelector();
 $("#homeReviews").innerHTML=reviewsHTML(3);
 $("#homeFaq").innerHTML=faqHTML(FAQS.slice(0,4));bindFaq();
 $("#homeNews").innerHTML=newsletterHTML();bindNewsletter();
 bindPostcode("pcInput","pcOut","pcBtn");
 document.addEventListener("cookbox:rerender",()=>{const el=$("#featured");if(el){el.innerHTML=featured.map(recipeCard).join("");bindCards(el)}});
}

/* ---------- Page: menu ---------- */
function pageMenu(){
 let state={week:"this",cat:"All",q:"",sort:"featured"};
 const render=()=>{
  let list=RECIPES.filter(r=>state.week==="this"?r.week!=="next":r.week!=="this");
  if(state.cat!=="All")list=list.filter(r=>r.cat===state.cat||r.tags.includes(state.cat));
  if(state.q){const q=state.q.toLowerCase();list=list.filter(r=>(r.name+" "+r.desc+" "+r.cat+" "+r.tags.join(" ")).toLowerCase().includes(q))}
  const sorters={time:(a,b)=>a.time-b.time,cal:(a,b)=>a.cal-b.cal,rating:(a,b)=>b.rating-a.rating,name:(a,b)=>a.name.localeCompare(b.name),featured:(a,b)=>b.reviews-a.reviews};
  list=[...list].sort(sorters[state.sort]);
  $("#menuCount").textContent=list.length+" recipes · "+(state.week==="this"?"delivering this week":"delivering next week");
  $("#menuGrid").innerHTML=list.length?list.map(recipeCard).join(""):`<div class="card card-pad"><h3>No recipes match that search</h3><p class="muted">Try a different ingredient or clear the filters to see the full menu.</p><button class="btn small" id="clearFilters">Clear filters</button></div>`;
  bindCards($("#menuGrid"));
  const cf=$("#clearFilters");if(cf)cf.onclick=()=>{state={...state,cat:"All",q:""};$("#menuSearch").value="";syncChips();render()};
  $("#menuBoxBar").innerHTML=boxBarHTML();
 };
 const syncChips=()=>$$("[data-cat]").forEach(c=>c.classList.toggle("on",c.dataset.cat===state.cat));
 $("#catChips").innerHTML=CATS.map(c=>`<button class="chip ${c==="All"?"on":""}" data-cat="${c}">${c}</button>`).join(" ");
 $$("[data-cat]").forEach(c=>c.onclick=()=>{state.cat=c.dataset.cat;syncChips();render()});
 $$("[data-week]").forEach(b=>b.onclick=()=>{state.week=b.dataset.week;$$("[data-week]").forEach(x=>x.classList.toggle("on",x===b));render()});
 $("#menuSearch").oninput=e=>{state.q=e.target.value;render()};
 $("#menuSort").onchange=e=>{state.sort=e.target.value;render()};
 document.addEventListener("cookbox:rerender",render);
 document.addEventListener("cookbox:plan",render);
 render();
}

/* ---------- Page: recipe detail ---------- */
function ingredientsFor(r,servings){
 const scale=servings/2;
 const base=r.mains.map((m,i)=>({qty:[2,1,2,1,1][i]||1,unit:["packs","pack","tbsp","pack","pack"][i]||"pack",name:m}));
 const extras=[{qty:2,unit:"tbsp",name:"olive oil (pantry)"},{qty:1,unit:"tsp",name:"sea salt & black pepper"},{qty:1,unit:"",name:"CookBox spice blend for this recipe"}];
 return [...base,...extras].map(x=>({...x,qty:+(x.qty*scale).toFixed(1)}));
}
function stepsFor(r){
 return [
  `Prep everything first: wash and chop the vegetables, and lay out the ${r.mains[0]} and ${r.mains[1]||"remaining ingredients"} so cooking feels calm, not rushed.`,
  `Heat a large pan over medium-high heat with a tablespoon of oil. Season the ${r.mains[0]} well and cook until golden on the outside — this is where the deep flavour comes from.`,
  `Add the ${r.mains[2]||"aromatics"} and cook for 2–3 minutes until fragrant, scraping up any golden bits from the base of the pan.`,
  `Bring everything together with the ${r.mains[3]||"vegetables"}${r.mains[4]?" and "+r.mains[4]:""}. Simmer or toss for 4–6 minutes until just tender and glossy. Taste, then adjust salt, acid and heat.`,
  `Rest for two minutes, plate generously, and finish with any fresh herbs or a squeeze of citrus from the box. Dinner is served.`];
}
function pageRecipe(){
 const id=new URLSearchParams(location.search).get("id")||RECIPES[0].id;
 const r=byId(id)||RECIPES[0];document.title=r.name+" · CookBox Daily";
 let servings=2;
 const saved=store.get("reviews",{})[r.id]||[];
 const render=()=>{
  const fav=getFavs().includes(r.id),inBox=getBox().includes(r.id);
  $("#recipeMain").innerHTML=`
  <p class="small"><a href="menu.html">← Back to this week's menu</a></p>
  <div class="detail-hero">
   <div><img class="main" src="${r.img}" alt="${esc(r.name)}">
    <div class="card card-pad" style="margin-top:20px"><h3>Chef's tip</h3><p class="muted">${esc(r.tip)}</p>
    <h3>Allergens</h3><p class="muted">Contains: ${esc(r.allergens)}. Packed in a kitchen that also handles nuts, sesame and shellfish.</p></div></div>
   <div><div>${r.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
    <h1 style="font-size:clamp(2.2rem,4.5vw,3.6rem)">${esc(r.name)}</h1>
    <p class="lead">${esc(r.desc)}</p>
    <div class="recipe-meta" style="font-size:1rem"><span>◷ ${r.time} minutes</span><span>${r.diff}</span><span class="stars">${stars(r.rating)}</span><span>${r.rating} · ${r.reviews.toLocaleString()} reviews</span></div>
    <div class="macro"><div><b>${r.cal}</b>kcal</div><div><b>${r.protein}g</b>protein</div><div><b>${r.carbs}g</b>carbs</div><div><b>${r.fat}g</b>fat</div></div>
    <label>Servings</label><div class="choice-row">${[2,4,6].map(n=>`<button class="choice ${servings===n?"on":""}" data-serv="${n}">${n} people</button>`).join("")}</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-add="${r.id}">${inBox?"In your box ✓ — tap to remove":"Add to this week's box"}</button>
    <button class="heart ${fav?"on":""}" data-fav="${r.id}" aria-label="Favourite">${fav?"♥":"♡"}</button>
    <a class="btn ghost" href="checkout.html">Go to checkout</a></div>
    <h2 style="font-size:1.9rem;margin-top:34px">In your box</h2>
    <ul class="ing">${ingredientsFor(r,servings).map(i=>`<li><span>${esc(i.name)}</span><b>${i.qty} ${esc(i.unit)}</b></li>`).join("")}</ul>
    <p class="small muted">Quantities shown for ${servings} people. Pantry staples marked as such come from your cupboard; everything else is measured and packed for you.</p>
   </div>
  </div>
  <div class="grid2" style="margin-top:44px;align-items:start">
   <div class="card card-pad"><h2 style="font-size:1.9rem">Cook it step by step</h2>
    <ol class="steps">${stepsFor(r).map(s=>`<li>${esc(s)}</li>`).join("")}</ol></div>
   <div>
    <div class="card card-pad"><h2 style="font-size:1.9rem">Cooks' reviews</h2>
     <div id="reviewList">${saved.length?saved.map(x=>`<p><span class="stars">${stars(x.stars)}</span> <b>${esc(x.name)}</b><br>${esc(x.text)}</p>`).join(""):`<p class="muted">Rated ${r.rating} from ${r.reviews.toLocaleString()} verified cooks. Cooked it? Tell the next person how it went.</p>`}</div>
     <form id="reviewForm"><label for="rvName">Your name</label><input id="rvName" autocomplete="name">
     <label for="rvStars">Your rating</label><select id="rvStars"><option value="5">★★★★★ Loved it</option><option value="4">★★★★ Really good</option><option value="3">★★★ Fine</option><option value="2">★★ Not for me</option><option value="1">★ Disappointing</option></select>
     <label for="rvText">Your review</label><textarea id="rvText" rows="3"></textarea><p class="err" id="rvErr"></p>
     <button class="btn small" type="submit">Publish review</button></form></div>
   </div>
  </div>`;
  bindCards($("#recipeMain"));
  $$("[data-serv]").forEach(b=>b.onclick=()=>{servings=+b.dataset.serv;render();toast("Ingredients scaled for "+servings+" people.")});
  $("#reviewForm").onsubmit=e=>{e.preventDefault();
   const name=$("#rvName").value.trim(),text=$("#rvText").value.trim();
   if(name.length<2||text.length<8){$("#rvErr").textContent="Add your name and a sentence or two about the dish.";return}
   const all=store.get("reviews",{});all[r.id]=[{name,text,stars:+$("#rvStars").value,at:new Date().toISOString()},...(all[r.id]||[])];
   store.set("reviews",all);toast("Review published — thank you, "+name.split(" ")[0]+".");pageRecipe()};
  const related=RECIPES.filter(x=>x.id!==r.id&&(x.cat===r.cat||x.tags.some(t=>r.tags.includes(t)))).slice(0,3);
  $("#related").innerHTML=related.map(recipeCard).join("");bindCards($("#related"));
 };
 render();
 document.addEventListener("cookbox:rerender",render);
}

/* ---------- Page: plans ---------- */
function pagePlans(){
 $("#plansSelector").innerHTML=planSelectorHTML("plansBox");bindPlanSelector();
 const renderAddons=()=>{const p=getPlan();
  $("#addons").innerHTML=ADDONS.map(a=>`<div class="card card-pad addon"><img src="${a.img}" alt="${esc(a.name)}">
   <div style="flex:1"><h3>${esc(a.name)}</h3><p class="muted small">${esc(a.desc)}</p><b>${money(a.price)}</b> <span class="muted small">per box</span></div>
   <button class="btn small ${p.addons.includes(a.id)?"green":"ghost"}" data-addon="${a.id}">${p.addons.includes(a.id)?"Added ✓":"Add"}</button></div>`).join("");
  $$("[data-addon]").forEach(b=>b.onclick=()=>{const pl=getPlan();const a=ADDONS.find(x=>x.id===b.dataset.addon);
   if(pl.addons.includes(a.id)){pl.addons=pl.addons.filter(x=>x!==a.id);toast(a.name+" removed from your box.")}else{pl.addons.push(a.id);toast(a.name+" added to every box.")}
   setPlan(pl);renderAddons();renderSummary()});
 };
 const renderSummary=()=>{const p=getPlan(),m=planMath(p.people,p.meals);
  const addTotal=p.addons.reduce((s,id)=>s+(ADDONS.find(a=>a.id===id)?.price||0),0);
  $("#planSummary").innerHTML=`<div class="price-line"><span>${p.people} people × ${p.meals} meals (${m.servings} servings)</span><b>${money(m.box)}</b></div>
  <div class="price-line"><span>Add-ons</span><b>${money(addTotal)}</b></div>
  <div class="price-line"><span>Delivery</span><b>Free</b></div>
  <div class="price-line"><span>First box with WELCOME40</span><b style="color:var(--carrot)">${money(m.first+addTotal)}</b></div>
  <p class="small muted">Then ${money(m.box+addTotal)} per box. Skip, pause or cancel anytime.</p>`};
 document.addEventListener("cookbox:plan",renderSummary);
 renderAddons();renderSummary();
}

/* ---------- Page: checkout ---------- */
function pageCheckout(){
 let step=1,promo=null,giftApplied=0;
 const totals=()=>{const p=getPlan(),m=planMath(p.people,p.meals);
  const add=p.addons.reduce((s,id)=>s+(ADDONS.find(a=>a.id===id)?.price||0),0);
  const sub=m.box+add;const disc=promo?+(m.box*promo.rate).toFixed(2):0;
  const gift=Math.min(giftApplied,Math.max(0,sub-disc));
  return{p,m,add,sub,disc,gift,total:+(sub-disc-gift).toFixed(2)}};
 const summaryHTML=()=>{const t=totals(),box=getBox();
  return `<h3>Order summary</h3>
  <div class="price-line"><span>${t.p.people} people × ${t.p.meals} meals</span><b>${money(t.m.box)}</b></div>
  <div class="price-line"><span>Add-ons (${t.p.addons.length})</span><b>${money(t.add)}</b></div>
  ${promo?`<div class="price-line"><span>Promo ${promo.code}</span><b style="color:var(--carrot)">−${money(t.disc)}</b></div>`:""}
  ${t.gift?`<div class="price-line"><span>Gift card</span><b style="color:var(--carrot)">−${money(t.gift)}</b></div>`:""}
  <div class="price-line"><span>Delivery</span><b>Free</b></div>
  <div class="price-line" style="font-size:1.15rem"><span><b>Due today</b></span><b>${money(t.total)}</b></div>
  <p class="small muted">Then ${money(t.sub)} per weekly box until you skip, pause or cancel.</p>
  <h4>Meals in this box (${box.length}/${t.p.meals})</h4>
  ${box.length?box.map(id=>{const r=byId(id);return `<div style="display:flex;gap:12px;align-items:center;margin:10px 0"><img src="${r.img}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:12px"><div style="flex:1"><b>${esc(r.name)}</b><br><span class="muted small">${r.time} min · ${r.cal} kcal</span></div><button class="btn ghost small" data-remove="${id}">Remove</button></div>`}).join("")
   :`<p class="muted">No meals chosen yet — we will fill your box with this week's highest-rated recipes, or <a href="menu.html" style="text-decoration:underline">choose them yourself</a>.</p>`}`};
 const render=()=>{
  $("#coSummary").innerHTML=summaryHTML();
  $$("[data-remove]").forEach(b=>b.onclick=()=>toggleBox(b.dataset.remove));
  $$(".steps-bar span").forEach((s,i)=>s.classList.toggle("on",i<step));
  [1,2,3].forEach(n=>$("#coStep"+n).style.display=n===step?"block":"none");
 };
 document.addEventListener("cookbox:rerender",render);
 /* delivery dates: next 7 days */
 const dates=[];for(let i=2;i<9;i++){const d=new Date();d.setDate(d.getDate()+i);dates.push(d)}
 $("#coDate").innerHTML=dates.map(d=>`<option value="${d.toISOString().slice(0,10)}">${d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</option>`).join("");
 const savedPc=store.get("postcode","");if(savedPc)$("#coPostcode").value=savedPc;
 const acct=currentAccount();if(acct){$("#coName").value=acct.name;$("#coEmail").value=acct.email;if(acct.address)$("#coAddress").value=acct.address}
 $("#toStep2").onclick=()=>{step=2;render();window.scrollTo({top:0,behavior:"smooth"})};
 $("#backStep1").onclick=()=>{step=1;render()};
 $("#backStep2").onclick=()=>{step=2;render()};
 $("#toStep3").onclick=()=>{
  const pc=checkPostcode($("#coPostcode").value);
  const name=$("#coName").value.trim(),email=$("#coEmail").value.trim(),addr=$("#coAddress").value.trim(),city=$("#coCity").value.trim();
  let msg="";
  if(name.length<3)msg="Enter the full name for the delivery label.";
  else if(!validEmail(email))msg="Enter a valid email for delivery updates.";
  else if(addr.length<6)msg="Enter your street address and house number.";
  else if(city.length<2)msg="Enter your town or city.";
  else if(!pc.ok)msg=pc.msg;
  $("#coErr2").textContent=msg;if(msg)return;
  $("#coPcOk").textContent=pc.msg;store.set("postcode",$("#coPostcode").value.trim().toUpperCase());
  step=3;render();window.scrollTo({top:0,behavior:"smooth"})};
 $("#applyPromo").onclick=()=>{
  const code=$("#promoCode").value.trim().toUpperCase();
  if(code==="WELCOME40"){promo={code,rate:0.40};toast("WELCOME40 applied — 40% off your first box.")}
  else if(code==="FRESH15"){promo={code,rate:0.15};toast("FRESH15 applied — 15% off this box.")}
  else{promo=null;$("#promoErr").textContent="That code is not recognised. Try WELCOME40 for your first box.";render();return}
  $("#promoErr").textContent="";render()};
 $("#applyGift").onclick=()=>{
  const code=$("#giftCode").value.trim().toUpperCase();
  const cards=store.get("giftcards",[]);const card=cards.find(c=>c.code===code&&c.balance>0);
  if(!card){$("#giftErr").textContent="No gift card with a balance matches that code.";return}
  giftApplied=card.balance;$("#giftErr").textContent="";
  toast("Gift card applied — "+money(card.balance)+" available.");render()};
 const cardInput=$("#cardNumber");
 cardInput.oninput=()=>{const v=cardInput.value.replace(/\D/g,"").slice(0,16);cardInput.value=v.replace(/(\d{4})(?=\d)/g,"$1 ")};
 $("#cardExpiry").oninput=e=>{let v=e.target.value.replace(/\D/g,"").slice(0,4);if(v.length>2)v=v.slice(0,2)+"/"+v.slice(2);e.target.value=v};
 $("#placeOrder").onclick=()=>{
  const num=cardInput.value.replace(/\D/g,""),exp=$("#cardExpiry").value,cvc=$("#cardCvc").value.trim(),holder=$("#cardName").value.trim();
  let msg="";
  if(holder.length<3)msg="Enter the name on the card.";
  else if(num.length!==16)msg="Enter the full 16-digit card number.";
  else if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp))msg="Enter the expiry as MM/YY.";
  else{const[mm,yy]=exp.split("/").map(Number);const now=new Date();
    if(2000+yy<now.getFullYear()||(2000+yy===now.getFullYear()&&mm<now.getMonth()+1))msg="That card has expired — check the date or use another card."}
  if(!msg&&!/^\d{3,4}$/.test(cvc))msg="Enter the 3-digit security code from the back of the card.";
  $("#coErr3").textContent=msg;if(msg)return;
  const t=totals();
  if(t.gift>0){const cards=store.get("giftcards",[]);const code=$("#giftCode").value.trim().toUpperCase();
   const card=cards.find(c=>c.code===code);if(card){card.balance=+(card.balance-t.gift).toFixed(2);store.set("giftcards",cards)}}
  const ref="CB-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const order={ref,at:new Date().toISOString(),people:t.p.people,meals:t.p.meals,box:getBox(),addons:t.p.addons,
   total:t.total,subtotal:t.sub,promo:promo?promo.code:null,date:$("#coDate").value,window:$("#coWindow").value,
   postcode:$("#coPostcode").value.trim().toUpperCase(),city:$("#coCity").value.trim(),status:"Confirmed",cardLast4:num.slice(-4)};
  const orders=store.get("orders",[]);orders.unshift(order);store.set("orders",orders);
  store.set("subscription",{status:"Active",since:new Date().toISOString(),nextDate:order.date,skipped:[]});
  const a=currentAccount();if(a){a.coins=(a.coins||0)+Math.round(t.total*2);a.address=$("#coAddress").value.trim();saveAccount(a)}
  $("#coMain").innerHTML=`<div class="card card-pad" style="text-align:center;padding:52px 30px">
   <div style="font-size:3rem">🎉</div><h2>Dinner is officially decided</h2>
   <p class="lead" style="margin:auto">Order <b>${ref}</b> is confirmed. Your box for ${t.p.people} people arrives
   <b>${new Date(order.date).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</b>, ${esc(order.window)}, to ${esc(order.postcode)}.
   Charged today: <b>${money(t.total)}</b> to the card ending ${order.cardLast4}.</p>
   <p class="muted">Change meals, skip or pause anytime from your account before Tuesday 11:59pm.</p>
   <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:22px">
   <a class="btn" href="dashboard.html">View my account</a><a class="btn ghost" href="menu.html">Browse next week's menu</a></div></div>`;
  window.scrollTo({top:0,behavior:"smooth"})};
 render();
}

/* ---------- Page: dashboard ---------- */
function pageDashboard(){
 const acct=currentAccount();
 if(!acct){$("#dashMain").innerHTML=`<div class="card card-pad" style="text-align:center;padding:52px 28px">
  <h2>Your kitchen HQ is one login away</h2><p class="lead" style="margin:auto">Log in to manage your subscription, upcoming box, orders, favourites and CookCoins.</p>
  <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">
  <a class="btn" href="login.html">Log in</a><a class="btn ghost" href="signup.html">Create account — 40% off first box</a></div></div>`;return}
 let tab="overview";
 const sub=()=>store.get("subscription",{status:"Active",since:new Date().toISOString(),nextDate:null,skipped:[]});
 const render=()=>{
  const a=currentAccount(),s=sub(),p=getPlan(),m=planMath(p.people,p.meals),box=getBox(),orders=store.get("orders",[]);
  $$("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
  let html="";
  if(tab==="overview"){
   html=`<h2>Hello, ${esc(a.name.split(" ")[0])}</h2>
   <div class="grid3">
    <div class="card card-pad"><p class="eyebrow">Subscription</p><h3>${esc(s.status)}</h3><p class="muted">${p.people} people · ${p.meals} meals/week<br>${money(m.box)} per box, delivery free${s.nextDate?`<br>Next box: ${new Date(s.nextDate).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}`:""}</p></div>
    <div class="card card-pad"><p class="eyebrow">CookCoins</p><h3>${(a.coins||0).toLocaleString()} coins</h3><p class="muted">Worth ${money((a.coins||0)/100)} off a future box. Earn 2 coins per $1 on every order.</p></div>
    <div class="card card-pad"><p class="eyebrow">This week's box</p><h3>${box.length} of ${p.meals} meals chosen</h3><p class="muted">${box.length?esc(box.map(id=>byId(id)?.name).join(" · ")):"We will pre-fill with top-rated recipes."}</p><a class="btn small" href="menu.html">Choose meals</a></div>
   </div>
   <div class="card card-pad" style="margin-top:22px"><h3>Manage your subscription</h3>
   <p class="muted">No phone calls, no retention scripts. Changes apply until Tuesday 11:59pm before delivery.</p>
   <div style="display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn ghost small" id="skipBtn">Skip next week</button>
    ${s.status==="Paused"?`<button class="btn green small" id="resumeBtn">Resume deliveries</button>`:`<button class="btn ghost small" id="pauseBtn">Pause subscription</button>`}
    <button class="btn ghost small" id="cancelBtn" style="color:#c81e1e">Cancel subscription</button>
   </div><p class="small muted" id="subNote">${s.skipped&&s.skipped.length?"Skipped weeks on record: "+s.skipped.length+".":""}</p></div>`;
  }
  if(tab==="box"){
   html=`<h2>Upcoming box</h2><p class="muted">${box.length} of ${p.meals} meals chosen for ${p.people} people. Swap anything before Tuesday 11:59pm.</p>
   <div class="grid3">${box.map(id=>recipeCard(byId(id))).join("")||`<div class="card card-pad"><h3>No meals chosen yet</h3><p class="muted">Pick from this week's menu and they will appear here.</p><a class="btn small" href="menu.html">Open the menu</a></div>`}</div>
   <div style="margin-top:20px"><a class="btn" href="menu.html">Change my meals</a> <a class="btn ghost" href="checkout.html">Checkout</a></div>`;
  }
  if(tab==="orders"){
   html=`<h2>Order history</h2>${orders.length?orders.map(o=>`<div class="card card-pad" style="margin:14px 0">
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><b>Order ${esc(o.ref)}</b><span class="tag">${esc(o.status)}</span></div>
    <p class="muted">${o.people} people × ${o.meals} meals · ${money(o.total)} · delivery ${new Date(o.date).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})} (${esc(o.window)}) to ${esc(o.postcode)}</p>
    <div class="timeline"><div><b>Confirmed</b> — payment received, card ending ${esc(o.cardLast4||"····")}</div>
    <div><b>Packing</b> — ingredients measured and chilled the morning of delivery</div>
    <div><b>Out for delivery</b> — driver text with a live arrival window</div>
    <div><b>Delivered</b> — box stays chilled up to 12 hours on the doorstep</div></div></div>`).join("")
    :`<div class="card card-pad"><h3>No orders yet</h3><p class="muted">Your first box is 40% off with WELCOME40.</p><a class="btn small" href="plans.html">See plans</a></div>`}`;
  }
  if(tab==="favs"){
   const favs=getFavs().map(byId).filter(Boolean);
   html=`<h2>Favourite recipes</h2><div class="grid3">${favs.map(recipeCard).join("")||`<div class="card card-pad"><h3>Nothing saved yet</h3><p class="muted">Tap the heart on any recipe and it will live here.</p><a class="btn small" href="menu.html">Browse recipes</a></div>`}</div>`;
  }
  if(tab==="gifts"){
   const cards=store.get("giftcards",[]);
   html=`<h2>Gift cards</h2>${cards.length?cards.map(c=>`<div class="card card-pad" style="margin:12px 0;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px">
    <div><b>${esc(c.code)}</b><br><span class="muted small">For ${esc(c.recipient||"you")} · bought ${new Date(c.at).toLocaleDateString("en-GB")}</span></div>
    <b>${money(c.balance)} remaining</b></div>`).join(""):`<p class="muted">No gift cards yet.</p>`}
   <a class="btn" href="gift.html">Buy a gift card</a>`;
  }
  if(tab==="settings"){
   html=`<h2>Profile &amp; preferences</h2><div class="card card-pad">
   <form id="settingsForm">
   <label for="setName">Name</label><input id="setName" value="${esc(a.name)}">
   <label for="setEmail">Email</label><input id="setEmail" value="${esc(a.email)}" disabled>
   <label for="setDiet">Dietary preference</label><select id="setDiet">${["No preference","Vegetarian","Vegan","Calorie-conscious","High-protein","Family-friendly"].map(d=>`<option ${a.diet===d?"selected":""}>${d}</option>`).join("")}</select>
   <label for="setHouse">Household size</label><select id="setHouse">${[1,2,3,4,5,6].map(n=>`<option value="${n}" ${+a.household===n?"selected":""}>${n} ${n===1?"person":"people"}</option>`).join("")}</select>
   <label for="setAddress">Delivery address</label><input id="setAddress" value="${esc(a.address||"")}">
   <p class="err" id="setErr"></p><button class="btn" type="submit">Save preferences</button></form></div>`;
  }
  $("#dashPanel").innerHTML=html;bindCards($("#dashPanel"));
  const setSub=(status,note)=>{const cur=sub();cur.status=status;store.set("subscription",cur);toast(note);render()};
  const skip=$("#skipBtn");if(skip)skip.onclick=()=>{const cur=sub();cur.skipped=[...(cur.skipped||[]),new Date().toISOString()];
   if(cur.nextDate){const d=new Date(cur.nextDate);d.setDate(d.getDate()+7);cur.nextDate=d.toISOString().slice(0,10)}
   store.set("subscription",cur);toast("Next week skipped — no charge, no box. Enjoy the break.");render()};
  const pause=$("#pauseBtn");if(pause)pause.onclick=()=>setSub("Paused","Subscription paused. Resume whenever you are hungry again.");
  const resume=$("#resumeBtn");if(resume)resume.onclick=()=>setSub("Active","Welcome back — deliveries resumed.");
  const cancel=$("#cancelBtn");if(cancel)cancel.onclick=()=>showConfirm("Cancel your subscription?",
   "You will keep access until the end of the current week, and your CookCoins stay valid for 12 months. You can restart anytime.",
   ()=>setSub("Cancelled","Subscription cancelled. We will miss you at dinner."));
  const sf=$("#settingsForm");if(sf)sf.onsubmit=e=>{e.preventDefault();
   const name=$("#setName").value.trim();if(name.length<3){$("#setErr").textContent="Enter your full name.";return}
   const cur=currentAccount();cur.name=name;cur.diet=$("#setDiet").value;cur.household=+$("#setHouse").value;cur.address=$("#setAddress").value.trim();
   saveAccount(cur);store.set("session",{name:cur.name,email:cur.email});mountChrome();toast("Preferences saved.");render()};
 };
 $$("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
 document.addEventListener("cookbox:rerender",render);
 render();
}
function showConfirm(title,body,onYes){
 let back=$(".modal-back");
 if(!back){back=document.createElement("div");back.className="modal-back";document.body.appendChild(back)}
 back.innerHTML=`<div class="modal"><h3 style="font-size:1.7rem">${esc(title)}</h3><p class="muted">${esc(body)}</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn" id="cfYes">Yes, continue</button>
 <button class="btn ghost" id="cfNo">Keep my subscription</button></div></div>`;
 back.classList.add("show");
 $("#cfNo").onclick=()=>back.classList.remove("show");
 $("#cfYes").onclick=()=>{back.classList.remove("show");onYes()};
 back.onclick=e=>{if(e.target===back)back.classList.remove("show")};
}

/* ---------- Page: gift cards ---------- */
function pageGift(){
 let amount=50;
 const renderAmounts=()=>{$$("[data-gift-amt]").forEach(b=>b.classList.toggle("on",+b.dataset.giftAmt===amount));
  $("#giftPreviewAmt").textContent=money(amount)};
 $$("[data-gift-amt]").forEach(b=>b.onclick=()=>{amount=+b.dataset.giftAmt;renderAmounts()});
 $("#giftCustom").oninput=e=>{const v=+e.target.value;if(v>=10&&v<=500){amount=v;renderAmounts()}};
 const today=new Date();today.setDate(today.getDate()+1);
 $("#giftDate").min=today.toISOString().slice(0,10);$("#giftDate").value=today.toISOString().slice(0,10);
 $("#giftForm").onsubmit=e=>{e.preventDefault();
  const to=$("#giftTo").value.trim(),email=$("#giftEmail").value.trim(),from=$("#giftFrom").value.trim(),msg=$("#giftMsg").value.trim();
  let err="";
  if(amount<10||amount>500)err="Choose an amount between $10 and $500.";
  else if(to.length<2)err="Enter the recipient's name.";
  else if(!validEmail(email))err="Enter the recipient's email so we can deliver the card.";
  else if(from.length<2)err="Add your name so they know who to thank.";
  $("#giftErr").textContent=err;if(err)return;
  const code="GIFT-"+Math.random().toString(36).slice(2,6).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
  const cards=store.get("giftcards",[]);
  cards.unshift({code,balance:amount,initial:amount,recipient:to,recipientEmail:email,from,message:msg,deliverOn:$("#giftDate").value,at:new Date().toISOString()});
  store.set("giftcards",cards);
  $("#giftResult").innerHTML=`<div class="card card-pad" style="border:2px solid var(--gold)">
   <p class="eyebrow">Gift card created</p><h3>${money(amount)} for ${esc(to)}</h3>
   <p>Code: <b style="font-size:1.2rem">${code}</b></p>
   <p class="muted">We will email it to ${esc(email)} on ${new Date($("#giftDate").value).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}${msg?` with your message: “${esc(msg)}”`:""}. Valid 24 months, spendable across multiple boxes at checkout.</p>
   <a class="btn small" href="dashboard.html">See it in my account</a></div>`;
  toast("Gift card created — "+code);e.target.reset();amount=50;renderAmounts();const d2=new Date();d2.setDate(d2.getDate()+1);$("#giftDate").value=d2.toISOString().slice(0,10)};
 renderAmounts();
}

/* ---------- Pages: auth ---------- */
function pageSignup(){
 $("#signupForm").onsubmit=async e=>{e.preventDefault();
  const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),
        pw=$("#suPass").value,pw2=$("#suPass2").value;
  let err="";
  if(name.length<3)err="Enter your full name.";
  else if(!validEmail(email))err="Enter a valid email address.";
  else if(pw.length<8)err="Choose a password of at least 8 characters.";
  else if(pw!==pw2)err="The two passwords do not match.";
  else if(!$("#suTerms").checked)err="Please agree to the terms so we can create your account.";
  $("#suErr").textContent=err;if(err)return;
  try{await createAccount(name,email,pw,{diet:$("#suDiet").value,household:+$("#suHouse").value});
   toast("Welcome to CookBox Daily, "+name.split(" ")[0]+" — 250 CookCoins added.");
   setTimeout(()=>location.href="plans.html",800)}
  catch(ex){$("#suErr").textContent=ex.message}};
}
function pageLogin(){
 $("#loginForm").onsubmit=async e=>{e.preventDefault();
  const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPass").value;
  if(!validEmail(email)){$("#liErr").textContent="Enter a valid email address.";return}
  if(!pw){$("#liErr").textContent="Enter your password.";return}
  try{const a=await loginAccount(email,pw);toast("Welcome back, "+a.name.split(" ")[0]+".");
   setTimeout(()=>location.href="dashboard.html",700)}
  catch(ex){$("#liErr").textContent=ex.message}};
}
function pageForgot(){
 $("#forgotForm").onsubmit=async e=>{e.preventDefault();
  const email=$("#fgEmail").value.trim().toLowerCase();
  if(!validEmail(email)){$("#fgErr").textContent="Enter a valid email address.";return}
  const acct=accounts().find(a=>a.email===email);
  if(!acct){$("#fgErr").textContent="No account uses that email. Check the spelling or create an account.";return}
  $("#fgErr").textContent="";
  $("#resetBox").style.display="block";
  toast("Reset link sent to "+email+" — set a new password below to finish.");
  $("#resetForm").onsubmit=async ev=>{ev.preventDefault();
   const pw=$("#fgPass").value,pw2=$("#fgPass2").value;
   if(pw.length<8){$("#fgErr2").textContent="Choose a password of at least 8 characters.";return}
   if(pw!==pw2){$("#fgErr2").textContent="The two passwords do not match.";return}
   acct.salt=newSalt();acct.hash=await hashPassword(pw,acct.salt);saveAccount(acct);
   toast("Password updated — log in with your new password.");
   setTimeout(()=>location.href="login.html",800)}};
}

/* ---------- Pages: contact / faq ---------- */
function pageContact(){
 $("#contactForm").onsubmit=e=>{e.preventDefault();
  const name=$("#ctName").value.trim(),email=$("#ctEmail").value.trim(),topic=$("#ctTopic").value,msg=$("#ctMsg").value.trim();
  let err="";
  if(name.length<3)err="Enter your name.";
  else if(!validEmail(email))err="Enter a valid email so we can reply.";
  else if(msg.length<12)err="Tell us a little more so we can help first time.";
  $("#ctErr").textContent=err;if(err)return;
  const list=store.get("messages",[]);list.unshift({name,email,topic,msg,at:new Date().toISOString()});store.set("messages",list);
  toast("Message sent — we reply within one working day, usually much faster.");e.target.reset()};
}
function pageFaq(){
 const render=q=>{const list=q?FAQS.filter(f=>(f[0]+" "+f[1]).toLowerCase().includes(q.toLowerCase())):FAQS;
  $("#faqList").innerHTML=list.length?faqHTML(list):`<div class="card card-pad"><h3>Nothing matches that search</h3><p class="muted">Try different words, or <a href="contact.html" style="text-decoration:underline">ask us directly</a>.</p></div>`;
  bindFaq($("#faqList"))};
 $("#faqSearch").oninput=e=>render(e.target.value);render("");
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded",()=>{
 mountChrome();
 const page=document.body.dataset.page;
 const pages={home:pageHome,menu:pageMenu,recipe:pageRecipe,plans:pagePlans,checkout:pageCheckout,
  dashboard:pageDashboard,gift:pageGift,signup:pageSignup,login:pageLogin,forgot:pageForgot,
  contact:pageContact,faq:pageFaq};
 if(pages[page])pages[page]();
 const news=$("#pageNews");if(news){news.innerHTML=newsletterHTML();bindNewsletter()}
});
