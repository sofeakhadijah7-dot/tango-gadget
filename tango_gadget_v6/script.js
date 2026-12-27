function ready(f){if(document.readyState!="loading")f();else document.addEventListener("DOMContentLoaded",f)}
ready(function(){
var $=function(i){return document.getElementById(i)};
$("burger").onclick=function(){$("nav").classList.toggle("open")};
$("moreb").onclick=function(e){e.preventDefault();this.parentNode.classList.toggle("open")};
[].forEach.call(document.querySelectorAll(".q"),function(q){q.onclick=function(){q.classList.toggle("open")}});
[].forEach.call(document.querySelectorAll("form.wa"),function(f){f.onsubmit=function(e){e.preventDefault();
var m="Hi Tango Gadget, I'm "+f.n.value+". Device: "+f.d.value+" "+f.m.value+". "+f.t.value;
f.querySelector(".ok").textContent="Thank you! Opening WhatsApp...";
window.open("https://wa.me/60165226791?text="+encodeURIComponent(m),"_blank")}});
if(!$("chips"))return;
var D={iphone:{chip:"A-SERIES",camera:["Camera Module","Rear lens array and front TrueDepth camera.",["Blurry photos","Cracked lens","Black camera screen"],"Lens or module replacement"],board:["Logic Board","Holds the A-series chip, memory and storage.",["Water corrosion","Boot loop","Face ID failure"],"Board-level diagnosis and micro-repair"],battery:["Battery","Lithium-ion cell. Health drops with charge cycles.",["Health below 80%","Sudden shutdown","Swelling"],"Battery replacement"],speaker:["Speaker","Loudspeaker and earpiece.",["Crackling sound","No call audio"],"Cleaning or replacement"],port:["Charging Port","Charging and data connector.",["Slow or no charging","Loose cable"],"Port cleaning or flex replacement"],mic:["Microphone","Voice for calls and Siri.",["Caller cannot hear you","Muffled voice"],"Mic cleaning or replacement"],screen:["Display (OLED)","Front panel and touch layer.",["Cracked glass","Green lines","Touch not working"],"Screen replacement"]},
android:{chip:"SNAPDRAGON / DIMENSITY",camera:["Camera Module","Main, ultra-wide and macro sensors.",["App force close","Cracked lens","Bad autofocus"],"Lens or module replacement"],board:["Mainboard","Holds SoC, RAM and storage.",["Water damage","Dead phone","Overheating"],"Board diagnosis and micro-repair"],battery:["Battery","Li-Po cell with fast charging.",["Fast drain","Swelling","Weak fast charge"],"Battery replacement"],speaker:["Speaker","Bottom or stereo speaker.",["Distorted sound","No ringtone"],"Cleaning or replacement"],port:["USB-C Port","Charging and data port.",["Charges at certain angles","Not detected by PC"],"Port replacement"],mic:["Microphone","Main and noise-cancelling mic.",["Low call volume","Silent recordings"],"Mic replacement"],screen:["Display (AMOLED / LCD)","Front panel with touch layer.",["Cracked glass","Ghost touch","Dark spots"],"Screen replacement"]}};
var ord=["screen","camera","board","battery","speaker","port","mic"],nm={screen:"Display",camera:"Camera",board:"Mainboard",battery:"Battery",speaker:"Speaker",port:"Port",mic:"Mic"},dev="iphone",cur="board",ch=$("chips"),inf=$("info");
function show(){var d=D[dev][cur];inf.innerHTML="<h3>"+d[0]+"</h3><p>"+d[1]+"</p><ul>"+d[2].map(function(x){return"<li>"+x+"</li>"}).join("")+"</ul><div class='fix'>Our fix: "+d[3]+"</div>";
ord.forEach(function(k){$("p-"+k).classList.toggle("on",k===cur)});[].forEach.call(ch.children,function(c){c.classList.toggle("on",c.getAttribute("data-k")===cur)});$("chip").textContent=D[dev].chip}
ord.forEach(function(k){var b=document.createElement("button");b.type="button";b.textContent=nm[k];b.setAttribute("data-k",k);b.onclick=function(){cur=k;show()};ch.appendChild(b);$("p-"+k).onclick=function(){cur=k;show()}});
function sd(x){dev=x;$("bi").classList.toggle("on",x=="iphone");$("ba").classList.toggle("on",x=="android");$("c3").style.display=x=="iphone"?"block":"none";show()}
$("bi").onclick=function(){sd("iphone")};$("ba").onclick=function(){sd("android")};show()});ready(function(){[].forEach.call(document.querySelectorAll('.grid'),function(g){g.className='grid g'+g.children.length})});
ready(function(){var $=function(i){return document.getElementById(i)};
[].forEach.call(document.querySelectorAll(".ptog button"),function(b){b.onclick=function(){var bx=b.parentNode.parentNode;[].forEach.call(bx.querySelectorAll(".ptog button"),function(x){x.classList.toggle("on",x===b)});[].forEach.call(bx.querySelectorAll(".pt"),function(t){t.style.display=t.getAttribute("data-d")==b.getAttribute("data-d")?"block":"none"})}});
var cov=$("cv");if(!cov)return;var sl=$("cvr");
function setc(v){sl.value=v;cov.style.transform="translateX("+(v*1.12)+"%) rotateY("+(-v*0.25)+"deg) scale("+(1+v*0.0005)+")";cov.style.opacity=v<55?1:Math.max(0,1-(v-55)/45);cov.style.pointerEvents=v>8?"none":"auto";$("cvb").textContent=v>50?"Close back cover":"Open back cover"}
function skin(d){$("cvi").style.display=d=="iphone"?"block":"none";$("cva").style.display=d=="android"?"block":"none";setc(0)}
sl.oninput=function(){setc(+sl.value)};$("cvb").onclick=function(){setc(+sl.value>50?0:100)};
$("bi").addEventListener("click",function(){skin("iphone")});$("ba").addEventListener("click",function(){skin("android")});skin("iphone")});

/* Auto-load images: put the file in the images folder and the box fills itself */
ready(function(){[].forEach.call(document.querySelectorAll(".ph"),function(b){var m=b.textContent.match(/images\/[\w-]+\.(?:jpg|jpeg|png|webp)/i);if(!m)return;var im=new Image();im.onload=function(){b.className+=" has";b.innerHTML="";im.alt="";b.appendChild(im)};im.src=m[0]})});