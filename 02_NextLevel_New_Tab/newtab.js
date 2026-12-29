/*
 * SHANEX STUDIO — Original project by Shanuka Umanga.
 * Portfolio: https://shanukaumanga.pages.dev/
 * MIT License. Retain this attribution in redistributed source copies.
 */
(()=> {
 const $=s=>document.querySelector(s);
 const snow=$("#snowLayer");
 if(snow&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
   const n=Math.min(82,Math.max(38,Math.floor(innerWidth/18)));
   for(let i=0;i<n;i++){const f=document.createElement("span");f.className="snowflake";
    f.style.setProperty("--size",(Math.random()*3.2+1)+"px");
    f.style.setProperty("--left",(Math.random()*100)+"%");
    f.style.setProperty("--opacity",(Math.random()*.55+.22));
    f.style.setProperty("--blur",(Math.random()*1.1)+"px");
    f.style.setProperty("--duration",(Math.random()*10+9)+"s");
    f.style.setProperty("--delay",(-Math.random()*20)+"s");
    f.style.setProperty("--drift",(Math.random()*120-60)+"px");snow.appendChild(f);}
 }
 const clock=$("#liveClock"),date=$("#todayDate");
 const updateTime=()=>{const d=new Date();clock.textContent=d.toLocaleTimeString([], {hour12:false});date.textContent=d.toLocaleDateString([], {day:"2-digit",month:"short",year:"numeric"}).toUpperCase();};
 updateTime();setInterval(updateTime,1000);

 const bio="Creative designer and technology enthusiast building digital experiences, web projects and visual identities.";
 const typed=$("#typedBio");let idx=0;
 function typeNext(){if(!typed)return;if(idx<=bio.length){typed.textContent=bio.slice(0,idx++);setTimeout(typeNext,34);}}
 setTimeout(typeNext,700);

 const modal=$("#modalBackdrop"),nameInput=$("#shortcutName"),urlInput=$("#shortcutUrl");
 const openModal=()=>{modal.classList.add("open");modal.setAttribute("aria-hidden","false");};
 const closeModal=()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");};
 $("#manageBtn").addEventListener("click",()=>{openModal();showTab("add");});
 $("#settingsBtn").addEventListener("click",()=>{openModal();showTab("list");});
 $("#closeModal").addEventListener("click",closeModal);
 modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});

 function showTab(which){
   document.querySelectorAll(".modal-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===which));
   $("#addPane").classList.toggle("hidden",which!=="add");
   $("#listPane").classList.toggle("hidden",which!=="list");
   if(which==="list")renderCustomList();
 }
 document.querySelectorAll(".modal-tab").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));

 const readCustom=()=>{try{return JSON.parse(localStorage.getItem("shanex-custom-shortcuts")||"[]")}catch{return []}};
 const writeCustom=items=>localStorage.setItem("shanex-custom-shortcuts",JSON.stringify(items));
 const safeUrl=value=>{try{const u=new URL(value);return ["http:","https:"].includes(u.protocol)?u.href:null}catch{return null}};
 function makeShortcut(item,custom=false){
   const a=document.createElement("a");a.className="shortcut"+(custom?" custom-shortcut":"");a.href=item.url;a.target="_self";a.rel="noreferrer";
   const icon=document.createElement("span");icon.className="shortcut-icon custom-icon";
   const letter=document.createElement("b");letter.textContent=(item.name||"W").trim().charAt(0).toUpperCase();icon.appendChild(letter);
   const label=document.createElement("span");label.className="shortcut-label";label.textContent=item.name;
   a.append(icon,label);
   if(custom)a.dataset.customId=item.id;
   return a;
 }
 function renderCustom(){
   document.querySelectorAll(".custom-shortcut").forEach(n=>n.remove());
   const list=readCustom();const root=$("#shortcuts");
   list.forEach(item=>root.appendChild(makeShortcut(item,true)));
 }
 function renderCustomList(){
   const root=$("#customList");root.replaceChildren();const list=readCustom();
   if(!list.length){const p=document.createElement("p");p.className="modal-hint";p.textContent="No custom shortcuts yet. Add your first website in the Add Shortcut tab.";root.appendChild(p);return;}
   list.forEach(item=>{
     const row=document.createElement("div");row.className="custom-row";
     const label=document.createElement("span");label.textContent=item.name+" — "+item.url;
     const del=document.createElement("button");del.textContent="REMOVE";
     del.addEventListener("click",()=>{writeCustom(readCustom().filter(x=>x.id!==item.id));renderCustom();renderCustomList();});
     row.append(label,del);root.appendChild(row);
   });
 }
 $("#addShortcut").addEventListener("click",()=>{
   const name=nameInput.value.trim(),url=safeUrl(urlInput.value.trim());
   if(!name){nameInput.focus();nameInput.setCustomValidity("Enter a website name.");nameInput.reportValidity();return;}
   if(!url){urlInput.setCustomValidity("Enter a valid http:// or https:// website address.");urlInput.reportValidity();return;}
   nameInput.setCustomValidity("");urlInput.setCustomValidity("");
   const list=readCustom();if(list.length>=12){alert("You can add up to 12 custom shortcuts.");return;}
   list.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,url});
   writeCustom(list);renderCustom();nameInput.value="";urlInput.value="";showTab("list");
 });
 [nameInput,urlInput].forEach(el=>el.addEventListener("input",()=>el.setCustomValidity("")));
 renderCustom();
})();