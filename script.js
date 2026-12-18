var AL={g:"Gluten",p:"Peanuts",t:"Tree nuts",s:"Sesame"};
var CATS=[
["Starters & snacks","Chat & street food favourites."],
["Paneer specials","Rich, vegetarian paneer dishes."],
["Breads & rice","Fresh breads and rice dishes."],
["Curries","Classic Indian curries and dals."],
["Sweets","Traditional Indian sweets and desserts."],
["Italian","Vegetarian pasta and pizza favourites."],
["Party orders (per person)","Minimum 15 people. Choose a package for your party guests."],
["Namkeen","Crunchy savoury snacks, kept dry and airtight so they stay crisp."]];
var M=[
{n:"Veg Samosa (2pcs)",d:"Two crisp samosas filled with spiced potato and peas.",c:0,p:3.99,a:["g"]},
{n:"Veg Spring Roll (2pcs)",d:"Two crunchy vegetable spring rolls.",c:0,p:3.99,a:["g","s"]},
{n:"Veg Seekh Kebab (2pcs)",d:"Two vegetable seekh kebabs.",c:0,p:4.99,a:["g"]},
{n:"Hara Bhara Kebab (4pcs)",d:"Four spinach and vegetable patties.",c:0,p:5.99,a:["g"]},
{n:"Veg Bhajiya Platter",d:"A sharing platter of crisp vegetable bhajiyas.",c:0,p:7.50,a:["g"]},
{n:"Samosa Chaat",d:"Samosa topped with chutneys and savoury chaat spices.",c:0,p:5.99,a:["g"]},
{n:"Raj Kachori",d:"A crisp, filled kachori topped with yogurt, chutneys and chaat spices.",c:0,p:7.99,a:["g","t"]},
{n:"Panipuri",d:"Crispy puris filled with potato and chickpeas, served with tangy water.",c:0,p:5.99,a:["g"]},
{n:"Papdi Chaat",d:"Crisp papdi with potatoes and traditional chaat toppings.",c:0,p:5.99,a:["g"]},
{n:"Dahi Puri",d:"Puri filled and topped with spiced yogurt and chutneys.",c:0,p:5.99,a:["g"]},
{n:"Palak Patta Chaat",d:"Crisp spinach leaves with chaat toppings.",c:0,p:5.99,a:["g"]},
{n:"Chilli Bhalla (2pcs)",d:"Two chilli bhallas.",c:0,p:5.99,a:["g"]},
{n:"Aloo Tikki (2pcs)",d:"Two crisp potato patties.",c:0,p:5.99,a:["g"]},
{n:"Ragda Pattice (2pcs)",d:"Two potato patties topped with warm spiced white peas and chutneys.",c:0,p:6.99,a:["g"]},
{n:"Pav Bhaji",d:"Rich spiced vegetable bhaji with soft pav.",c:0,p:7.99,a:["g"]},
{n:"Chhole Bhature",d:"Spiced chickpeas served with fluffy bhature.",c:0,p:9.99,a:["g"]},
{n:"Paneer Butter Masala",d:"Paneer cooked in a rich tomato and butter sauce.",c:1,p:11.99,a:["g","t"]},
{n:"Palak / Paneer Palak",d:"Paneer cooked with fresh spinach.",c:1,p:11.99,a:["g","t"]},
{n:"Hyderabadi Paneer",d:"Paneer in a fragrant Hyderabadi-style sauce.",c:1,p:11.99,a:["g","t"]},
{n:"Paneer Lababdar",d:"Paneer in a creamy, spiced tomato gravy.",c:1,p:12.50,a:["g","t"]},
{n:"Paneer Tikka",d:"Marinated paneer tikka pieces.",c:1,p:12.99,a:["g","t"]},
{n:"Matar Paneer",d:"Paneer and peas cooked in a spiced tomato gravy.",c:1,p:12.99,a:["g","t"]},
{n:"Plain Roti / Puri",d:"Fresh plain roti or puri.",c:2,p:0.99,a:["g"]},
{n:"Butter Naan / Garlic Naan / Kulcha / Paneer Kulcha",d:"Choose from butter naan, garlic naan, kulcha or paneer kulcha.",c:2,p:1.50,a:["g","t"]},
{n:"Aloo / Methi / Gobi / Paneer / Veg Paratha",d:"Choose from aloo, methi, gobi, paneer or vegetable paratha.",c:2,p:3.99,a:["g","t"]},
{n:"Plain Rice",d:"Steamed plain rice.",c:2,p:3.50,a:[]},
{n:"Veg Fried Rice",d:"Fried rice with vegetables.",c:2,p:8.99,a:["g","s"]},
{n:"Vegetable / Paneer Biryani",d:"Fragrant vegetable or paneer biryani.",c:2,p:11.50,a:["g","t"]},
{n:"Dal Tadka / Dal Fry",d:"Yellow dal tempered with spices.",c:3,p:8.50,a:[]},
{n:"Dal Makhni",d:"Slow-cooked black lentils.",c:3,p:8.99,a:["g"]},
{n:"Aloo Gobi",d:"Potato and cauliflower cooked with Indian spices.",c:3,p:8.99,a:[]},
{n:"Chana Masala",d:"Chickpeas cooked in a spiced tomato gravy.",c:3,p:9.50,a:[]},
{n:"Rajma Masala",d:"Kidney beans cooked in a rich spiced gravy.",c:3,p:9.50,a:[]},
{n:"Baingan Bharta",d:"Smoked mashed aubergine cooked with spices.",c:3,p:9.99,a:[]},
{n:"Vegetable Korma",d:"Mixed vegetables in a creamy korma sauce.",c:3,p:11.50,a:["g","t","p"]},
{n:"Palak Mushroom",d:"Mushrooms cooked with spinach.",c:3,p:11.50,a:["g","t"]},
{n:"Veg Kadai",d:"Mixed vegetables cooked in a kadai-style sauce.",c:3,p:11.99,a:["g","t"]},
{n:"Bhindi Masala",d:"Okra cooked with onions and spices.",c:3,p:11.99,a:[]},
{n:"Achari Bhindi",d:"Okra cooked in a tangy pickle-spiced style.",c:3,p:11.99,a:[]},
{n:"Veg Kolhapuri",d:"Mixed vegetables in a rich Kolhapuri-style curry.",c:3,p:12.99,a:["g","t","p"]},
{n:"Malai Kofta",d:"Vegetable koftas in a creamy sauce.",c:3,p:12.99,a:["g","t","p"]},
{n:"Sham Savera",d:"Spinach-coated koftas in a rich gravy.",c:3,p:12.99,a:["g","t","p"]},
{n:"Penne Arrabbiata",d:"Pasta in a spicy tomato sauce.",c:5,p:10.50,a:["g"]},
{n:"Pizza",d:"Vegetarian pizza. Ask us for available toppings.",c:5,p:10.50,a:["g","t"]},
{n:"Jalebi",d:"Fresh, crisp spiral sweets in sugar syrup.",c:4,p:4.99,a:["g"]},
{n:"Coconut Barfi",d:"Traditional coconut barfi.",c:4,p:4.99,a:["g","t"]},
{n:"Fruit Custard",d:"Fresh fruit custard.",c:4,p:4.99,a:["g","t"]},
{n:"Kheer",d:"Traditional rice pudding cooked with milk and cardamom.",c:4,p:5.99,a:["g","t"]},
{n:"Kaju Katli",d:"Smooth cashew sweet cut into diamond shapes.",c:4,p:5.99,a:["g","t","p"]},
{n:"Mohanthal",d:"Rich gram-flour sweet with traditional spices.",c:4,p:5.99,a:["g","t","p"]},
{n:"Rasmalai",d:"Soft paneer sweets soaked in sweetened milk.",c:4,p:5.99,a:["g","t","p"]},
{n:"Gulab Jamun",d:"Soft gulab jamun in syrup.",c:4,p:5.99,a:["g","t"]},
{n:"Bronze Party Order",d:"Minimum 15 people.",includes:["1 Starter","1 Main Course","1 Naan / Roti / Rice"],c:6,p:10.99,a:["g"]},
{n:"Silver Party Order",d:"Minimum 15 people.",includes:["1 Starter","1 Main Course","1 Naan / Roti","1 Dal Item","1 Rice"],c:6,p:12.99,a:["g"]},
{n:"Gold Party Order",d:"Minimum 15 people.",includes:["1 Starter","1 Main Course","1 Naan / Roti / Puri","1 Dal Item","1 Rice","1 Sweet"],c:6,p:14.99,a:["g"]},
{n:"Platinum Party Order",d:"Minimum 15 people.",includes:["2 Starters","2 Main Courses","Naan and Roti / Puri","1 Dal Item","1 Rice","1 Sweet"],c:6,p:17.99,a:["g"]},
{n:"Diamond Party Order",d:"Minimum 15 people.",includes:["2 Starters","2 Main Courses","Naan and Roti / Puri","2 Dal Items","2 Rice","2 Sweets"],c:6,p:21.99,a:["g"]},
{n:"Indian Farsaan",d:"A mixed selection of traditional savoury snacks.",c:7,p:null,a:[]},
{n:"Tikha Sev / Bhavnagari Sev",d:"Thick, spicy gram-flour strands with a satisfying crunch.",c:7,p:14.99,a:[],v:["Ask about the spice mix"]},
{n:"Tikha Gathiya / Papdi Gathiya",d:"Soft-crisp gram-flour strips, peppery and lightly spiced.",c:7,p:14.99,a:[]},
{n:"Aloo Bhujia / Plain Bhujia",d:"Fine, crunchy strands of potato and gram flour.",c:7,p:14.99,a:[]},
{n:"Chana Jor Garam",d:"Flattened roasted chickpeas, seasoned with a hot, tangy spice blend.",c:7,p:17.99,a:[]},
{n:"Poha Chivda / Cornflakes Chivda",d:"A light, crunchy mix of flattened rice or cornflakes, tossed with nuts and spices.",c:7,p:17.99,a:["p","t","s"],v:["Nuts and sesame vary by batch"]},
{n:"Chakli / Murukku",d:"Crisp spiral snacks made from rice and gram flour.",c:7,p:17.99,a:["s"],v:["Sesame varies by batch"]},
{n:"Mathri / Namak Para",d:"Flaky, fried wheat-flour crisps with a savoury bite.",c:7,p:17.99,a:["g"]}
];
var hide={},pick={},cur="home";
function cnt(){return M.filter(function(m,i){return pick[i]}).length}
function bar(n){var b=document.getElementById("obar");b.hidden=!n||cur==="order";document.getElementById("ocount").textContent=n+(n===1?" dish":" dishes")+" in your order";document.body.classList.toggle("has-bar",!b.hidden)}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
var openC=-1;
function setOpen(ci,sc){openC=ci;document.querySelectorAll("#menuList .cat").forEach(function(el){var o=+el.dataset.c===ci;el.classList.toggle("open",o);el.querySelector(".chead").setAttribute("aria-expanded",o)});
  if(sc&&ci>=0){var el=document.querySelector('#menuList .cat[data-c="'+ci+'"]');if(el)setTimeout(function(){el.scrollIntoView({behavior:"smooth",block:"start"})},80)}}
