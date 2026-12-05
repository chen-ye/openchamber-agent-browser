(()=>{var h="openchamber.sdk",g=1;var Vt=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function zo(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(a)=>{let i=a.target===e?o:a.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let S=r.get(i);if(S!==void 0)clearTimeout(S);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Xn=`(${zo.toString()})(document);`;var Xt=128,$t=65536;var lt=128;var dt=65536;var Jo=/^[a-z][a-z0-9-]{0,39}$/;var Ko=(e)=>Object(e)===e&&!Array.isArray(e),Bt=(e,o)=>Object.keys(e).every((r)=>o.includes(r)),jo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Wo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Qo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let r of e){if(!Ko(r)||!Jo.test(r.id)||!jo(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(o.has(r.id))return!1;if(o.add(r.id),r.kind==="button"){if(!Bt(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Bt(r,["kind","id","label","value","options","disabled"]))return!1;if(!Wo(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let a=new Set;for(let i of r.options){if(!Ko(i)||!Bt(i,["value","label"])||!Wo(i.value)||!jo(i.label)||a.has(i.value))return!1;a.add(i.value)}if(!a.has(r.value))return!1}return!0};var Yo=["{id}","{segment}","{segments+}"];var Ar=new Set(Yo);var qo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var xr=new Set(qo);var pt=20000000,ut=256;var Ft=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Zo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==o.bytes[r])return!1;return!0};var en=/^[A-Za-z0-9_-]{1,80}$/;var tn=["left","right","top","bottom"];var on=(e,o=0,r={remaining:16000})=>{if(--r.remaining<0||o>=32)return!1;if(e===null)return!0;let a=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of a)if(!on(i,o+1,r))return!1;return!0},zt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(zt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(zt)}return String(e)===e||Number.isFinite(e)},Kt=(e)=>{try{if(String(e.id)!==e.id||!en.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!tn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!on(e.data)||!zt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Wt=2000;var rn=["file","directory","other","missing"],Jt=(e)=>Boolean(e&&"sessionId"in e),Qt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var sn=/^[0-9a-f]{7,64}$/i,Yt=(e)=>sn.test(e),Et=500,_t=32000,an=16000,cn=128,ln=200,dn=2000,pn=16000,un=80,En=200,_n=16000;var mn=2000;var qt=20000,mt=1024,St=2000000;var ft=64000,bt=8000,Zt=4000;var eo=960000;var Sn=999,fn=1e4,tt=500,bn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Tn=["stopped","starting","ready","failed"],Bn=new Set(bn),hn=(e)=>Bn.has(e),gn=(e)=>e&&hn(e)?e:"HOST_REJECTED",ze=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ze);if(Object(e)===e)return Object.values(e).every(ze);return!1},An=(e)=>ze(e)&&JSON.stringify(e).length<=_n,nn=(e)=>e?.trim().slice(0,En)??"",Ke=(e)=>{let o=e.id.trim().slice(0,cn),r=e.title.trim().slice(0,ln),a=e.url.trim().slice(0,dn),i=e.text?.trim().slice(0,pn),S=e.author?.trim().slice(0,un),x=e.kind==="pull"?"pull":"issue",_={providerId:e.providerId.trim(),id:o,title:r||o,url:a,kind:x};if(i)_.text=i;if(S)_.author=S;if(x==="pull"){let b=nn(e.branches?.head),f=nn(e.branches?.base);if(b&&f)_.branches={head:b,base:f}}if(An(e.data))_.data=e.data;return _},to=(e)=>{let o=Ke(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},oo=(e)=>{let o={text:e.text.trim().slice(0,an)};if(e.send)o.send=!0;return o},no=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Sn,Math.max(0,Math.round(e)))},ro=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(fn,Math.max(0,Math.ceil(e)))};var je=(e)=>e.length>0&&e.length<=mt&&!e.includes("\x00")&&!e.includes("\\");var Tt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>mn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Fn=new Set(Tn),so=(e)=>Boolean(e&&"status"in e&&Fn.has(String(e.status))&&!("body"in e)),ht=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),ao=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),io=(e)=>Boolean(e&&"written"in e&&e.written===!0),co=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),zn=new Set(rn),lo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&zn.has(String(e.kind))&&Number.isFinite(e.size)),po=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Kn=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),jn=(e)=>Object(e)===e?e:null,jt=(e)=>String(e)===e&&e.length>0,Wn=(e)=>{if(!jt(e.id))return null;if(e.ok===!0){let o={channel:h,v:g,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&jt(e.error))return{channel:h,v:g,type:"result",id:e.id,ok:!1,error:e.error,code:gn(jt(e.code)?e.code:void 0)};return null},uo=(e)=>{let o=jn(e);if(!o||o.channel!==h||o.v!==g)return null;if(o.type==="result")return Wn(o);if(!Kn.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var On=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Jn=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class p extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var xn=()=>Promise.reject(new p("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),gt=()=>Promise.reject(new p("BAD_PATH",`File path must be 1 to ${mt} characters without NUL or backslash.`)),At=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new p("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},m=(e)=>(e.value+=1,`oc-${e.value}`),Eo=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new p("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((t)=>t===o.parent),a=e.requestTimeoutMs??qt,i=new Set,S=new Set,x=new Set,_=new Set,b=new Set,f=new Set,R=new Set,k=new Set,I=new Set,F=new Set,O=new Set,K=new Set,A=[],z=null,j=null,W=new Set,L=new Set,q=null,s=null,T=!1,M=new Map,ue=new Map,Re=new Map,ne=!1,E={value:0},l=null,ve=null,Ze=!1,et=!1,wo=null,Uo=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},re=(t)=>{o.parent.postMessage(t,"*")},Lo=()=>{if(ne||o.parent===o||K.size===0||l?.features?.lateGenerateResults!==!0)return;re({channel:h,v:g,type:"generate-late-listen"})},P=(t,n)=>{for(let c of t)try{c(n)}catch(d){console.error(d)}},Po=(t)=>{if(!(t instanceof MessageEvent))return;if(!r(t.source))return;let n=uo(t.data);if(!n)return;if(n.type==="workspace"){let d=ue.get(n.payload.subscriptionId);if(d)P([d],n.payload.snapshot);return}if(n.type==="shells"){let d=Re.get(n.payload.subscriptionId);if(d)P([d],n.payload.snapshot);return}if(n.type==="ready"){if(l=n.payload,ve=Uo(n.payload.session),P(i,n.payload),P(S,n.payload.directory),P(x,n.payload.session),ve)P(_,ve);if(P(b,n.payload.connection),P(f,n.payload.settings),P(R,n.payload.item),n.payload.block)P(k,n.payload.block);Lo();return}if(n.type==="service-event"){P(I,n.payload);return}if(n.type==="generate-late"){if(K.size===0)A.push(n.payload);else P(K,n.payload);return}if(n.type==="directory"){if(l)l={...l,directory:n.payload.directory};P(S,n.payload.directory);return}if(n.type==="session"){if(l)l={...l,session:n.payload.session};if(!n.payload.session)ve=null;else if(ve?.sessionId!==n.payload.session.id)ve=Uo(n.payload.session);P(x,n.payload.session);return}if(n.type==="session-lifecycle"){ve=n.payload,P(_,n.payload);return}if(n.type==="connection"){if(l)l={...l,connection:n.payload.connection};P(b,n.payload.connection);return}if(n.type==="settings"){if(l)l={...l,settings:n.payload.settings};P(f,n.payload.settings);return}if(n.type==="item"){if(l)l={...l,item:n.payload.item};P(R,n.payload.item);return}if(n.type==="status-control-event"){P(F,n.payload);return}if(n.type==="popover-closed"){P(O,n.payload);return}if(n.type==="action"){let d=(N)=>{if(!ne)re({channel:h,v:g,type:"action-result",id:n.id,payload:N})},w=j;if(!w){d({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>w(n.payload)).then(()=>d({ok:!0}),(N)=>{let B=(N instanceof Error?N.message:String(N)).trim();d({ok:!1,error:(B||"Action failed.").slice(0,tt)})});return}if(n.type==="file-open"){let d=n.payload;if(s&&Zo(s,d))return;s=d,P(W,n.payload);return}if(n.type==="file-saved"){P(L,n.payload.version);return}if(n.type==="file-snapshot"){let d=(B)=>{if(!ne)re({channel:h,v:g,type:"file-snapshot-result",id:n.id,payload:B})},w=(B)=>d({error:(B.trim()||"Could not read the edited file.").slice(0,tt)}),N=q;if(!N){w("This extension does not edit files.");return}Promise.resolve().then(()=>N(n.payload.purpose)).then((B)=>{if(Ft(B)>pt){w(`The file is over ${pt} ${"bytes"in B?"bytes":"characters"}.`);return}if(B.version.length>ut){w(`The snapshot version is over ${ut} characters.`);return}d({snapshot:"bytes"in B?{bytes:B.bytes,version:B.version}:{content:B.content,version:B.version}})},(B)=>w(B instanceof Error?B.message:String(B)));return}if(n.type==="resolve"){let d=(N)=>{re({channel:h,v:g,type:"resolve-result",id:n.id,payload:N})},w=z;if(!w){d({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>w(n.payload)).then((N)=>d({item:N?Ke(N):null}),(N)=>{let B=(N instanceof Error?N.message:String(N)).trim();d({error:(B||"Command failed.").slice(0,tt)})});return}let c=M.get(n.id);if(!c)return;if(clearTimeout(c.timer),M.delete(n.id),n.ok){c.resolve(n.payload);return}c.reject(new p(n.code,n.error))};o.addEventListener("message",Po),re({channel:h,v:g,type:"hello"});let J=(t,n=a)=>{if(ne||o.parent===o)return Promise.reject(new p("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((c,d)=>{let w=setTimeout(()=>{M.delete(t.id),d(new p("HOST_TIMEOUT","Host did not answer in time."))},n);M.set(t.id,{resolve:c,reject:d,timer:w}),re(t)})},H=(t)=>J(t).then(()=>{return}),X={channel:h,v:g},Dt=(t)=>{if(!ne&&o.parent!==o)re(t)},Do=()=>Dt({...X,type:"file-save"}),Go=(t)=>{if(!On(t)||!Jn(t))return;t.preventDefault(),Do()},Ho=(t)=>{if(!On(t)||t.key!=="Escape"||l?.surface!=="popover"||!l.popover)return;t.preventDefault(),Bo(l.popover.id,"escape").catch(()=>{return})},at=()=>{let t=l?.surface==="popover"?l.popover:void 0;if(!t)return;let n=Ze||et;if(wo===n)return;wo=n,Fo(t.id,n).catch(()=>{return})},it=()=>{if(l?.surface!=="popover"||Ze)return;Ze=!0,at()},Vo=(t)=>{if(l?.surface!=="popover"||t.relatedTarget!==null||!Ze)return;Ze=!1,at()},Xo=()=>{if(l?.surface!=="popover"||et)return;et=!0,at()},$o=()=>{if(l?.surface!=="popover"||!et)return;et=!1,at()},Ee=(t,n=1024)=>{if(!t.trim()||t.length>n)throw new p("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},Gt=async(t)=>{if(t.kind!=="projects")Ee(t.projectId);let n=await J({...X,type:"workspace-read",id:m(E),payload:t});if(!n||!("kind"in n)||!("state"in n)||n.kind!==t.kind)throw new p("HOST_REJECTED","Host did not return workspace data.");return n},Ht=async(t,n)=>{if(t.kind!=="projects")Ee(t.projectId);let c=m(E);ue.set(c,n);try{await H({...X,type:"workspace-subscribe",id:m(E),payload:{subscriptionId:c,query:t}})}catch(d){if(ue.delete(c),!ne)re({...X,type:"workspace-unsubscribe",id:m(E),payload:{subscriptionId:c}});throw d}return()=>{if(!ue.delete(c)||ne)return;re({...X,type:"workspace-unsubscribe",id:m(E),payload:{subscriptionId:c}})}},Vn=async(t,n)=>{if(t.kind==="session")Ee(t.sessionId);if(t.kind==="project")Ee(t.projectId);let c=m(E);Re.set(c,n);try{await H({...X,type:"shells-subscribe",id:m(E),payload:{subscriptionId:c,scope:t}})}catch(d){if(Re.delete(c),!ne)re({...X,type:"shells-unsubscribe",id:m(E),payload:{subscriptionId:c}});throw d}return()=>{if(!Re.delete(c)||ne)return;re({...X,type:"shells-unsubscribe",id:m(E),payload:{subscriptionId:c}})}},ct=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Xt))throw new p("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!ze(t.value))throw new p("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>$t)throw new p("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&l?.features?.deviceStorage!==!0)throw new p("UNSUPPORTED","This host does not support device storage.");let n=await J({...X,type:"storage",id:m(E),payload:t});if(!n||!("storage"in n)||n.op!==t.op)throw new p("HOST_REJECTED","Host did not return storage data.");return n},Bo=(t,n)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):H({...X,type:"popover-close",id:m(E),payload:n?{id:t,reason:n}:{id:t}}),Fo=(t,n)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):H({...X,type:"popover-anchor",id:m(E),payload:{id:t,active:n}});return o.addEventListener("keydown",Ho,!0),o.addEventListener("pointerover",it),o.addEventListener("pointermove",it),o.addEventListener("pointerout",Vo),o.addEventListener("focus",Xo),o.addEventListener("blur",$o),{onAction:(t)=>(j=t,()=>{if(j===t)j=null}),listProjects:async()=>{let t=await Gt({kind:"projects"});if(t.kind!=="projects")throw new p("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let n=await Gt({kind:"worktrees",projectId:t});if(n.kind!=="worktrees")throw new p("HOST_REJECTED","Expected worktrees.");return n},listSessions:async(t)=>{let n=await Gt({kind:"sessions",projectId:t});if(n.kind!=="sessions")throw new p("HOST_REJECTED","Expected sessions.");return n},onProjects:(t)=>Ht({kind:"projects"},(n)=>{if(n.kind==="projects")t(n)}),onWorktrees:(t,n)=>Ht({kind:"worktrees",projectId:t},(c)=>{if(c.kind==="worktrees")n(c)}),onSessions:(t,n)=>Ht({kind:"sessions",projectId:t},(c)=>{if(c.kind==="sessions")n(c)}),onRunningShells:(t,n)=>Vn(t,n),readShellOutput:async(t,n)=>{Ee(t,lt);let c=n?.cursor;if(c!==void 0&&(!Number.isInteger(c)||c<0))throw new p("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let d=n?.tailBytes;if(d!==void 0&&(!Number.isInteger(d)||d<1||d>dt))throw new p("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${dt}.`);let N=await J({...X,type:"shell-output",id:m(E),payload:{shellId:t,cursor:c,tailBytes:d}});if(!N||typeof N.output!=="string"||!Number.isFinite(N.cursor))throw new p("HOST_REJECTED","Host did not return shell output.");return N},stopShell:async(t)=>{if(Ee(t,lt),(await J({...X,type:"shell-stop",id:m(E),payload:{shellId:t}}))?.stopped!==!0)throw new p("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{Ee(t),await H({...X,type:"open-session",id:m(E),payload:{sessionId:t}})},storage:{get:async(t,n)=>{let c=At(n),d={op:"get",key:t};if(c)d.scope=c;let w=await ct(d);return w.op==="get"&&w.found?w.value:void 0},set:async(t,n,c)=>{let d=At(c),w={op:"set",key:t,value:n};if(d)w.scope=d;await ct(w)},delete:async(t,n)=>{let c=At(n),d={op:"delete",key:t};if(c)d.scope=c;await ct(d)},keys:async(t)=>{let n=At(t),c={op:"keys"};if(n)c.scope=n;let d=await ct(c);if(d.op!=="keys")throw new p("HOST_REJECTED","Expected storage keys.");return d.keys}},onReady:(t)=>{if(i.add(t),l)t(l);return()=>{i.delete(t)}},onDirectory:(t)=>{if(S.add(t),l)t(l.directory);return()=>{S.delete(t)}},onSession:(t)=>{if(x.add(t),l)t(l.session);return()=>{x.delete(t)}},onSessionLifecycle:(t)=>{if(_.add(t),ve)t(ve);return()=>{_.delete(t)}},onConnection:(t)=>{if(b.add(t),l)t(l.connection);return()=>{b.delete(t)}},onSettings:(t)=>{if(f.add(t),l)t(l.settings);return()=>{f.delete(t)}},onItem:(t)=>{if(R.add(t),l)t(l.item);return()=>{R.delete(t)}},onBlock:(t)=>{if(k.add(t),l?.block)t(l.block);return()=>{k.delete(t)}},onServiceEvent:(t)=>(I.add(t),()=>{I.delete(t)}),onStatusControl:(t)=>(F.add(t),()=>{F.delete(t)}),onPopoverClosed:(t)=>(O.add(t),()=>{O.delete(t)}),setStatusControls:(t)=>{if(l?.features?.statusControls!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support status controls."));if(!Qo(t))return Promise.reject(new p("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return H({...X,type:"status-controls",id:m(E),payload:{controls:t}})},openPopover:(t)=>{if(l?.features?.popovers!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support popovers."));if(!Kt(t))return Promise.reject(new p("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return H({...X,type:"popover-open",id:m(E),payload:t})},closePopover:Bo,setPopoverAnchorActive:Fo,onResolve:(t)=>(z=t,()=>{if(z===t)z=null}),toast:(t)=>{let n=t.message.trim();if(!n||n.length>Et)return Promise.reject(new p("HOST_REJECTED",`Toast message must contain 1 to ${Et} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>_t))return Promise.reject(new p("HOST_REJECTED",`Toast copy text must contain 1 to ${_t} characters.`));return H({channel:h,v:g,type:"toast",id:m(E),payload:{...t,message:n}})},openUrl:(t)=>H({channel:h,v:g,type:"open-url",id:m(E),payload:{url:t}}),openCommit:(t)=>Yt(t)?H({channel:h,v:g,type:"open-commit",id:m(E),payload:{sha:t}}):Promise.reject(new p("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(t)=>H({channel:h,v:g,type:"block-answer",id:m(E),payload:{text:t.trim().slice(0,Wt)}}),openSurface:(t)=>H({channel:h,v:g,type:"open-surface",id:m(E),payload:{surfaceId:t}}),writeClipboard:(t)=>H({channel:h,v:g,type:"clipboard-write",id:m(E),payload:{text:t}}),compose:(t)=>H({channel:h,v:g,type:"compose",id:m(E),payload:t}),attach:(t)=>H({channel:h,v:g,type:"attach",id:m(E),payload:Ke(t)}),startSession:async(t)=>{if(t.projectId!==void 0)Ee(t.projectId);let n=t.worktree;if(n&&n!==!0)if(n.kind==="existing")Ee(n.directory);else{if(n.name!==void 0)Ee(n.name,200);if(n.baseBranch!==void 0)Ee(n.baseBranch,200)}let c=await J({channel:h,v:g,type:"start-session",id:m(E),payload:to(t)},e.requestTimeoutMs??180000);if(!Jt(c))throw new p("HOST_REJECTED","Host did not return a session.");return c},prompt:(t)=>J({channel:h,v:g,type:"prompt",id:m(E),payload:oo(t)}).then((n)=>{if(!Qt(n))throw new p("HOST_REJECTED","Host did not return a prompt result.");return n}),sessionLink:(t)=>H({channel:h,v:g,type:"session-link",id:m(E),payload:Ke(t)}),close:()=>H({channel:h,v:g,type:"close",id:m(E)}),oauthStart:()=>H({channel:h,v:g,type:"oauth-start",id:m(E)}),oauthDisconnect:()=>H({channel:h,v:g,type:"oauth-disconnect",id:m(E)}),request:(t)=>(Tt(t.path)?J({channel:h,v:g,type:"request",id:m(E),payload:t}):xn()).then((n)=>{if(!ht(n))throw new p("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(t)=>(Tt(t.path)?J({channel:h,v:g,type:"service-request",id:m(E),payload:t}):xn()).then((n)=>{if(!ht(n))throw new p("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>J({channel:h,v:g,type:"service-status",id:m(E)}).then((t)=>{if(!so(t))throw new p("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(je(t)?J({channel:h,v:g,type:"file-read",id:m(E),payload:{path:t}}):gt()).then((n)=>{if(!ao(n))throw new p("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(t,n)=>{if(!je(t))return gt();if(n.length>St)return Promise.reject(new p("FILE_TOO_LARGE",`Content is over ${St} characters.`));return J({channel:h,v:g,type:"file-write",id:m(E),payload:{path:t,content:n}}).then((c)=>{if(!io(c))throw new p("HOST_REJECTED","Host did not confirm the write.");return c})},listDir:(t)=>(je(t)?J({channel:h,v:g,type:"file-list",id:m(E),payload:{path:t}}):gt()).then((n)=>{if(!co(n))throw new p("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(t)=>(je(t)?J({channel:h,v:g,type:"file-stat",id:m(E),payload:{path:t}}):gt()).then((n)=>{if(!lo(n))throw new p("HOST_REJECTED","Host did not return file status.");return n}),generate:(t)=>{let n=t.prompt.trim(),c=t.system?.trim();if(n.length===0||n.length>ft)return Promise.reject(new p("HOST_REJECTED",`Prompt must be 1 to ${ft} characters.`));if(c!==void 0&&(c.length===0||c.length>bt))return Promise.reject(new p("HOST_REJECTED",`System prompt must be 1 to ${bt} characters.`));let d=t.maxOutputTokens===void 0?void 0:Math.min(Zt,Math.max(1,Math.floor(t.maxOutputTokens)));if(d!==void 0&&!Number.isFinite(d))return Promise.reject(new p("HOST_REJECTED","maxOutputTokens must be a number."));let w={prompt:n};if(c!==void 0)w.system=c;if(d!==void 0)w.maxOutputTokens=d;return J({channel:h,v:g,type:"generate",id:m(E),payload:w},e.requestTimeoutMs??eo).then((N)=>{if(!po(N))throw new p("HOST_REJECTED","Host did not return generated text.");return N})},onLateGenerateResult:(t)=>{K.add(t);for(let n of A.splice(0))P([t],n);return Lo(),()=>{K.delete(t)}},setBadge:(t)=>H({channel:h,v:g,type:"badge",id:m(E),payload:{count:no(t)}}),setHeight:(t)=>H({channel:h,v:g,type:"resize",id:m(E),payload:{height:ro(t)}}),onFileOpen:(t)=>{if(W.add(t),!T)T=!0,o.addEventListener("keydown",Go,!0);if(s)t(s);return()=>{W.delete(t)}},onFileSnapshot:(t)=>(q=t,()=>{if(q===t)q=null}),onFileSaved:(t)=>(L.add(t),()=>{L.delete(t)}),reportFileChange:(t)=>Dt({...X,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Do,reportFileUnsupported:()=>Dt({...X,type:"file-unsupported"}),dispose:()=>{for(let t of ue.keys())re({...X,type:"workspace-unsubscribe",id:m(E),payload:{subscriptionId:t}});ue.clear();for(let t of Re.keys())re({...X,type:"shells-unsubscribe",id:m(E),payload:{subscriptionId:t}});if(Re.clear(),ne=!0,z=null,j=null,q=null,W.clear(),L.clear(),T)o.removeEventListener("keydown",Go,!0);o.removeEventListener("message",Po),o.removeEventListener("keydown",Ho,!0),o.removeEventListener("pointerover",it),o.removeEventListener("pointermove",it),o.removeEventListener("pointerout",Vo),o.removeEventListener("focus",Xo),o.removeEventListener("blur",$o);for(let t of M.values())clearTimeout(t.timer),t.reject(new p("HOST_UNAVAILABLE","Host client was disposed."));M.clear(),i.clear(),S.clear(),x.clear(),_.clear(),b.clear(),f.clear(),R.clear(),k.clear(),I.clear(),F.clear(),O.clear(),K.clear(),A.length=0}}};var Rn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Hr=new Set(Rn);var vn=["none","agent","user"];var Xr=new Set(vn);var Qn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Yn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],yn=(e,o)=>{o.style.colorScheme=e.mode;for(let[r,a]of Qn)o.style.setProperty(r,e.tokens[a]);for(let[r,a,i]of Yn){let S=e.tokens[i]??"";o.style.setProperty(r,S),o.style.setProperty(a,S)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},_o=(e,o)=>{if(yn(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var qn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},U=(e,o)=>`var(--${e}, var(--oc-${qn[e]}, ${o}))`,ke=U("surface-background","transparent"),xt=U("surface-elevated","transparent"),We=U("surface-elevated-foreground","inherit"),se=U("surface-foreground","inherit"),D=U("surface-muted-foreground","gray"),Zn=U("surface-muted","transparent"),He=U("interactive-border","currentColor"),Z=U("interactive-hover","transparent"),Ve=U("interactive-active","transparent"),mo=U("interactive-selection","transparent"),So=U("interactive-selection-foreground","inherit"),ye=U("primary","currentColor"),fo=U("primary-text","inherit"),bo=U("error-text","inherit"),er=U("font-sans","inherit"),To=U("font-mono","monospace"),Nn=U("radius","9px"),ho=`calc(${Nn} - 2px)`,kn=`calc(${Nn} - 4px)`,G=(e,o,r="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${r})`,Cn=`background-image: linear-gradient(${Z}, ${Z});`,go=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,Ao="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",In="box-shadow: var(--oc-sdk-lit);",Oo=`inset 0 0.5px 0 0 ${G(se,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,tr=`
:root {
  --oc-sdk-edge: ${G(se,16)};
  --oc-sdk-field-bg: ${xt};
  --oc-sdk-raised-bg: ${ke};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${G(se,14)};
  --oc-sdk-field-bg: ${G(ke,50,xt)};
  --oc-sdk-raised-bg: ${xt};
  --oc-sdk-field-lift: ${Oo};
  --oc-sdk-raised-lift: ${Oo};
  --oc-sdk-lit: ${Oo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ot=(e)=>{let o=U(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${U(`${e}-text`,"inherit")}; }`},or=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 32px; padding: 0 12px; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: 6px; height: 28px; padding: 0 10px; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: 4px; height: 24px; padding: 0 8px; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: 14px; height: 14px; }

.oc-sdk-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: 32px; padding: 0 10px; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: 8px 10px; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: 34px; padding-right: 34px; }
.oc-sdk-search-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: 24px; height: 24px; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: 2px; min-width: 160px; max-width: calc(100vw - 16px); max-height: min(320px, calc(100vh - 16px)); overflow: auto; padding: 4px; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: 2px 2px 4px; }
.oc-sdk-popup-search .oc-sdk-input { height: 28px; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: 14px; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: 8px; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: 8px; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; margin-top: 3px; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: 36px; height: 20px; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: 2px; padding: 2px; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: 1px 6px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: 64px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: 16px 8px; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 40px 16px; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: 12px; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: 8px; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: 16px; height: 16px; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: 12px; height: 12px; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: 8px; width: 100%; margin: 8px 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: 4px 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: 6px; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: 2px; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: 8px 0; }
`,Rt=`${tr}
.oc-sdk { color: ${se}; font-family: ${er}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Cn} }
.oc-sdk-mono { font-family: ${To}; }
.oc-sdk-muted { color: ${D}; }
${Ot("success")}${Ot("warning")}${Ot("error")}${Ot("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ye}; --oc-sdk-tone-text: ${fo}; }

.oc-sdk-btn { border-radius: ${ho}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${kn}; }
.oc-sdk-btn[data-variant="default"] { color: ${fo}; background: ${G(ye,10,ke)}; border-color: ${G(ye,12)}; ${In} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${G(ye,16,ke)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${G(ye,22,ke)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Zn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Z}, ${Z}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ve}, ${Ve}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${We}; ${Ao} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Z}, ${Z}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ve}, ${Ve}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Z}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ve}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${U("status-error","red")}; color: ${bo}; background: ${G("var(--oc-sdk-tone)",7,ke)}; border-color: ${G("var(--oc-sdk-tone)",12)}; ${In} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${G("var(--oc-sdk-tone)",9,ke)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${G("var(--oc-sdk-tone)",11,ke)}; box-shadow: none; }

.oc-sdk-field-note { color: ${D}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${bo}; }
.oc-sdk-input { border-radius: ${ho}; background: var(--oc-sdk-field-bg); color: ${We}; ${go("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${D}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Z}, ${Z}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${go(G(se,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${go(U("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${To}; }

.oc-sdk-search-icon { color: ${D}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ye}; }
.oc-sdk-search-clear { border-radius: ${kn}; color: ${D}; }
.oc-sdk-search-clear:hover { background: ${Z}; color: ${se}; }

.oc-sdk-trigger { border-radius: ${ho}; background: var(--oc-sdk-raised-bg); color: ${We}; ${Ao} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Z}, ${Z}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ve}, ${Ve}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${D}; }
.oc-sdk-trigger-chevron { color: ${D}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${We}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${xt}; background-clip: padding-box; color: ${We}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Z}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${mo}; color: ${So}; }
.oc-sdk-option-check { color: ${se}; }
.oc-sdk-option[data-destructive="true"] { color: ${bo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${G(U("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${D}; }
.oc-sdk-popup-empty { color: ${D}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${He}; border-radius: 4px; color: ${se}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${G(se,60,He)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${He}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ke}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ye}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Cn} }
.oc-sdk-check-desc { color: ${D}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${G(se,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${D}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${se}; }
.oc-sdk-tab[aria-selected="true"] { color: ${So}; background: ${mo}; border-color: ${He}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${We}; background: var(--oc-sdk-raised-bg); ${Ao} }
.oc-sdk-tab-count { color: ${D}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${G(se,6)}; color: ${D}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${G("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Z}; }
.oc-sdk-row[aria-selected="true"] { background: ${mo}; color: ${So}; }
.oc-sdk-row-lead { font-family: ${To}; color: ${D}; }
.oc-sdk-row-sub { color: ${D}; }
.oc-sdk-row-meta { color: ${D}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${D}; }

.oc-sdk-empty-body { color: ${D}; }

.oc-sdk-spinner { color: ${D}; }
.oc-sdk-spinner-ring { border-color: ${He}; border-top-color: ${ye}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${G("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${D}; }

.oc-sdk-separator { color: ${D}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${G(He,40)}; }

.oc-sdk-progress-label { color: ${D}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${G(se,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ye}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${U("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${U("success-text","inherit")}; }

.oc-sdk-text a { color: ${fo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${G(He,60)}; }
`,Q=`
${Vt}
${or}
${Rt}`;function Mn(e,o=""){if(typeof e==="string")return e;if(typeof e==="number"||typeof e==="boolean"||typeof e==="bigint")return String(e);if(e===null||e===void 0)return o;return JSON.stringify(e)}function Ro(e){let o=new Set(e);if(!o.has("default"))return"default";let r=2;while(o.has(`session-${r}`))r+=1;return`session-${r}`}var ir={pin:["M12 17v5","M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"],terminal:["M4 17l6-5-6-5","M12 19h8"],check:["M5 13l4 4L19 7"],plusSquare:["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z","M12 8v8","M8 12h8"],plus:["M12 5v14","M5 12h14"],close:["M18 6L6 18","M6 6l12 12"],arrowLeft:["M19 12H5","M12 19l-7-7 7-7"],arrowRight:["M5 12h14","M12 5l7 7-7 7"],reload:["M21 12a9 9 0 1 1-2.64-6.36","M21 3v6h-6"],activity:["M22 12h-4l-3 9L9 3l-3 9H2"],error:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M15 9l-6 6","M9 9l6 6"],warning:["M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z","M12 9v4","M12 17h.01"],crosshair:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M22 12h-4","M6 12H2","M12 6V2","M12 22v-4"],code:["M16 18l6-6-6-6","M8 6l-6 6 6 6"],listBox:["M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z","M7 9h6","M7 13h10","M7 17h7","M16 9l1.5 1.5L19 9"],externalLink:["M15 3h6v6","M10 14L21 3","M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"],keyboard:["M3 6h18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z","M6 10h.01","M10 10h.01","M14 10h.01","M18 10h.01","M8 14h8"],attach:["M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"],copy:["M9 9h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z","M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"],globe:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M2 12h20","M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],chevronDown:["M6 9l6 6 6-6"],filter:["M22 3H2l8 9.46V19l4 2v-8.54L22 3z"]};function v(e,o=14,r="ab-svg-icon"){let a=document.createElementNS("http://www.w3.org/2000/svg","svg");if(a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("width",String(o)),a.setAttribute("height",String(o)),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.75"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),a.setAttribute("aria-hidden","true"),a.setAttribute("focusable","false"),r)a.setAttribute("class",r);for(let i of ir[e]){let S=document.createElementNS("http://www.w3.org/2000/svg","path");S.setAttribute("d",i),a.appendChild(S)}return a}var Ln=`
:root {
  accent-color: var(--oc-primary, #3b82f6);
  caret-color: var(--oc-primary, #3b82f6);
  scrollbar-color: color-mix(in srgb, var(--oc-fg, currentColor) 28%, transparent) transparent;
}
::selection {
  background: var(--oc-selection, rgba(59, 130, 246, 0.28));
  color: var(--oc-selection-fg, inherit);
}
.ab-svg-icon {
  flex: 0 0 auto;
  display: inline-block;
  vertical-align: middle;
}
.ab-sr-only {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ab-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.05rem 0.32rem;
  border-radius: 4px;
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.28)));
  background: var(--oc-sdk-raised-bg, var(--oc-elevated, transparent));
  box-shadow: 0 1px 0 color-mix(in srgb, var(--oc-fg, currentColor) 10%, transparent);
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.68rem;
  line-height: 1.3;
  color: var(--oc-muted, inherit);
}
@keyframes ab-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes ab-indeterminate {
  0% {
    transform: translateX(-100%) scaleX(0.35);
  }
  50% {
    transform: translateX(65%) scaleX(0.55);
  }
  100% {
    transform: translateX(220%) scaleX(0.35);
  }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;function vo(e){let o=e.text.trim(),r=[];for(let a of e.argsPreview){let i=a.trim();if(!i)continue;let S=i;if(i.startsWith("{")&&i.endsWith("}"))try{let x=JSON.parse(i);if(typeof x.type==="string"){if(x.type==="string"&&typeof x.value==="string")S=x.value.trim();else if(typeof x.value==="number"||typeof x.value==="boolean")S=String(x.value);else if(x.type==="undefined")S="undefined";else if(typeof x.description==="string"&&x.description.trim())S=x.description.trim();else if(x.value!==void 0)S=JSON.stringify(x.value,null,2)}}catch{}if(!S)continue;if(S===o||o.includes(S))continue;if(!r.includes(S))r.push(S)}return r.length>0?`${e.text}
${r.join(`
`)}`:e.text}function yo(e){try{return new Date(e).toLocaleTimeString(void 0,{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}var wn=new WeakMap,Un="";function ko(e,o,r,a){let i=wn.get(e);if(i)clearTimeout(i);if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),e.offsetWidth,e.setAttribute(r?"data-copied":"data-failed","true"),o){let S=r?"Copied":"Copy failed";if(S===Un)S+=" ";Un=S,o.textContent="",requestAnimationFrame(()=>{o.textContent=S})}wn.set(e,setTimeout(()=>{if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),o)o.textContent="";a?.()},1800))}var cr=`
${Rt}
${Ln}
:root {
  --target-size: 26px;
  --ab-control-radius: calc(var(--oc-radius, 9px) - 2px);
  --ab-small-radius: calc(var(--oc-radius, 9px) - 4px);
  --ab-focus-ring: 0 0 0 2px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 55%, transparent);
}
@media (pointer: coarse) {
  :root {
    --target-size: 40px;
  }
}
*, *::before, *::after {
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
body {
  margin: 0;
  padding: 0;
  background: var(--oc-bg, transparent);
  color: var(--oc-fg, inherit);
  font-family: var(--oc-font, system-ui, sans-serif);
  font-size: 0.8125rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
#root {
  container: dock / inline-size;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.35rem 0.5rem;
  border-block-end: 1px solid var(--oc-border, rgba(128, 128, 128, 0.22));
  background: var(--oc-bg, transparent);
}
:where(button, select, input) {
  font: inherit;
  color: inherit;
  min-block-size: var(--target-size);
  min-inline-size: var(--target-size);
}
:where(button, select, input):focus-visible {
  outline: none;
  box-shadow: var(--ab-focus-ring);
}
.ab-row {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  flex-wrap: wrap;
  min-inline-size: 0;
}
.ab-group {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  min-inline-size: 0;
}
.ab-session-cluster {
  display: flex;
  align-items: center;
  gap: 0.22rem;
  flex: 0 1 auto;
  min-inline-size: 0;
}
.ab-sep {
  inline-size: 1px;
  block-size: 14px;
  background: color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.28)) 85%, transparent);
  flex: 0 0 auto;
  margin-inline: 0.1rem;
}
.ab-select {
  appearance: none;
  color-scheme: inherit;
  block-size: var(--target-size);
  padding: 0 1.45rem 0 0.5rem;
  border-radius: var(--ab-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.25)));
  background-color: var(--oc-sdk-raised-bg, var(--oc-elevated, transparent));
  box-shadow: var(--oc-sdk-raised-lift, none);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.38rem center;
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font-size: 0.76rem;
  font-weight: 500;
  max-inline-size: 12rem;
  min-inline-size: 6.25rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 140ms ease-out, border-color 140ms ease-out;
}
.ab-select:hover:not(:disabled) {
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E"),
    linear-gradient(var(--oc-hover, rgba(128, 128, 128, 0.1)), var(--oc-hover, rgba(128, 128, 128, 0.1)));
}
.ab-select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.ab-select option {
  background-color: var(--oc-elevated, Canvas);
  color: var(--oc-fg, CanvasText);
}
.ab-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  block-size: var(--target-size);
  padding: 0 0.5rem;
  border-radius: var(--ab-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.24)));
  background: var(--oc-sdk-raised-bg, var(--oc-elevated, transparent));
  box-shadow: var(--oc-sdk-raised-lift, none);
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  transition: background 140ms ease-out, border-color 140ms ease-out, color 140ms ease-out;
}
.ab-btn:hover:not(:disabled) {
  background-image: linear-gradient(var(--oc-hover, rgba(128, 128, 128, 0.12)), var(--oc-hover, rgba(128, 128, 128, 0.12)));
}
.ab-btn:active:not(:disabled) {
  background-image: linear-gradient(var(--oc-active, rgba(128, 128, 128, 0.18)), var(--oc-active, rgba(128, 128, 128, 0.18)));
  box-shadow: none;
}
.ab-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}
.ab-btn-ghost {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
  color: var(--oc-muted, inherit);
}
.ab-btn-ghost:hover:not(:disabled) {
  background: var(--oc-hover, rgba(128, 128, 128, 0.14));
  background-image: none;
  color: var(--oc-fg, inherit);
}
.ab-btn-ghost:active:not(:disabled) {
  background: var(--oc-active, rgba(128, 128, 128, 0.2));
  background-image: none;
}
.ab-btn[aria-pressed="true"],
.ab-btn[data-tone="active"] {
  background: color-mix(in srgb, var(--oc-primary, #3b82f6) 13%, var(--oc-bg, transparent));
  border-color: color-mix(in srgb, var(--oc-primary, #3b82f6) 42%, transparent);
  color: var(--oc-primary-text, var(--oc-primary, #3b82f6));
  box-shadow: var(--oc-sdk-lit, none);
}
.ab-btn[aria-pressed="true"]:hover:not(:disabled),
.ab-btn[data-tone="active"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--oc-primary, #3b82f6) 19%, var(--oc-bg, transparent));
  background-image: none;
}
.ab-btn[data-copied="true"] {
  background: color-mix(in srgb, var(--oc-success, #22c55e) 14%, var(--oc-bg, transparent));
  border-color: color-mix(in srgb, var(--oc-success, #22c55e) 42%, transparent);
  color: var(--oc-success-text, #22c55e);
}
.ab-btn[data-failed="true"] {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 14%, var(--oc-bg, transparent));
  border-color: color-mix(in srgb, var(--oc-error, #ef4444) 42%, transparent);
  color: var(--oc-error-text, #ef4444);
}
.ab-icon-btn {
  padding-inline: 0.35rem;
}
.ab-live-dot {
  inline-size: 6px;
  block-size: 6px;
  border-radius: 999px;
  background: var(--oc-success, #22c55e);
  flex: 0 0 auto;
}
.ab-spinning .ab-svg-icon {
  animation: ab-spin 0.8s linear infinite;
}
.ab-tabs {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  flex: 1 1 8rem;
  min-inline-size: 0;
  overflow-x: auto;
}
.ab-tab-item {
  display: inline-flex;
  align-items: center;
  min-inline-size: 0;
  max-inline-size: 11.5rem;
  border-radius: var(--ab-control-radius);
  border: 1px solid transparent;
  background: transparent;
  transition: background 140ms ease-out, border-color 140ms ease-out;
}
.ab-tab-item:hover {
  background: var(--oc-hover, rgba(128, 128, 128, 0.12));
}
.ab-tab-item[data-active="true"] {
  background: var(--oc-sdk-raised-bg, var(--oc-selection, rgba(128, 128, 128, 0.18)));
  border-color: var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.28)));
  box-shadow: var(--oc-sdk-raised-lift, none);
}
.ab-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  block-size: calc(var(--target-size) - 2px);
  min-block-size: calc(var(--target-size) - 2px);
  min-inline-size: 0;
  padding: 0 0.45rem;
  border: 0;
  border-radius: var(--ab-control-radius);
  background: transparent;
  color: var(--oc-muted, inherit);
  font-size: 0.75rem;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
}
.ab-tab-item:hover .ab-tab,
.ab-tab-item[data-active="true"] .ab-tab {
  color: var(--oc-fg, inherit);
}
.ab-tab-item[data-active="true"] .ab-tab {
  font-weight: 500;
}
.ab-tab-label {
  overflow: hidden;
  text-overflow: ellipsis;
  max-inline-size: 8.5rem;
}
.ab-tab-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 20px;
  min-block-size: 20px;
  inline-size: 20px;
  block-size: 20px;
  margin-inline-end: 0.15rem;
  padding: 0;
  border: 0;
  border-radius: var(--ab-small-radius);
  background: transparent;
  color: var(--oc-muted, inherit);
  cursor: pointer;
  transition: background 120ms ease-out, color 120ms ease-out, opacity 120ms ease-out;
}
@media (hover: hover) {
  .ab-tab-close {
    opacity: 0.45;
  }
  .ab-tab-item:hover .ab-tab-close,
  .ab-tab-item:focus-within .ab-tab-close,
  .ab-tab-item[data-active="true"] .ab-tab-close {
    opacity: 1;
  }
}
.ab-tab-close:hover {
  background: var(--oc-hover, rgba(128, 128, 128, 0.22));
  color: var(--oc-fg, inherit);
}
.ab-omnibox {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex: 1 1 13rem;
  min-inline-size: 0;
  block-size: var(--target-size);
  overflow: hidden;
  padding: 0 0.25rem 0 0.5rem;
  border-radius: var(--ab-control-radius);
  background: var(--oc-sdk-field-bg, var(--oc-elevated, rgba(128, 128, 128, 0.06)));
  box-shadow: inset 0 0 0 0.5px var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.26))), var(--oc-sdk-field-lift, none);
  transition: box-shadow 140ms ease-out, background 140ms ease-out;
}
.ab-omnibox:hover:not(:focus-within) {
  background-image: linear-gradient(var(--oc-hover, rgba(128, 128, 128, 0.08)), var(--oc-hover, rgba(128, 128, 128, 0.08)));
}
.ab-omnibox:focus-within {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 75%, transparent), var(--oc-sdk-field-lift, none);
}
.ab-omnibox-progress {
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  block-size: 2px;
  overflow: hidden;
  pointer-events: none;
}
.ab-omnibox-progress::after {
  content: "";
  display: block;
  inline-size: 45%;
  block-size: 100%;
  background: var(--oc-primary, #3b82f6);
  animation: ab-indeterminate 1.1s ease-in-out infinite;
}
.ab-url-icon {
  color: var(--oc-muted, inherit);
  opacity: 0.72;
  flex: 0 0 auto;
}
.ab-url-input {
  flex: 1 1 0%;
  inline-size: 0;
  min-inline-size: 0;
  min-block-size: 22px;
  block-size: 100%;
  border: 0;
  outline: none;
  box-shadow: none !important;
  background: transparent;
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  text-overflow: ellipsis;
}
.ab-url-input::placeholder {
  font-family: var(--oc-font, system-ui, sans-serif);
  color: var(--oc-muted, gray);
}
.ab-pill-group {
  display: inline-flex;
  align-items: center;
  gap: 0.18rem;
  padding-inline-start: 0.25rem;
  border-inline-start: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.22)) 75%, transparent);
  flex: 0 0 auto;
}
.ab-pill {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  min-inline-size: auto;
  min-block-size: 20px;
  block-size: 20px;
  gap: 0.22rem;
  padding: 0 0.36rem;
  border-radius: 999px;
  border: 1px solid transparent;
  background: color-mix(in srgb, var(--oc-fg, currentColor) 6%, transparent);
  color: var(--oc-muted, inherit);
  font-size: 0.69rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  transition: background 120ms ease-out, color 120ms ease-out, border-color 120ms ease-out;
}
.ab-pill:hover {
  background: color-mix(in srgb, var(--oc-fg, currentColor) 12%, transparent);
  color: var(--oc-fg, inherit);
}
.ab-pill[aria-expanded="true"] {
  background: var(--oc-selection, rgba(59, 130, 246, 0.2));
  border-color: color-mix(in srgb, var(--oc-primary, #3b82f6) 45%, transparent);
  color: var(--oc-selection-fg, var(--oc-fg, inherit));
}
.ab-pill[data-tone="error"] {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 14%, transparent);
  color: var(--oc-error-text, #ef4444);
  border-color: color-mix(in srgb, var(--oc-error, #ef4444) 36%, transparent);
}
.ab-pill[data-tone="error"]:hover {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 22%, transparent);
}
.ab-pill[data-tone="warn"] {
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 14%, transparent);
  color: var(--oc-warning-text, #f59e0b);
  border-color: color-mix(in srgb, var(--oc-warning, #f59e0b) 36%, transparent);
}
.ab-pill[data-tone="warn"]:hover {
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 22%, transparent);
}
.ab-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.28rem 0.55rem;
  border-radius: var(--ab-control-radius);
  background: color-mix(in srgb, var(--oc-info, var(--oc-primary, #3b82f6)) 11%, transparent);
  color: var(--oc-info-text, var(--oc-fg, inherit));
  font-size: 0.75rem;
}
.ab-hint-lead {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-inline-size: 0;
}
.ab-new-bar {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.38rem 0.48rem;
  border-radius: var(--ab-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.25)));
  background: var(--oc-elevated, rgba(128, 128, 128, 0.06));
}
.ab-new-fields {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: wrap;
}
.ab-inline-field {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-inline-size: 0;
}
.ab-inline-field-url {
  flex: 1 1 11rem;
}
.ab-inline-label {
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--oc-muted, inherit);
  user-select: none;
  flex: 0 0 auto;
}
.ab-inline-input {
  block-size: var(--target-size);
  padding: 0 0.48rem;
  border: 0;
  border-radius: var(--ab-control-radius);
  background: var(--oc-sdk-field-bg, var(--oc-bg, transparent));
  box-shadow: inset 0 0 0 0.5px var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.26))), var(--oc-sdk-field-lift, none);
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font-size: 0.76rem;
  min-inline-size: 6.5rem;
  inline-size: 100%;
}
.ab-inline-input-mono {
  font-family: var(--oc-mono, ui-monospace, monospace);
}
.ab-inline-input:focus {
  outline: none;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 75%, transparent), var(--oc-sdk-field-lift, none);
}
.ab-inline-err {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.73rem;
  color: var(--oc-error-text, #ef4444);
  padding: 0.15rem 0.2rem 0;
}
.ab-drawer {
  display: flex;
  flex-direction: column;
  border-radius: var(--ab-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.24)));
  background: var(--oc-elevated, rgba(128, 128, 128, 0.05));
  overflow: hidden;
}
.ab-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.25rem 0.4rem 0.25rem 0.55rem;
  border-block-end: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.2)) 80%, transparent);
  background: color-mix(in srgb, var(--oc-fg, currentColor) 3%, transparent);
}
.ab-drawer-title {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--oc-fg, inherit);
}
.ab-drawer-count {
  font-size: 0.69rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--oc-muted, inherit);
}
.ab-drawer-controls {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}
.ab-drawer-list {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
  max-block-size: 9.25rem;
  overflow-y: auto;
  padding: 0.25rem 0.3rem;
}
.ab-log-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.18rem 0.32rem;
  border-radius: var(--ab-small-radius);
  font-size: 0.74rem;
  min-inline-size: 0;
  transition: background 120ms ease-out;
}
.ab-log-row:hover {
  background: var(--oc-hover, rgba(128, 128, 128, 0.11));
}
.ab-log-empty {
  padding: 0.65rem 0.5rem;
  text-align: center;
  color: var(--oc-muted, gray);
  font-size: 0.75rem;
}
.ab-log-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 3.3rem;
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.67rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding: 0.08rem 0.32rem;
  border-radius: 4px;
  background: color-mix(in srgb, var(--oc-fg, currentColor) 8%, transparent);
  color: var(--oc-muted, inherit);
  flex: 0 0 auto;
}
.ab-log-badge[data-status="error"] {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 16%, transparent);
  color: var(--oc-error-text, #ef4444);
}
.ab-log-badge[data-status="warn"] {
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 16%, transparent);
  color: var(--oc-warning-text, #f59e0b);
}
.ab-log-badge[data-status="ok"] {
  background: color-mix(in srgb, var(--oc-success, #22c55e) 15%, transparent);
  color: var(--oc-success-text, #22c55e);
}
.ab-log-badge[data-status="running"] {
  background: color-mix(in srgb, var(--oc-info, var(--oc-primary, #3b82f6)) 16%, transparent);
  color: var(--oc-info-text, var(--oc-primary-text, #3b82f6));
}
.ab-log-main {
  flex: 1 1 auto;
  min-inline-size: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.73rem;
}
.ab-log-target {
  color: var(--oc-muted, gray);
  margin-inline-start: 0.35rem;
}
.ab-log-time {
  flex: 0 0 auto;
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.68rem;
  font-variant-numeric: tabular-nums;
  color: var(--oc-muted, gray);
}
.ab-row-attach {
  block-size: 22px;
  min-block-size: 22px;
  padding: 0 0.42rem;
  font-size: 0.71rem;
  flex: 0 0 auto;
}
@media (hover: hover) {
  .ab-row-attach {
    opacity: 0.65;
  }
  .ab-log-row:hover .ab-row-attach,
  .ab-log-row:focus-within .ab-row-attach {
    opacity: 1;
  }
}
.ab-soft-kb {
  display: none;
}
@media (pointer: coarse) {
  .ab-soft-kb {
    display: inline-flex;
  }
}
.ab-hidden-kb {
  position: fixed;
  opacity: 0;
  pointer-events: none;
  inline-size: 1px;
  block-size: 1px;
  inset-block-start: 0;
  inset-inline-start: 0;
}
@container dock (inline-size < 42rem) {
  .ab-row-top .ab-sep {
    display: none;
  }
  .ab-session-cluster {
    flex: 1 1 0%;
    min-inline-size: 0;
  }
  .ab-session-cluster .ab-select {
    inline-size: 0;
    flex: 1 1 0%;
    min-inline-size: 4.5rem;
    max-inline-size: none;
  }
  .ab-tabs {
    order: 3;
    flex: 1 0 100%;
    padding-block-start: 0.08rem;
  }
  .ab-btn-text-optional {
    display: none;
  }
  .ab-log-time {
    display: none;
  }
}
@container dock (inline-size < 34rem) {
  .ab-btn-text-narrow-hide {
    display: none;
  }
  .ab-omnibox {
    flex: 1 0 100%;
    order: -1;
  }
  .ab-row-nav .ab-sep {
    display: none;
  }
  .ab-row-nav .ab-select {
    flex: 1 1 6rem;
    min-inline-size: 5.5rem;
    max-inline-size: 9.5rem;
  }
  .ab-drawer-list {
    max-block-size: 8rem;
  }
}
`;function lr(e){let o=e.ref?`### Picked Element \`${e.ref}\` (\`<${e.tag}>\` in \`${e.session}\`)`:`### Picked Element \`<${e.tag}>\` (in \`${e.session}\`)`,r=Object.entries(e.styles).slice(0,8).map(([a,i])=>`${a}: ${i}`).join("; ");return[o,`- **Page**: ${e.title} (${e.url})`,...e.ref?[`- **agent-browser ref**: \`${e.ref}\``]:[],`- **Selector**: \`${e.selector}\``,...e.role?[`- **Role**: \`${e.role}\``]:[],...e.accessibleName?[`- **Accessible Name**: ${JSON.stringify(e.accessibleName)}`]:[],`- **Bounds**: \`${e.bounds.width}×${e.bounds.height}\` at \`(${e.bounds.x}, ${e.bounds.y})\``,...e.textSnippet?[`- **Text**: ${JSON.stringify(e.textSnippet)}`]:[],...r?[`- **Styles**: \`${r}\``]:[]].join(`
`)}var C=Eo(),Co=document.querySelector("#root"),Gn=document.createElement("style");Gn.textContent=cr;document.head.appendChild(Gn);var u={sessions:[],activeSession:null,sessionPinned:!1,mode:"viewport",viewportPreset:"fit",customViewport:{width:1280,height:800},viewerScale:1,selectCompatibility:!1,harRecording:!1,lastHarPath:null,dashboardUrl:"http://localhost:4848",dashboardRunning:!1,controller:"none",viewGeneration:1,recentActivity:[],recentConsole:[]},Lt="dark",Y="none",Xe=!1,_e=!1,me=null,oe=!1,Le=!1,No=null,nt=!1,Ut=0,Pn=0,Mo=!1;async function de(e,o,r){let a=await C.serviceRequest({method:e,path:o,...r!==void 0?{body:JSON.stringify(r)}:{}}),i=a.body?JSON.parse(a.body):{};if(a.status>=400)throw Error(i.message||`Request ${o} failed (${a.status})`);return i}function Pt(){if(!u.activeSession)return u.sessions[0]??null;return u.sessions.find((e)=>e.session===u.activeSession)??u.sessions[0]??null}function Hn(){let e=Math.round(window.devicePixelRatio||1);if(e>=3)return 3;if(e===2)return 2;return 1}async function Io(){let e=Hn();if(e===Ut)return;Ut=e;try{u=await de("POST","/api/viewport",{viewerScale:e,colorScheme:Lt}),y()}catch{}}var ie,be,Se,Qe,Ye,Ue,ce,pe,qe,he,ae,Pe,Me,Be,Ie,Ne,ge,It,rt,V,fe,Nt,le,st,Mt,Ae,xe,we,Oe,$e,Te,De,Ge;function dr(){let e=document.createElement("div");e.className="ab-row ab-row-top";let o=document.createElement("div");o.className="ab-session-cluster",ie=document.createElement("select"),ie.className="ab-select",ie.setAttribute("aria-label","Active agent-browser session"),ie.addEventListener("change",()=>{let s=ie.value;if(!s)return;de("POST","/api/session/select",{session:s}).then((T)=>{u=T,y()}).catch((T)=>{C.toast({kind:"error",message:T instanceof Error?T.message:String(T)})})}),be=document.createElement("button"),be.type="button",be.className="ab-btn ab-btn-ghost ab-icon-btn",be.setAttribute("aria-label","Pin current session (disable auto-follow on browser.open)"),be.title="Pin session so browser.open does not switch away",be.appendChild(v("pin",14)),be.addEventListener("click",()=>{de("POST","/api/session/pin",{pinned:!u.sessionPinned}).then((s)=>{u=s,y()}).catch((s)=>{C.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}),Se=document.createElement("button"),Se.type="button",Se.className="ab-btn ab-btn-ghost",Se.setAttribute("aria-label","Copy agent-browser --session flag"),Qe=document.createElement("span"),Qe.style.display="inline-flex",Qe.appendChild(v("terminal",13));let r=document.createElement("span");r.className="ab-btn-text-narrow-hide",r.textContent="CLI",Se.append(Qe,r),Ye=document.createElement("span"),Ye.className="ab-sr-only",Ye.setAttribute("role","status"),Se.addEventListener("click",()=>{let s=Pt();if(!s)return;let T=`agent-browser --session ${s.session}`;C.writeClipboard(T).then(()=>(Qe.replaceChildren(v("check",13)),ko(Se,Ye,!0,()=>{Qe.replaceChildren(v("terminal",13))}),C.toast({kind:"success",message:`Copied: ${T}`}))).catch((M)=>{ko(Se,Ye,!1),C.toast({kind:"error",message:M instanceof Error?M.message:String(M)})})}),ce=document.createElement("button"),ce.type="button",ce.className="ab-btn",ce.setAttribute("aria-label","Start new browser session");let a=document.createElement("span");a.className="ab-btn-text-optional",a.textContent="Session",ce.append(v("plusSquare",13),a),ce.addEventListener("click",()=>{if(oe)return;if(_e=!_e,me=null,_e){if(he.value=Ro(u.sessions.map((s)=>s.session)),!ae.value.trim())ae.value="https://example.com"}if(y(),_e)ae.focus(),ae.select()}),o.append(ie,ce,be,Se,Ye);let i=document.createElement("span");i.className="ab-sep",i.setAttribute("aria-hidden","true"),Ue=document.createElement("div"),Ue.className="ab-tabs",Ue.setAttribute("role","tablist"),Ue.setAttribute("aria-label","Browser tabs"),pe=document.createElement("button"),pe.type="button",pe.className="ab-btn",pe.setAttribute("aria-label","Open full agent-browser dashboard on port 4848"),pe.addEventListener("click",()=>{de("POST","/api/dashboard/start",{}).then(async(s)=>{if(!s.running){await C.toast({kind:"error",message:s.error||"Could not start :4848 dashboard"});return}await C.openUrl(s.url)}).catch((s)=>{C.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}),e.append(o,i,Ue,pe),qe=document.createElement("div"),qe.className="ab-new-bar",qe.hidden=!0;let S=document.createElement("div");S.className="ab-new-fields";let x=document.createElement("label");x.className="ab-inline-field";let _=document.createElement("span");_.className="ab-inline-label",_.textContent="Name",he=document.createElement("input"),he.className="ab-inline-input ab-inline-input-mono",he.placeholder="default",he.value="default",he.setAttribute("aria-label","New session name"),x.append(_,he);let b=document.createElement("label");b.className="ab-inline-field ab-inline-field-url";let f=document.createElement("span");f.className="ab-inline-label",f.textContent="URL",ae=document.createElement("input"),ae.className="ab-inline-input ab-inline-input-mono",ae.placeholder="https://example.com",ae.value="https://example.com",ae.setAttribute("aria-label","Initial URL"),b.append(f,ae),Me=document.createElement("button"),Me.type="button",Me.className="ab-btn",Me.dataset.tone="active",Me.textContent="Launch",Be=document.createElement("button"),Be.type="button",Be.className="ab-btn ab-btn-ghost",Be.textContent="Cancel",Be.addEventListener("click",()=>{if(oe)return;_e=!1,me=null,y(),ce.focus()}),Pe=document.createElement("div"),Pe.className="ab-inline-err",Pe.setAttribute("role","alert"),Pe.hidden=!0;let R=()=>{if(oe)return;let s=he.value.trim()||Ro(u.sessions.map((M)=>M.session)),T=ae.value.trim()||"https://example.com";oe=!0,me=null,y(),de("POST","/api/session/create",{session:s,url:T}).then((M)=>{u=M,_e=!1,me=null}).catch((M)=>{let ue=M instanceof Error?M.message:String(M);me=ue,C.toast({kind:"error",message:ue})}).finally(()=>{oe=!1,y()})};Me.addEventListener("click",R);for(let s of[he,ae])s.addEventListener("input",()=>{if(me)me=null,y()}),s.addEventListener("keydown",(T)=>{if(T.key==="Enter"&&!T.isComposing)T.preventDefault(),R();else if(T.key==="Escape"&&!oe)T.preventDefault(),_e=!1,me=null,y(),ce.focus()});S.append(x,b,Me,Be),qe.append(S,Pe);let k=document.createElement("div");k.className="ab-row ab-row-nav";let I=document.createElement("div");I.className="ab-group",Ie=document.createElement("button"),Ie.type="button",Ie.className="ab-btn ab-btn-ghost ab-icon-btn",Ie.setAttribute("aria-label","Back"),Ie.title="Back",Ie.appendChild(v("arrowLeft",14)),Ie.addEventListener("click",()=>void Fe("back")),Ne=document.createElement("button"),Ne.type="button",Ne.className="ab-btn ab-btn-ghost ab-icon-btn",Ne.setAttribute("aria-label","Forward"),Ne.title="Forward",Ne.appendChild(v("arrowRight",14)),Ne.addEventListener("click",()=>void Fe("forward")),ge=document.createElement("button"),ge.type="button",ge.className="ab-btn ab-btn-ghost ab-icon-btn",ge.setAttribute("aria-label","Reload page"),ge.title="Reload page",ge.appendChild(v("reload",14)),ge.addEventListener("click",()=>void Fe("reload")),I.append(Ie,Ne,ge),It=document.createElement("div"),It.className="ab-omnibox";let F=v("globe",13,"ab-svg-icon ab-url-icon");V=document.createElement("input"),V.type="text",V.className="ab-url-input",V.placeholder="Enter URL to open in agent-browser…",V.setAttribute("aria-label","Page URL"),V.setAttribute("spellcheck","false"),V.setAttribute("autocomplete","off"),V.addEventListener("focus",()=>{nt=!0,V.select()}),V.addEventListener("blur",()=>{nt=!1,y()}),V.addEventListener("keydown",(s)=>{if(s.key==="Enter"&&!s.isComposing){s.preventDefault();let T=V.value.trim();if(!T)return;nt=!1,V.blur(),Fe("navigate",{url:T})}else if(s.key==="Escape")nt=!1,V.blur()});let O=document.createElement("div");O.className="ab-pill-group",fe=document.createElement("button"),fe.type="button",fe.className="ab-pill",fe.setAttribute("aria-label","Toggle live command activity feed"),fe.title="Toggle live command activity",Nt=document.createElement("span"),Nt.textContent="0",fe.append(v("activity",12),Nt),fe.addEventListener("click",()=>{Y=Y==="activity"?"none":"activity",y()}),le=document.createElement("button"),le.type="button",le.className="ab-pill",le.setAttribute("aria-label","Toggle console and page errors drawer"),le.title="Toggle console and page errors",st=document.createElement("span"),st.style.display="inline-flex",st.appendChild(v("warning",12)),Mt=document.createElement("span"),Mt.textContent="0",le.append(st,Mt),le.addEventListener("click",()=>{Y=Y==="console"?"none":"console",y()}),O.append(fe,le),rt=document.createElement("div"),rt.className="ab-omnibox-progress",rt.hidden=!0,It.append(F,V,O,rt);let K=document.createElement("div");K.className="ab-group",Ae=document.createElement("button"),Ae.type="button",Ae.className="ab-btn",Ae.setAttribute("aria-label","Pick element on page and attach @eN ref to chat"),Ae.title="Pick element and attach @eN ref to chat";let A=document.createElement("span");A.className="ab-btn-text-optional",A.textContent="Pick @ref",Ae.append(v("crosshair",13),A),Ae.addEventListener("click",()=>{let s=u.mode==="pick"?"viewport":"pick";wt(s)}),xe=document.createElement("button"),xe.type="button",xe.className="ab-btn",xe.setAttribute("aria-label","Toggle Chrome DevTools inspector");let z=document.createElement("span");z.className="ab-btn-text-optional",z.textContent="DevTools",xe.append(v("code",13),z),xe.addEventListener("click",()=>{let s=u.mode==="devtools"?"viewport":"devtools";wt(s)}),K.append(Ae,xe);let j=document.createElement("span");j.className="ab-sep",j.setAttribute("aria-hidden","true"),we=document.createElement("select"),we.className="ab-select",we.setAttribute("aria-label","Viewport size preset");for(let[s,T]of[["fit","Fit panel"],["mobile","Mobile 390×844"],["tablet","Tablet 768×1024"],["desktop","Desktop 1280×800"]]){let M=document.createElement("option");M.value=s,M.textContent=T,we.appendChild(M)}we.addEventListener("change",()=>{let s=we.value;de("POST","/api/viewport",{preset:s,viewerScale:Hn(),colorScheme:Lt}).then((T)=>{u=T,y()}).catch((T)=>{C.toast({kind:"error",message:T instanceof Error?T.message:String(T)})})}),Oe=document.createElement("button"),Oe.type="button",Oe.className="ab-btn ab-btn-ghost",Oe.title="Render native <select> popups in-page (base-select)",Oe.setAttribute("aria-label","Toggle in-page native select rendering");let W=document.createElement("span");W.className="ab-btn-text-optional",W.textContent="Selects",Oe.append(v("listBox",13),W),Oe.addEventListener("click",()=>{de("POST","/api/viewport",{selectCompatibility:!u.selectCompatibility}).then((s)=>{u=s,y()}).catch((s)=>{C.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}),$e=document.createElement("button"),$e.type="button",$e.className="ab-btn ab-btn-ghost ab-icon-btn ab-soft-kb",$e.setAttribute("aria-label","Open touch keyboard"),$e.appendChild(v("keyboard",14)),Te=document.createElement("textarea"),Te.className="ab-hidden-kb",Te.setAttribute("aria-hidden","true"),Te.tabIndex=-1;let L="";$e.addEventListener("click",()=>{L="",Te.value="",Te.focus()}),Te.addEventListener("input",()=>{let s=Te.value;if(s.endsWith(`
`)){let Re=s.slice(0,-1),ne=Dn(L,Re),E=L.length-ne,l=Re.slice(ne);L="",Te.value="",de("POST","/api/type",{backspaces:E,text:l,enter:!0});return}let T=Dn(L,s),M=L.length-T,ue=s.slice(T);L=s,de("POST","/api/type",{backspaces:M,text:ue,enter:!1})}),k.append(I,It,K,j,we,Oe,$e,Te),De=document.createElement("div"),De.className="ab-hint",De.hidden=!0,Ge=document.createElement("div"),Ge.className="ab-drawer",Ge.hidden=!0,Co.append(e,qe,k,De,Ge),document.addEventListener("keydown",(s)=>{if((s.metaKey||s.ctrlKey)&&s.key.toLowerCase()==="l"){s.preventDefault(),V.focus(),V.select();return}if(s.key==="Escape"&&!s.defaultPrevented){if(Y!=="none"){let T=Y==="activity"?fe:le;Y="none",y(),T.focus()}else if(u.mode==="pick")wt("viewport");else if(_e&&!oe)_e=!1,me=null,y(),ce.focus()}}),new ResizeObserver(()=>{let s=Math.max(48,Math.min(440,Math.ceil(Co.getBoundingClientRect().height)));if(Math.abs(s-Pn)>=2)Pn=s,C.setHeight(s).catch(()=>{})}).observe(Co)}function Dn(e,o){let r=Math.min(e.length,o.length),a=0;while(a<r&&e[a]===o[a])a+=1;return a}async function Fe(e,o={}){let r=e==="navigate"?o.url:void 0,a=!1;if(r||e==="reload"||e==="back"||e==="forward"){if(r)No=r;Le=!0,y()}try{u=await de("POST","/api/nav",{op:e,...o})}catch(i){a=!0,await C.toast({kind:"error",message:i instanceof Error?i.message:String(i)})}finally{if(Le=!1,No=null,y(),a&&r)V.value=r}}async function wt(e){try{u=await de("POST","/api/mode",{mode:e,colorScheme:Lt}),y()}catch(o){await C.toast({kind:"error",message:o instanceof Error?o.message:String(o)})}}function pr(e){let o=[`### agent-browser Command (\`${e.session}\`)`,`- **Action**: \`${e.action}\``,`- **Params**: \`${JSON.stringify(e.params)}\``,`- **Status**: **${e.status.toUpperCase()}**${e.durationMs!==null?` (${e.durationMs}ms)`:""}`,...e.dataPreview?[`- **Result**: \`${e.dataPreview}\``]:[]].join(`
`),r=Pt();C.attach({providerId:"agent-browser",id:`act-${e.id}`,title:`${e.action} (${e.status})`,url:r?.url||"http://localhost:4848",text:o}).then(()=>C.toast({kind:"success",message:`Attached ${e.action} to composer`})).catch((a)=>{C.toast({kind:"error",message:a instanceof Error?a.message:String(a)})})}function ur(e){let o=Pt(),r=vo(e),a=[`### Browser ${e.kind==="page_error"?"Uncaught Exception":`Console ${e.level.toUpperCase()}`} (\`${e.session}\`)`,`- **Page**: ${o?.url||"about:blank"}`,...e.line!==null?[`- **Line**: ${e.line}${e.column!==null?`:${e.column}`:""}`]:[],"```text",r,"```"].join(`
`);C.attach({providerId:"agent-browser",id:`con-${e.seq}`,title:`[${e.level.toUpperCase()}] ${e.text.slice(0,48)}`,url:o?.url||"http://localhost:4848",text:a}).then(()=>C.toast({kind:"success",message:"Attached console event to composer"})).catch((i)=>{C.toast({kind:"error",message:i instanceof Error?i.message:String(i)})})}function y(){if(!Mo)return;let e=Pt(),o=Boolean(e);if(ie.innerHTML="",u.sessions.length===0){let _=document.createElement("option");_.value="",_.textContent="No session",ie.appendChild(_),ie.disabled=!0,ie.title="No active agent-browser session"}else{ie.disabled=!1;for(let _ of u.sessions){let b=document.createElement("option");b.value=_.session;let f=_.session.startsWith("oc-")?"chat":"panel";b.textContent=`${_.session} · ${f} (${_.engine})`,b.selected=_.session===e?.session,ie.appendChild(b)}ie.title=e?`${e.session} (${e.session.startsWith("oc-")?"openchamber_web chat session":"panel/CLI session"})`:"Active agent-browser session"}if(be.disabled=!o,be.setAttribute("aria-pressed",u.sessionPinned?"true":"false"),be.title=u.sessionPinned?"Pinned: browser.open will not switch away from this session":"Pin current session (prevent auto-follow on browser.open)",Se.disabled=!o,Se.title=e?`Copy: agent-browser --session ${e.session}`:"No active session to copy",ce.disabled=oe,ce.dataset.tone=!o||_e?"active":"",qe.hidden=!_e,he.disabled=oe,ae.disabled=oe,Me.disabled=oe,Me.textContent=oe?"Launching…":"Launch",Be.disabled=oe,me)Pe.hidden=!1,Pe.replaceChildren(v("error",13),document.createTextNode(me));else Pe.hidden=!0;if(Ue.innerHTML="",Ue.hidden=!o,e){let _=e.tabs.length>0?e.tabs:[{tabId:"t1",title:e.title||"Tab 1",url:e.url,type:"page",active:!0}];for(let f of _){let R=document.createElement("div");R.className="ab-tab-item",R.dataset.active=f.active?"true":"false";let k=document.createElement("button");k.type="button",k.className="ab-tab",k.setAttribute("role","tab"),k.setAttribute("aria-selected",f.active?"true":"false"),k.dataset.active=f.active?"true":"false",k.title=`${f.title||f.url||f.tabId}`,k.addEventListener("click",()=>{if(!f.active)Fe("tab_switch",{tabId:f.tabId})});let I=document.createElement("span");if(I.className="ab-tab-label",I.textContent=f.title||f.url||f.tabId,k.appendChild(I),R.appendChild(k),_.length>1){let F=document.createElement("button");F.type="button",F.className="ab-tab-close",F.setAttribute("aria-label",`Close ${f.title||f.tabId}`),F.title=`Close ${f.title||f.tabId}`,F.appendChild(v("close",11)),F.addEventListener("click",()=>{Fe("tab_close",{tabId:f.tabId})}),R.appendChild(F)}Ue.appendChild(R)}let b=document.createElement("button");b.type="button",b.className="ab-btn ab-btn-ghost ab-icon-btn",b.setAttribute("aria-label","New tab"),b.title="Open new tab",b.appendChild(v("plus",14)),b.addEventListener("click",()=>void Fe("tab_new",{url:"about:blank"})),Ue.appendChild(b)}if(pe.replaceChildren(),u.dashboardRunning){let _=document.createElement("span");_.className="ab-live-dot",_.setAttribute("aria-hidden","true");let b=document.createElement("span");b.textContent=":4848",pe.append(_,b),pe.title="Standalone agent-browser dashboard is running on :4848"}else{let _=document.createElement("span");_.textContent=":4848",pe.append(_,v("externalLink",12)),pe.title="Start and open standalone agent-browser dashboard (:4848)"}if(pe.dataset.tone=u.dashboardRunning?"active":"",Ie.disabled=!o||Le,Ne.disabled=!o||Le,ge.disabled=!o||Le,ge.classList.toggle("ab-spinning",Le),rt.hidden=!Le,V.disabled=Le||oe,V.placeholder=o?"Enter URL or path…":"Enter URL to launch a browser session…",!nt)V.value=No??e?.url??"";let r=e?.commandCount??u.recentActivity.length;Nt.textContent=String(r),fe.setAttribute("aria-expanded",Y==="activity"?"true":"false");let a=e?.errorCount??0,i=e?.warningCount??0,S=a+i;st.replaceChildren(v(a>0?"error":"warning",12)),Mt.textContent=String(S),le.dataset.tone=a>0?"error":i>0?"warn":"",le.setAttribute("aria-expanded",Y==="console"?"true":"false"),Ae.disabled=!o,Ae.setAttribute("aria-pressed",u.mode==="pick"?"true":"false");let x=Boolean(e?.canInspectDevTools);if(xe.disabled=!x,xe.title=x?"Inspect live tab with bundled Chrome DevTools":"Chrome DevTools requires an active local Chrome session",xe.setAttribute("aria-pressed",u.mode==="devtools"?"true":"false"),we.value=u.viewportPreset,we.disabled=!o,Oe.disabled=!o,Oe.setAttribute("aria-pressed",u.selectCompatibility?"true":"false"),u.mode==="pick"){De.hidden=!1,De.replaceChildren();let _=document.createElement("span");_.className="ab-hint-lead";let b=document.createElement("span");b.textContent="Pick mode — hover any element to preview its @eN ref, then click to attach it to chat.";let f=document.createElement("kbd");f.className="ab-kbd",f.textContent="Esc",_.append(v("crosshair",14),b,f);let R=document.createElement("button");R.type="button",R.className="ab-btn",R.textContent="Cancel (Esc)",R.addEventListener("click",()=>void wt("viewport")),De.append(_,R)}else De.hidden=!0;if(Y==="none")Ge.hidden=!0;else{Ge.hidden=!1,Ge.replaceChildren();let _=document.createElement("div");_.className="ab-drawer-head";let b=document.createElement("div");b.className="ab-drawer-title";let f=document.createElement("div");f.className="ab-drawer-controls";let R=document.createElement("div");if(R.className="ab-drawer-list",Y==="activity"){let I=[...u.recentActivity].reverse().slice(0,25),F=document.createElement("span");if(F.className="ab-drawer-count",F.textContent=`${I.length}`,b.append(v("activity",13),document.createTextNode("Command Activity"),F),I.length===0){let O=document.createElement("div");O.className="ab-log-empty",O.textContent="No agent-browser commands recorded yet in this session.",R.appendChild(O)}else for(let O of I){let K=document.createElement("div");K.className="ab-log-row";let A=document.createElement("span");A.className="ab-log-badge",A.dataset.status=O.status,A.textContent=O.status==="running"?"RUN":O.durationMs!==null?`${O.durationMs}ms`:O.status.toUpperCase();let z=document.createElement("span");z.className="ab-log-main";let j=Mn(O.params.selector??O.params.url??O.params.key);if(z.textContent=O.action,j){let q=document.createElement("span");q.className="ab-log-target",q.textContent=j,z.appendChild(q)}z.title=JSON.stringify(O.params);let W=document.createElement("span");W.className="ab-log-time",W.textContent=yo(O.finishedAt??O.startedAt);let L=document.createElement("button");L.type="button",L.className="ab-btn ab-btn-ghost ab-row-attach",L.append(v("attach",11),document.createTextNode("Attach")),L.addEventListener("click",()=>pr(O)),K.append(A,z,W,L),R.appendChild(K)}}else{let I=[...u.recentConsole].reverse(),O=(Xe?I.filter((A)=>A.level==="error"||A.kind==="page_error"):I).slice(0,25),K=document.createElement("span");if(K.className="ab-drawer-count",K.textContent=Xe?`${O.length} of ${I.length}`:`${I.length}`,b.append(v(a>0?"error":"warning",13),document.createTextNode("Console & Errors"),K),I.length>0&&a>0&&a<I.length){let A=document.createElement("button");A.type="button",A.className="ab-btn ab-btn-ghost ab-row-attach",A.setAttribute("aria-pressed",Xe?"true":"false"),A.textContent=Xe?"Show all":"Errors only",A.addEventListener("click",()=>{Xe=!Xe,y()}),f.appendChild(A)}if(O.length===0){let A=document.createElement("div");A.className="ab-log-empty",A.textContent=Xe?"No console errors in this session.":"No console messages or page errors recorded.",R.appendChild(A)}else for(let A of O){let z=document.createElement("div");z.className="ab-log-row";let j=document.createElement("span");j.className="ab-log-badge",j.dataset.status=A.level==="error"||A.kind==="page_error"?"error":A.level==="warn"?"warn":"neutral",j.textContent=A.kind==="page_error"?"ERR":A.level.toUpperCase();let W=vo(A),L=document.createElement("span");L.className="ab-log-main",L.textContent=W,L.title=W;let q=document.createElement("span");q.className="ab-log-time",q.textContent=yo(A.timestamp);let s=document.createElement("button");s.type="button",s.className="ab-btn ab-btn-ghost ab-row-attach",s.append(v("attach",11),document.createTextNode("Attach")),s.addEventListener("click",()=>ur(A)),z.append(j,L,q,s),R.appendChild(z)}}let k=document.createElement("button");k.type="button",k.className="ab-btn ab-btn-ghost ab-icon-btn ab-row-attach",k.setAttribute("aria-label","Close drawer"),k.title="Close (Esc)",k.appendChild(v("close",12)),k.addEventListener("click",()=>{let I=Y==="activity"?fe:le;Y="none",y(),I.focus()}),f.appendChild(k),_.append(b,f),Ge.append(_,R)}}C.onReady((e)=>{if(_o(e,document.documentElement),Lt=e.theme.mode,!Mo)Mo=!0,dr(),de("GET","/api/state").then((o)=>{u=o,y(),Io()}).catch(()=>{y()}),matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change",()=>{Ut=0,Io()});else Ut=0,Io(),y()});C.onServiceEvent((e)=>{if(e.topic==="state"&&e.data&&typeof e.data==="object"){u=e.data,y();return}if(e.topic==="activity"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===(u.activeSession??u.sessions[0]?.session)){let r=u.recentActivity.findIndex((i)=>i.id===o.id),a=r>=0?u.recentActivity.map((i,S)=>S===r?o:i):[...u.recentActivity.slice(-39),o];if(u={...u,recentActivity:a},Y==="activity")y()}return}if(e.topic==="console"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===(u.activeSession??u.sessions[0]?.session)){if(u={...u,recentConsole:[...u.recentConsole.slice(-39),o]},Y==="console")y()}return}if(e.topic==="element-picked"&&e.data&&typeof e.data==="object"){let o=e.data,r=o.ref?`${o.ref} <${o.tag}>${o.accessibleName?` "${o.accessibleName.slice(0,24)}"`:""}`:`<${o.tag}> ${o.selector.slice(0,28)}`;C.attach({providerId:"agent-browser",id:`pick-${Date.now()}`,title:r,url:o.url||"http://localhost:4848",text:lr(o)}).then(()=>C.toast({kind:"success",message:`Attached ${r} to chat composer`})).catch((a)=>{C.toast({kind:"error",message:a instanceof Error?a.message:String(a)})})}});})();
