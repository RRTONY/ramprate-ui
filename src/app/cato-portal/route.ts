// Private Cato customer portal shell. Served as a plain route so it carries
// no site navigation, and as noindex so search engines skip it. Each tab is a
// static page under /cato-portal/ shown in a same-origin frame.

export const dynamic = "force-dynamic";

const HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Cato Portal</title>
<link rel="stylesheet" href="/cato-portal/portal.css">
<style>
html,body{height:100%}
body{max-width:none;padding:0;display:flex;flex-direction:column}
header{display:flex;align-items:center;gap:18px;padding:10px 20px;border-bottom:1px solid var(--rule);background:var(--paper);flex-wrap:wrap}
header .ttl{font-family:Fraunces,Georgia,serif;font-size:19px;font-weight:600}
nav{display:flex;gap:2px;flex:1;flex-wrap:wrap}
nav button{border:0;border-bottom:3px solid transparent;background:none;padding:8px 12px;font-weight:600;color:var(--muted)}
nav button:hover{background:none;color:var(--ink)}
nav button.on{color:var(--ink);border-bottom-color:var(--accent)}
.who{font-size:13px;color:var(--muted)}
#fr{flex:1;width:100%;border:0;background:var(--page)}
#login{max-width:420px;margin:12vh auto;padding:28px;background:var(--paper);border:1px solid var(--rule)}
#login input{width:100%;margin:6px 0 12px}
.hide{display:none!important}
</style></head><body>
<div id="login" class="hide">
  <h1>Cato Portal</h1>
  <p>Please enter your first name to continue.</p>
  <label class="lab">First name</label>
  <input id="nm" type="text" autocomplete="given-name">
  <div id="pwrow" class="hide"><label class="lab">Password</label><input id="pw" type="password"></div>
  <button id="go" class="primary">Continue</button>
  <p id="msg" class="err"></p>
</div>
<header id="hd" class="hide">
  <span class="ttl">Cato Portal</span>
  <nav id="nav"></nav>
  <span class="who"><span id="who"></span> <button id="out">Switch user</button></span>
</header>
<iframe id="fr" class="hide" title="Portal"></iframe>
<script>
(function(){
var TABS=[["agenda","Weekly agenda","agenda.html"],["crm","CRM","crm.html"],["clar","Clarifications","clar.html"],["faq","FAQ","faq.html"],["brief","Briefer","briefer.html"]];
var P=window.PORTAL={user:null,password:null};
var $=function(i){return document.getElementById(i)};
try{P.password=sessionStorage.getItem("cato_pw")||null}catch(e){}
function show(tab){
  var t=TABS.filter(function(x){return x[0]===tab})[0]||TABS[0];
  Array.prototype.forEach.call($("nav").children,function(b){b.className=b.getAttribute("data-t")===t[0]?"on":""});
  $("fr").src="/cato-portal/"+t[2];
  try{history.replaceState(null,"","#"+t[0])}catch(e){}
}
function enter(user){
  P.user=user;
  try{localStorage.setItem("cato_user",user)}catch(e){}
  $("login").className="hide";$("hd").className="";$("fr").className="";
  $("who").textContent="Signed in as "+user;
  if(!$("nav").children.length){
    TABS.forEach(function(x){var b=document.createElement("button");b.textContent=x[1];b.setAttribute("data-t",x[0]);b.onclick=function(){show(x[0])};$("nav").appendChild(b)});
  }
  show((location.hash||"").replace("#","")||"agenda");
}
function ask(){
  $("hd").className="hide";$("fr").className="hide";$("login").className="";
  $("fr").removeAttribute("src");
  fetch("/api/cato-portal",{headers:P.password?{"x-portal-password":P.password}:{},cache:"no-store"}).then(function(r){if(r.status===401)$("pwrow").className="";});
}
function login(name,pw,silent){
  return fetch("/api/cato-portal/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:name,password:pw})})
    .then(function(r){return r.json()}).then(function(d){
      if(d.ok){P.password=pw||null;try{if(pw)sessionStorage.setItem("cato_pw",pw)}catch(e){}enter(d.user);return true}
      if(!silent)$("msg").textContent=d.error||"That did not work.";
      return false;
    }).catch(function(){if(!silent)$("msg").textContent="Could not reach the server.";return false});
}
$("go").onclick=function(){$("msg").textContent="";login($("nm").value,$("pw").value,false)};
$("nm").onkeydown=$("pw").onkeydown=function(e){if(e.key==="Enter")$("go").click()};
$("out").onclick=function(){try{localStorage.removeItem("cato_user");sessionStorage.removeItem("cato_pw")}catch(e){}P.user=null;P.password=null;$("nm").value="";ask()};
window.onhashchange=function(){if(P.user)show((location.hash||"").replace("#","")||"agenda")};
var saved=null;try{saved=localStorage.getItem("cato_user")}catch(e){}
if(saved){login(saved,P.password,true).then(function(ok){if(!ok)ask()})}else{ask()}
})();
</script></body></html>`;

export async function GET() {
  return new Response(HTML, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
    },
  });
}