function toggleCat(ci){var was=openC===ci;setOpen(was?-1:ci,!was)}
function render(){
  var h="";
  CATS.forEach(function(c,ci){
    var items=M.map(function(m,i){return{m:m,i:i}}).filter(function(o){return o.m.c===ci&&!o.m.a.some(function(a){return hide[a]})});
    var sel=items.filter(function(o){return pick[o.i]}).length,b="";
    if(!items.length)b='<div class="empty">No dishes here match your filter.</div>';
    items.forEach(function(o){var m=o.m,t="";
      if(m.f)t+='<span class="tag fresh">Made fresh to order</span>';
      if(!m.a.length)t+='<span class="tag ok">No declared allergens</span>';
      m.a.forEach(function(a){t+='<span class="tag">Contains '+AL[a].toLowerCase()+'</span>'});
      (m.v||[]).forEach(function(v){t+='<span class="tag fresh">'+v+'</span>'});
      var description=m.includes?'<p class="party-minimum">'+esc(m.d)+'</p><ul class="party-includes">'+m.includes.map(function(line){return '<li>'+esc(line)+'</li>'}).join('')+'</ul>':'<p>'+esc(m.d)+'</p>';
      b+='<div class="item'+(pick[o.i]?' sel':'')+(m.includes?' party-item':'')+'"><div><h4><span class="veg" role="img" aria-label="Vegetarian"></span>'+esc(m.n)+'</h4>'+description+'<div class="tags">'+t+'</div></div><div class="item-action"><span class="price">'+(m.p===null?'Price on request':'€'+m.p.toFixed(2))+(m.includes?'<small>per person</small>':'')+'</span><button class="add" type="button" data-i="'+o.i+'" aria-label="'+(pick[o.i]?'Remove ':'Add ')+m.n+' to order" aria-pressed="'+(!!pick[o.i])+'">'+(pick[o.i]?"Added":"Add to order")+'</button></div></div>'});
    var op=openC===ci;
    h+='<div class="cat'+(op?' open':'')+'" data-c="'+ci+'"><button class="chead im'+ci+'" type="button" aria-expanded="'+op+'" aria-label="Toggle '+c[0]+' menu section"><span class="cov"><span class="cn">'+c[0]+'</span><span class="cs">'+c[1]+'</span><span class="cm"><span class="cc">'+items.length+(items.length===1?" dish":" dishes")+(sel?" · "+sel+" added":"")+'</span><span class="chev" aria-hidden="true"></span></span></span></button><div class="cbody"><div class="cin">'+b+'</div></div></div>';
  });
  document.getElementById("menuList").innerHTML=h;
  buildMsg();
}
function buildMsg(){bar(cnt());
  var selected=M.filter(function(m,i){return pick[i]});
  var l=selected.map(function(m){return "• "+m.n+(m.p===null?" — Price on request":" — €"+m.p.toFixed(2))});
  var priced=selected.filter(function(m){return m.p!==null});
  var total=priced.reduce(function(sum,m){return sum+m.p},0);
  var t="Hello Rivaaz,\n\nI’d like to order:\n"+(l.length?l.join("\n"):"(choose dishes from the menu above)")+(priced.length?"\n\nEstimated total: €"+total.toFixed(2):"")+
    "\n\nQuantities: \nDate needed: \nCollection or delivery: \nAllergies: \nName: ";
  document.getElementById("ob").value=t;
  document.getElementById("wa").href="https://wa.me/353899548998?text="+encodeURIComponent(t);
  document.getElementById("em").href="mailto:hello.rivaazkitchen@gmail.com?subject="+encodeURIComponent("Rivaaz order enquiry")+"&body="+encodeURIComponent(t);
}
var ch="";
Object.keys(AL).forEach(function(k){ch+='<button class="chip" type="button" data-a="'+k+'" aria-pressed="false" aria-label="Filter by '+AL[k]+'">'+AL[k]+'</button>'});
document.getElementById("chips").innerHTML=ch;
document.getElementById("chips").addEventListener("click",function(e){
  var b=e.target.closest(".chip");if(!b)return;
  var k=b.dataset.a;hide[k]=!hide[k];b.setAttribute("aria-pressed",!!hide[k]);b.setAttribute("aria-label",hide[k]?"Show "+AL[k]+" dishes":"Filter by "+AL[k]);render();
});
document.getElementById("menuList").addEventListener("click",function(e){
  var ch=e.target.closest(".chead");if(ch){toggleCat(+ch.parentNode.dataset.c);return}var it=e.target.closest(".item"),b=e.target.closest(".add")||(it&&it.querySelector(".add"));if(!b)return;
  var i=b.dataset.i;pick[i]=!pick[i];render();
  var n=document.querySelector('.add[data-i="'+i+'"]');if(n)n.focus();
});
document.getElementById("copy").addEventListener("click",function(){
  var ta=document.getElementById("ob"),m=document.getElementById("msg");
  ta.select();
  function ok(){m.textContent="Copied. Paste it into your message to us."}
  function bad(){m.textContent="Select the text above and copy it."}
  try{navigator.clipboard.writeText(ta.value).then(ok,function(){document.execCommand("copy")?ok():bad()})}
  catch(x){try{document.execCommand("copy")?ok():bad()}catch(y){bad()}}
});
var NAMES={home:"Home",menu:"Menu",about:"Our story",allergens:"Allergens & safety",order:"Order"};
function table(){var K=["g","p","t","s"],h="<table><thead><tr><th>Dish</th>"+K.map(function(k){return"<th>"+AL[k]+"</th>"}).join("")+"</tr></thead><tbody>";
  M.forEach(function(m){var vv=(m.v||[]).join(" ").indexOf("vary")>-1;
    h+='<tr><th scope="row">'+esc(m.n)+"</th>"+K.map(function(k){var has=m.a.indexOf(k)>-1;return has?'<td class="y">'+(vv?"Varies":"Contains")+"</td>":"<td>–</td>"}).join("")+"</tr>"});
  document.getElementById("atab").innerHTML=h+"</tbody></table>"}
function route(o){var h=typeof o==="string"?o:(location.hash||"#home").slice(1);if(!NAMES[h])h="home";
  Object.keys(NAMES).forEach(function(p){document.getElementById("p-"+p).hidden=(p!==h)});
  document.querySelectorAll("#nav a").forEach(function(a){if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  document.title="Rivaaz – "+NAMES[h];cur=h;bar(cnt());window.scrollTo(0,0)}
window.addEventListener("hashchange",function(){route()});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^=\"#\"]");if(!a)return;var h=a.getAttribute("href").slice(1);if(!NAMES[h])return;e.preventDefault();try{history.replaceState(null,"","#"+h)}catch(x){try{location.hash=h}catch(y){}}route(h);if(a.dataset.open!==undefined)setOpen(+a.dataset.open,true)});
(function(){var q="main .card,main .item";
document.addEventListener("pointermove",function(e){if(e.pointerType==="touch"||!e.target.closest)return;var t=e.target.closest(q);if(!t)return;var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,st=t.style;
st.setProperty("--ry",((x-.5)*8).toFixed(2)+"deg");st.setProperty("--rx",((.5-y)*6).toFixed(2)+"deg");st.setProperty("--mx",(x*100).toFixed(0)+"%");st.setProperty("--my",(y*100).toFixed(0)+"%")});
document.addEventListener("pointerout",function(e){if(!e.target.closest)return;var t=e.target.closest(q);if(t&&!t.contains(e.relatedTarget)){["--rx","--ry"].forEach(function(p){t.style.removeProperty(p)})}})})();
document.getElementById("blogo").src=document.querySelector(".logo").src;
table();
render();route();
