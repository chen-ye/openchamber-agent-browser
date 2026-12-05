(()=>{var k="openchamber.sdk",C=1;var Qt=`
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
`;function Yt(e){let n=e.documentElement;if(n.hasAttribute("data-oc-scrollbar-activity"))return;n.setAttribute("data-oc-scrollbar-activity","");let t=new WeakMap;e.addEventListener("scroll",(s)=>{let o=s.target===e?n:s.target;if(!(o instanceof Element))return;if(!o.hasAttribute("data-oc-scrolling"))o.setAttribute("data-oc-scrolling","");let i=t.get(o);if(i!==void 0)clearTimeout(i);t.set(o,setTimeout(()=>{t.delete(o),o.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Sr=`(${Yt.toString()})(document);`;var Zt=128,eo=65536;var ht=128;var gt=65536;var mn=/^[a-z][a-z0-9-]{0,39}$/;var pn=(e)=>Object(e)===e&&!Array.isArray(e),to=(e,n)=>Object.keys(e).every((t)=>n.includes(t)),un=(e)=>String(e)===e&&e.length>=1&&e.length<=60,En=(e)=>String(e)===e&&e.length>=1&&e.length<=80,_n=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let n=new Set;for(let t of e){if(!pn(t)||!mn.test(t.id)||!un(t.label))return!1;if(t.disabled!==void 0&&t.disabled!==!0&&t.disabled!==!1)return!1;if(n.has(t.id))return!1;if(n.add(t.id),t.kind==="button"){if(!to(t,["kind","id","label","disabled"]))return!1;continue}if(t.kind!=="select"||!to(t,["kind","id","label","value","options","disabled"]))return!1;if(!En(t.value)||!Array.isArray(t.options)||t.options.length<1||t.options.length>16)return!1;let s=new Set;for(let o of t.options){if(!pn(o)||!to(o,["value","label"])||!En(o.value)||!un(o.label)||s.has(o.value))return!1;s.add(o.value)}if(!s.has(t.value))return!1}return!0};var Sn=["{id}","{segment}","{segments+}"];var Jr=new Set(Sn);var fn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Qr=new Set(fn);var Ot=20000000,At=256;var oo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Tn=(e,n)=>{if(e.path!==n.path||e.readOnly!==n.readOnly)return!1;if(e.encoding==="text"||n.encoding==="text")return e.encoding==="text"&&n.encoding==="text"&&e.content===n.content;if(e.bytes.byteLength!==n.bytes.byteLength)return!1;for(let t=0;t<e.bytes.byteLength;t+=1)if(e.bytes[t]!==n.bytes[t])return!1;return!0};var bn=/^[A-Za-z0-9_-]{1,80}$/;var hn=["left","right","top","bottom"];var gn=(e,n=0,t={remaining:16000})=>{if(--t.remaining<0||n>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let o of s)if(!gn(o,n+1,t))return!1;return!0},no=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((n)=>/^(0|[1-9]\d*)$/.test(n)&&Number(n)<e.length)&&e.every(no);if(Object(e)===e){let n=Object.getPrototypeOf(e);return(n===null||n===Object.prototype)&&Object.values(e).every(no)}return String(e)===e||Number.isFinite(e)},ro=(e)=>{try{if(String(e.id)!==e.id||!bn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!hn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!gn(e.data)||!no(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var ao=2000;var An=["file","directory","other","missing"],io=(e)=>Boolean(e&&"sessionId"in e),co=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var xn=/^[0-9a-f]{7,64}$/i,lo=(e)=>xn.test(e),xt=500,Rt=32000,Rn=16000,yn=128,vn=200,kn=2000,Cn=16000,In=80,Nn=200,Un=16000;var wn=2000;var po=20000,yt=1024,vt=2000000;var kt=64000,Ct=8000,uo=4000;var Eo=960000;var Mn=999,Ln=1e4,et=500,Pn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Dn=["stopped","starting","ready","failed"],Tr=new Set(Pn),Gn=(e)=>Tr.has(e),Hn=(e)=>e&&Gn(e)?e:"HOST_REJECTED",Ve=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Ve);if(Object(e)===e)return Object.values(e).every(Ve);return!1},Vn=(e)=>Ve(e)&&JSON.stringify(e).length<=Un,On=(e)=>e?.trim().slice(0,Nn)??"",$e=(e)=>{let n=e.id.trim().slice(0,yn),t=e.title.trim().slice(0,vn),s=e.url.trim().slice(0,kn),o=e.text?.trim().slice(0,Cn),i=e.author?.trim().slice(0,In),c=e.kind==="pull"?"pull":"issue",p={providerId:e.providerId.trim(),id:n,title:t||n,url:s,kind:c};if(o)p.text=o;if(i)p.author=i;if(c==="pull"){let u=On(e.branches?.head),E=On(e.branches?.base);if(u&&E)p.branches={head:u,base:E}}if(Vn(e.data))p.data=e.data;return p},mo=(e)=>{let n=$e(e);if(e.projectId)n.projectId=e.projectId;if(e.navigation)n.navigation=e.navigation;if(e.worktree)n.worktree=e.worktree;return n},_o=(e)=>{let n={text:e.text.trim().slice(0,Rn)};if(e.send)n.send=!0;return n},So=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Mn,Math.max(0,Math.round(e)))},fo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Ln,Math.max(0,Math.ceil(e)))};var Xe=(e)=>e.length>0&&e.length<=yt&&!e.includes("\x00")&&!e.includes("\\");var It=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>wn)return!1;return!e.split("/").some((t)=>t==="."||t==="..")},br=new Set(Dn),To=(e)=>Boolean(e&&"status"in e&&br.has(String(e.status))&&!("body"in e)),Nt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),bo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ho=(e)=>Boolean(e&&"written"in e&&e.written===!0),go=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),hr=new Set(An),Oo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&hr.has(String(e.kind))&&Number.isFinite(e.size)),Ao=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),gr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),Or=(e)=>Object(e)===e?e:null,so=(e)=>String(e)===e&&e.length>0,Ar=(e)=>{if(!so(e.id))return null;if(e.ok===!0){let n={channel:k,v:C,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)n.payload=e.payload;return n}if(e.ok===!1&&so(e.error))return{channel:k,v:C,type:"result",id:e.id,ok:!1,error:e.error,code:Hn(so(e.code)?e.code:void 0)};return null},xo=(e)=>{let n=Or(e);if(!n||n.channel!==k||n.v!==C)return null;if(n.type==="result")return Ar(n);if(!gr.has(String(n.type))||Object(n.payload)!==n.payload)return null;return n};var $n=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),xr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class T extends Error{code;constructor(e,n){super(n);this.name="HostRequestError",this.code=e}}var Xn=()=>Promise.reject(new T("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ut=()=>Promise.reject(new T("BAD_PATH",`File path must be 1 to ${yt} characters without NUL or backslash.`)),wt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new T("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},O=(e)=>(e.value+=1,`oc-${e.value}`),Ro=(e={})=>{let n=e.target??("window"in globalThis?window:null);if(!n)throw new T("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let t=e.acceptSource??((r)=>r===n.parent),s=e.requestTimeoutMs??po,o=new Set,i=new Set,c=new Set,p=new Set,u=new Set,E=new Set,_=new Set,y=new Set,x=new Set,h=new Set,b=new Set,g=new Set,R=[],Q=null,U=null,v=new Set,w=new Set,X=null,j=null,W=!1,Y=new Map,ne=new Map,Z=new Map,D=!1,l={value:0},d=null,re=null,he=!1,ge=!1,St=null,Qe=(r)=>{if(!r)return null;return{sessionId:r.id,phase:r.busy?"started":"completed"}},se=(r)=>{n.parent.postMessage(r,"*")},Ye=()=>{if(D||n.parent===n||g.size===0||d?.features?.lateGenerateResults!==!0)return;se({channel:k,v:C,type:"generate-late-listen"})},M=(r,a)=>{for(let S of r)try{S(a)}catch(f){console.error(f)}},Oe=(r)=>{if(!(r instanceof MessageEvent))return;if(!t(r.source))return;let a=xo(r.data);if(!a)return;if(a.type==="workspace"){let f=ne.get(a.payload.subscriptionId);if(f)M([f],a.payload.snapshot);return}if(a.type==="shells"){let f=Z.get(a.payload.subscriptionId);if(f)M([f],a.payload.snapshot);return}if(a.type==="ready"){if(d=a.payload,re=Qe(a.payload.session),M(o,a.payload),M(i,a.payload.directory),M(c,a.payload.session),re)M(p,re);if(M(u,a.payload.connection),M(E,a.payload.settings),M(_,a.payload.item),a.payload.block)M(y,a.payload.block);Ye();return}if(a.type==="service-event"){M(x,a.payload);return}if(a.type==="generate-late"){if(g.size===0)R.push(a.payload);else M(g,a.payload);return}if(a.type==="directory"){if(d)d={...d,directory:a.payload.directory};M(i,a.payload.directory);return}if(a.type==="session"){if(d)d={...d,session:a.payload.session};if(!a.payload.session)re=null;else if(re?.sessionId!==a.payload.session.id)re=Qe(a.payload.session);M(c,a.payload.session);return}if(a.type==="session-lifecycle"){re=a.payload,M(p,a.payload);return}if(a.type==="connection"){if(d)d={...d,connection:a.payload.connection};M(u,a.payload.connection);return}if(a.type==="settings"){if(d)d={...d,settings:a.payload.settings};M(E,a.payload.settings);return}if(a.type==="item"){if(d)d={...d,item:a.payload.item};M(_,a.payload.item);return}if(a.type==="status-control-event"){M(h,a.payload);return}if(a.type==="popover-closed"){M(b,a.payload);return}if(a.type==="action"){let f=(P)=>{if(!D)se({channel:k,v:C,type:"action-result",id:a.id,payload:P})},H=U;if(!H){f({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>H(a.payload)).then(()=>f({ok:!0}),(P)=>{let q=(P instanceof Error?P.message:String(P)).trim();f({ok:!1,error:(q||"Action failed.").slice(0,et)})});return}if(a.type==="file-open"){let f=a.payload;if(j&&Tn(j,f))return;j=f,M(v,a.payload);return}if(a.type==="file-saved"){M(w,a.payload.version);return}if(a.type==="file-snapshot"){let f=(q)=>{if(!D)se({channel:k,v:C,type:"file-snapshot-result",id:a.id,payload:q})},H=(q)=>f({error:(q.trim()||"Could not read the edited file.").slice(0,et)}),P=X;if(!P){H("This extension does not edit files.");return}Promise.resolve().then(()=>P(a.payload.purpose)).then((q)=>{if(oo(q)>Ot){H(`The file is over ${Ot} ${"bytes"in q?"bytes":"characters"}.`);return}if(q.version.length>At){H(`The snapshot version is over ${At} characters.`);return}f({snapshot:"bytes"in q?{bytes:q.bytes,version:q.version}:{content:q.content,version:q.version}})},(q)=>H(q instanceof Error?q.message:String(q)));return}if(a.type==="resolve"){let f=(P)=>{se({channel:k,v:C,type:"resolve-result",id:a.id,payload:P})},H=Q;if(!H){f({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>H(a.payload)).then((P)=>f({item:P?$e(P):null}),(P)=>{let q=(P instanceof Error?P.message:String(P)).trim();f({error:(q||"Command failed.").slice(0,et)})});return}let S=Y.get(a.id);if(!S)return;if(clearTimeout(S.timer),Y.delete(a.id),a.ok){S.resolve(a.payload);return}S.reject(new T(a.code,a.error))};n.addEventListener("message",Oe),se({channel:k,v:C,type:"hello"});let J=(r,a=s)=>{if(D||n.parent===n)return Promise.reject(new T("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((S,f)=>{let H=setTimeout(()=>{Y.delete(r.id),f(new T("HOST_TIMEOUT","Host did not answer in time."))},a);Y.set(r.id,{resolve:S,reject:f,timer:H}),se(r)})},L=(r)=>J(r).then(()=>{return}),G={channel:k,v:C},He=(r)=>{if(!D&&n.parent!==n)se(r)},Ze=()=>He({...G,type:"file-save"}),m=(r)=>{if(!$n(r)||!xr(r))return;r.preventDefault(),Ze()},oe=(r)=>{if(!$n(r)||r.key!=="Escape"||d?.surface!=="popover"||!d.popover)return;r.preventDefault(),ln(d.popover.id,"escape").catch(()=>{return})},ft=()=>{let r=d?.surface==="popover"?d.popover:void 0;if(!r)return;let a=he||ge;if(St===a)return;St=a,dn(r.id,a).catch(()=>{return})},Tt=()=>{if(d?.surface!=="popover"||he)return;he=!0,ft()},sn=(r)=>{if(d?.surface!=="popover"||r.relatedTarget!==null||!he)return;he=!1,ft()},an=()=>{if(d?.surface!=="popover"||ge)return;ge=!0,ft()},cn=()=>{if(d?.surface!=="popover"||!ge)return;ge=!1,ft()},fe=(r,a=1024)=>{if(!r.trim()||r.length>a)throw new T("HOST_REJECTED",`Identity must contain 1 to ${a} characters.`)},Jt=async(r)=>{if(r.kind!=="projects")fe(r.projectId);let a=await J({...G,type:"workspace-read",id:O(l),payload:r});if(!a||!("kind"in a)||!("state"in a)||a.kind!==r.kind)throw new T("HOST_REJECTED","Host did not return workspace data.");return a},qt=async(r,a)=>{if(r.kind!=="projects")fe(r.projectId);let S=O(l);ne.set(S,a);try{await L({...G,type:"workspace-subscribe",id:O(l),payload:{subscriptionId:S,query:r}})}catch(f){if(ne.delete(S),!D)se({...G,type:"workspace-unsubscribe",id:O(l),payload:{subscriptionId:S}});throw f}return()=>{if(!ne.delete(S)||D)return;se({...G,type:"workspace-unsubscribe",id:O(l),payload:{subscriptionId:S}})}},_r=async(r,a)=>{if(r.kind==="session")fe(r.sessionId);if(r.kind==="project")fe(r.projectId);let S=O(l);Z.set(S,a);try{await L({...G,type:"shells-subscribe",id:O(l),payload:{subscriptionId:S,scope:r}})}catch(f){if(Z.delete(S),!D)se({...G,type:"shells-unsubscribe",id:O(l),payload:{subscriptionId:S}});throw f}return()=>{if(!Z.delete(S)||D)return;se({...G,type:"shells-unsubscribe",id:O(l),payload:{subscriptionId:S}})}},bt=async(r)=>{if("key"in r&&(r.key.length===0||r.key.length>Zt))throw new T("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!Ve(r.value))throw new T("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>eo)throw new T("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&d?.features?.deviceStorage!==!0)throw new T("UNSUPPORTED","This host does not support device storage.");let a=await J({...G,type:"storage",id:O(l),payload:r});if(!a||!("storage"in a)||a.op!==r.op)throw new T("HOST_REJECTED","Host did not return storage data.");return a},ln=(r,a)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===r)?Promise.reject(new T("UNSUPPORTED","This host does not support popovers.")):L({...G,type:"popover-close",id:O(l),payload:a?{id:r,reason:a}:{id:r}}),dn=(r,a)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===r)?Promise.reject(new T("UNSUPPORTED","This host does not support popovers.")):L({...G,type:"popover-anchor",id:O(l),payload:{id:r,active:a}});return n.addEventListener("keydown",oe,!0),n.addEventListener("pointerover",Tt),n.addEventListener("pointermove",Tt),n.addEventListener("pointerout",sn),n.addEventListener("focus",an),n.addEventListener("blur",cn),{onAction:(r)=>(U=r,()=>{if(U===r)U=null}),listProjects:async()=>{let r=await Jt({kind:"projects"});if(r.kind!=="projects")throw new T("HOST_REJECTED","Expected projects.");return r},listWorktrees:async(r)=>{let a=await Jt({kind:"worktrees",projectId:r});if(a.kind!=="worktrees")throw new T("HOST_REJECTED","Expected worktrees.");return a},listSessions:async(r)=>{let a=await Jt({kind:"sessions",projectId:r});if(a.kind!=="sessions")throw new T("HOST_REJECTED","Expected sessions.");return a},onProjects:(r)=>qt({kind:"projects"},(a)=>{if(a.kind==="projects")r(a)}),onWorktrees:(r,a)=>qt({kind:"worktrees",projectId:r},(S)=>{if(S.kind==="worktrees")a(S)}),onSessions:(r,a)=>qt({kind:"sessions",projectId:r},(S)=>{if(S.kind==="sessions")a(S)}),onRunningShells:(r,a)=>_r(r,a),readShellOutput:async(r,a)=>{fe(r,ht);let S=a?.cursor;if(S!==void 0&&(!Number.isInteger(S)||S<0))throw new T("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let f=a?.tailBytes;if(f!==void 0&&(!Number.isInteger(f)||f<1||f>gt))throw new T("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${gt}.`);let P=await J({...G,type:"shell-output",id:O(l),payload:{shellId:r,cursor:S,tailBytes:f}});if(!P||typeof P.output!=="string"||!Number.isFinite(P.cursor))throw new T("HOST_REJECTED","Host did not return shell output.");return P},stopShell:async(r)=>{if(fe(r,ht),(await J({...G,type:"shell-stop",id:O(l),payload:{shellId:r}}))?.stopped!==!0)throw new T("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(r)=>{fe(r),await L({...G,type:"open-session",id:O(l),payload:{sessionId:r}})},storage:{get:async(r,a)=>{let S=wt(a),f={op:"get",key:r};if(S)f.scope=S;let H=await bt(f);return H.op==="get"&&H.found?H.value:void 0},set:async(r,a,S)=>{let f=wt(S),H={op:"set",key:r,value:a};if(f)H.scope=f;await bt(H)},delete:async(r,a)=>{let S=wt(a),f={op:"delete",key:r};if(S)f.scope=S;await bt(f)},keys:async(r)=>{let a=wt(r),S={op:"keys"};if(a)S.scope=a;let f=await bt(S);if(f.op!=="keys")throw new T("HOST_REJECTED","Expected storage keys.");return f.keys}},onReady:(r)=>{if(o.add(r),d)r(d);return()=>{o.delete(r)}},onDirectory:(r)=>{if(i.add(r),d)r(d.directory);return()=>{i.delete(r)}},onSession:(r)=>{if(c.add(r),d)r(d.session);return()=>{c.delete(r)}},onSessionLifecycle:(r)=>{if(p.add(r),re)r(re);return()=>{p.delete(r)}},onConnection:(r)=>{if(u.add(r),d)r(d.connection);return()=>{u.delete(r)}},onSettings:(r)=>{if(E.add(r),d)r(d.settings);return()=>{E.delete(r)}},onItem:(r)=>{if(_.add(r),d)r(d.item);return()=>{_.delete(r)}},onBlock:(r)=>{if(y.add(r),d?.block)r(d.block);return()=>{y.delete(r)}},onServiceEvent:(r)=>(x.add(r),()=>{x.delete(r)}),onStatusControl:(r)=>(h.add(r),()=>{h.delete(r)}),onPopoverClosed:(r)=>(b.add(r),()=>{b.delete(r)}),setStatusControls:(r)=>{if(d?.features?.statusControls!==!0)return Promise.reject(new T("UNSUPPORTED","This host does not support status controls."));if(!_n(r))return Promise.reject(new T("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return L({...G,type:"status-controls",id:O(l),payload:{controls:r}})},openPopover:(r)=>{if(d?.features?.popovers!==!0)return Promise.reject(new T("UNSUPPORTED","This host does not support popovers."));if(!ro(r))return Promise.reject(new T("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return L({...G,type:"popover-open",id:O(l),payload:r})},closePopover:ln,setPopoverAnchorActive:dn,onResolve:(r)=>(Q=r,()=>{if(Q===r)Q=null}),toast:(r)=>{let a=r.message.trim();if(!a||a.length>xt)return Promise.reject(new T("HOST_REJECTED",`Toast message must contain 1 to ${xt} characters.`));if(r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>Rt))return Promise.reject(new T("HOST_REJECTED",`Toast copy text must contain 1 to ${Rt} characters.`));return L({channel:k,v:C,type:"toast",id:O(l),payload:{...r,message:a}})},openUrl:(r)=>L({channel:k,v:C,type:"open-url",id:O(l),payload:{url:r}}),openCommit:(r)=>lo(r)?L({channel:k,v:C,type:"open-commit",id:O(l),payload:{sha:r}}):Promise.reject(new T("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(r)=>L({channel:k,v:C,type:"block-answer",id:O(l),payload:{text:r.trim().slice(0,ao)}}),openSurface:(r)=>L({channel:k,v:C,type:"open-surface",id:O(l),payload:{surfaceId:r}}),writeClipboard:(r)=>L({channel:k,v:C,type:"clipboard-write",id:O(l),payload:{text:r}}),compose:(r)=>L({channel:k,v:C,type:"compose",id:O(l),payload:r}),attach:(r)=>L({channel:k,v:C,type:"attach",id:O(l),payload:$e(r)}),startSession:async(r)=>{if(r.projectId!==void 0)fe(r.projectId);let a=r.worktree;if(a&&a!==!0)if(a.kind==="existing")fe(a.directory);else{if(a.name!==void 0)fe(a.name,200);if(a.baseBranch!==void 0)fe(a.baseBranch,200)}let S=await J({channel:k,v:C,type:"start-session",id:O(l),payload:mo(r)},e.requestTimeoutMs??180000);if(!io(S))throw new T("HOST_REJECTED","Host did not return a session.");return S},prompt:(r)=>J({channel:k,v:C,type:"prompt",id:O(l),payload:_o(r)}).then((a)=>{if(!co(a))throw new T("HOST_REJECTED","Host did not return a prompt result.");return a}),sessionLink:(r)=>L({channel:k,v:C,type:"session-link",id:O(l),payload:$e(r)}),close:()=>L({channel:k,v:C,type:"close",id:O(l)}),oauthStart:()=>L({channel:k,v:C,type:"oauth-start",id:O(l)}),oauthDisconnect:()=>L({channel:k,v:C,type:"oauth-disconnect",id:O(l)}),request:(r)=>(It(r.path)?J({channel:k,v:C,type:"request",id:O(l),payload:r}):Xn()).then((a)=>{if(!Nt(a))throw new T("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:(r)=>(It(r.path)?J({channel:k,v:C,type:"service-request",id:O(l),payload:r}):Xn()).then((a)=>{if(!Nt(a))throw new T("HOST_REJECTED","Host service request result was empty.");return a}),serviceStatus:()=>J({channel:k,v:C,type:"service-status",id:O(l)}).then((r)=>{if(!To(r))throw new T("HOST_REJECTED","Host did not return service status.");return r}),readFile:(r)=>(Xe(r)?J({channel:k,v:C,type:"file-read",id:O(l),payload:{path:r}}):Ut()).then((a)=>{if(!bo(a))throw new T("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(r,a)=>{if(!Xe(r))return Ut();if(a.length>vt)return Promise.reject(new T("FILE_TOO_LARGE",`Content is over ${vt} characters.`));return J({channel:k,v:C,type:"file-write",id:O(l),payload:{path:r,content:a}}).then((S)=>{if(!ho(S))throw new T("HOST_REJECTED","Host did not confirm the write.");return S})},listDir:(r)=>(Xe(r)?J({channel:k,v:C,type:"file-list",id:O(l),payload:{path:r}}):Ut()).then((a)=>{if(!go(a))throw new T("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(r)=>(Xe(r)?J({channel:k,v:C,type:"file-stat",id:O(l),payload:{path:r}}):Ut()).then((a)=>{if(!Oo(a))throw new T("HOST_REJECTED","Host did not return file status.");return a}),generate:(r)=>{let a=r.prompt.trim(),S=r.system?.trim();if(a.length===0||a.length>kt)return Promise.reject(new T("HOST_REJECTED",`Prompt must be 1 to ${kt} characters.`));if(S!==void 0&&(S.length===0||S.length>Ct))return Promise.reject(new T("HOST_REJECTED",`System prompt must be 1 to ${Ct} characters.`));let f=r.maxOutputTokens===void 0?void 0:Math.min(uo,Math.max(1,Math.floor(r.maxOutputTokens)));if(f!==void 0&&!Number.isFinite(f))return Promise.reject(new T("HOST_REJECTED","maxOutputTokens must be a number."));let H={prompt:a};if(S!==void 0)H.system=S;if(f!==void 0)H.maxOutputTokens=f;return J({channel:k,v:C,type:"generate",id:O(l),payload:H},e.requestTimeoutMs??Eo).then((P)=>{if(!Ao(P))throw new T("HOST_REJECTED","Host did not return generated text.");return P})},onLateGenerateResult:(r)=>{g.add(r);for(let a of R.splice(0))M([r],a);return Ye(),()=>{g.delete(r)}},setBadge:(r)=>L({channel:k,v:C,type:"badge",id:O(l),payload:{count:So(r)}}),setHeight:(r)=>L({channel:k,v:C,type:"resize",id:O(l),payload:{height:fo(r)}}),onFileOpen:(r)=>{if(v.add(r),!W)W=!0,n.addEventListener("keydown",m,!0);if(j)r(j);return()=>{v.delete(r)}},onFileSnapshot:(r)=>(X=r,()=>{if(X===r)X=null}),onFileSaved:(r)=>(w.add(r),()=>{w.delete(r)}),reportFileChange:(r)=>He({...G,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:Ze,reportFileUnsupported:()=>He({...G,type:"file-unsupported"}),dispose:()=>{for(let r of ne.keys())se({...G,type:"workspace-unsubscribe",id:O(l),payload:{subscriptionId:r}});ne.clear();for(let r of Z.keys())se({...G,type:"shells-unsubscribe",id:O(l),payload:{subscriptionId:r}});if(Z.clear(),D=!0,Q=null,U=null,X=null,v.clear(),w.clear(),W)n.removeEventListener("keydown",m,!0);n.removeEventListener("message",Oe),n.removeEventListener("keydown",oe,!0),n.removeEventListener("pointerover",Tt),n.removeEventListener("pointermove",Tt),n.removeEventListener("pointerout",sn),n.removeEventListener("focus",an),n.removeEventListener("blur",cn);for(let r of Y.values())clearTimeout(r.timer),r.reject(new T("HOST_UNAVAILABLE","Host client was disposed."));Y.clear(),o.clear(),i.clear(),c.clear(),p.clear(),u.clear(),E.clear(),_.clear(),y.clear(),x.clear(),h.clear(),b.clear(),g.clear(),R.length=0}}};var Bn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var us=new Set(Bn);var Fn=["none","agent","user"];var ms=new Set(Fn);var Rr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],yr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],zn=(e,n)=>{n.style.colorScheme=e.mode;for(let[t,s]of Rr)n.style.setProperty(t,e.tokens[s]);for(let[t,s,o]of yr){let i=e.tokens[o]??"";n.style.setProperty(t,i),n.style.setProperty(s,i)}n.style.setProperty("font-family",e.tokens.font),n.style.setProperty("font-size","0.875rem"),n.style.setProperty("line-height","1.45"),n.style.setProperty("color",e.tokens.foreground)},yo=(e,n)=>{if(zn(e.theme,n),n.dataset)n.dataset.ocSurface=e.surface,n.dataset.ocTheme=e.theme.mode};var vr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},V=(e,n)=>`var(--${e}, var(--oc-${vr[e]}, ${n}))`,xe=V("surface-background","transparent"),Lt=V("surface-elevated","transparent"),Be=V("surface-elevated-foreground","inherit"),pe=V("surface-foreground","inherit"),B=V("surface-muted-foreground","gray"),kr=V("surface-muted","transparent"),we=V("interactive-border","currentColor"),ce=V("interactive-hover","transparent"),Me=V("interactive-active","transparent"),vo=V("interactive-selection","transparent"),ko=V("interactive-selection-foreground","inherit"),Ae=V("primary","currentColor"),Co=V("primary-text","inherit"),Io=V("error-text","inherit"),Cr=V("font-sans","inherit"),No=V("font-mono","monospace"),Jn=V("radius","9px"),Uo=`calc(${Jn} - 2px)`,Kn=`calc(${Jn} - 4px)`,F=(e,n,t="transparent")=>`color-mix(in srgb, ${e} ${n}%, ${t})`,jn=`background-image: linear-gradient(${ce}, ${ce});`,wo=(e,n="0.5px")=>`box-shadow: inset 0 0 0 ${n} ${e}, var(--oc-sdk-field-lift);`,Mo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Wn="box-shadow: var(--oc-sdk-lit);",Lo=`inset 0 0.5px 0 0 ${F(pe,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Ir=`
:root {
  --oc-sdk-edge: ${F(pe,16)};
  --oc-sdk-field-bg: ${Lt};
  --oc-sdk-raised-bg: ${xe};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${F(pe,14)};
  --oc-sdk-field-bg: ${F(xe,50,Lt)};
  --oc-sdk-raised-bg: ${Lt};
  --oc-sdk-field-lift: ${Lo};
  --oc-sdk-raised-lift: ${Lo};
  --oc-sdk-lit: ${Lo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Mt=(e)=>{let n=V(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${n}; --oc-sdk-tone-text: ${V(`${e}-text`,"inherit")}; }`},Nr=`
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
`,Pt=`${Ir}
.oc-sdk { color: ${pe}; font-family: ${Cr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${jn} }
.oc-sdk-mono { font-family: ${No}; }
.oc-sdk-muted { color: ${B}; }
${Mt("success")}${Mt("warning")}${Mt("error")}${Mt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Ae}; --oc-sdk-tone-text: ${Co}; }

.oc-sdk-btn { border-radius: ${Uo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Kn}; }
.oc-sdk-btn[data-variant="default"] { color: ${Co}; background: ${F(Ae,10,xe)}; border-color: ${F(Ae,12)}; ${Wn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${F(Ae,16,xe)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${F(Ae,22,xe)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${kr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Me}, ${Me}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Be}; ${Mo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Me}, ${Me}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${ce}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Me}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${V("status-error","red")}; color: ${Io}; background: ${F("var(--oc-sdk-tone)",7,xe)}; border-color: ${F("var(--oc-sdk-tone)",12)}; ${Wn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${F("var(--oc-sdk-tone)",9,xe)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${F("var(--oc-sdk-tone)",11,xe)}; box-shadow: none; }

.oc-sdk-field-note { color: ${B}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Io}; }
.oc-sdk-input { border-radius: ${Uo}; background: var(--oc-sdk-field-bg); color: ${Be}; ${wo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${B}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${wo(F(pe,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${wo(V("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${No}; }

.oc-sdk-search-icon { color: ${B}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Ae}; }
.oc-sdk-search-clear { border-radius: ${Kn}; color: ${B}; }
.oc-sdk-search-clear:hover { background: ${ce}; color: ${pe}; }

.oc-sdk-trigger { border-radius: ${Uo}; background: var(--oc-sdk-raised-bg); color: ${Be}; ${Mo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Me}, ${Me}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${B}; }
.oc-sdk-trigger-chevron { color: ${B}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Be}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Lt}; background-clip: padding-box; color: ${Be}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${ce}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${vo}; color: ${ko}; }
.oc-sdk-option-check { color: ${pe}; }
.oc-sdk-option[data-destructive="true"] { color: ${Io}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${F(V("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${B}; }
.oc-sdk-popup-empty { color: ${B}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${we}; border-radius: 4px; color: ${pe}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${F(pe,60,we)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${we}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${xe}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Ae}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${jn} }
.oc-sdk-check-desc { color: ${B}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${F(pe,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${B}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${pe}; }
.oc-sdk-tab[aria-selected="true"] { color: ${ko}; background: ${vo}; border-color: ${we}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Be}; background: var(--oc-sdk-raised-bg); ${Mo} }
.oc-sdk-tab-count { color: ${B}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${F(pe,6)}; color: ${B}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${F("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${ce}; }
.oc-sdk-row[aria-selected="true"] { background: ${vo}; color: ${ko}; }
.oc-sdk-row-lead { font-family: ${No}; color: ${B}; }
.oc-sdk-row-sub { color: ${B}; }
.oc-sdk-row-meta { color: ${B}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${B}; }

.oc-sdk-empty-body { color: ${B}; }

.oc-sdk-spinner { color: ${B}; }
.oc-sdk-spinner-ring { border-color: ${we}; border-top-color: ${Ae}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${F("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${B}; }

.oc-sdk-separator { color: ${B}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${F(we,40)}; }

.oc-sdk-progress-label { color: ${B}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${F(pe,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Ae}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${V("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${V("success-text","inherit")}; }

.oc-sdk-text a { color: ${Co}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${F(we,60)}; }
`,z=`
${Qt}
${Nr}
${Pt}`;var qn="oc-sdk-ui-style",Le=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},K=(e)=>{let n=document.getElementById(qn);if(n instanceof HTMLStyleElement){if(n.textContent!==e)n.textContent=e;return}Yt(document);let t=document.createElement("style");t.id=qn,t.textContent=e,document.head.appendChild(t)},A=(e,n)=>{let t=document.createElement(e);if(n)t.className=n;return t},Ee=(e)=>{let n=A("button",e);return n.type="button",n},ee=(e,n)=>{let t=n??"";if(e.textContent!==t)e.textContent=t},Te=(e,n,t)=>{if(t===void 0||t===null||t==="")e.removeAttribute(n);else if(e.getAttribute(n)!==t)e.setAttribute(n,t)},Qn=(e,n)=>{let t=(s)=>{if(s.target instanceof Node&&e.contains(s.target))return;n()};return document.addEventListener("pointerdown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0)}};var Ur=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ae=(e,n)=>{K(z);let t=n,s=Ee("oc-sdk oc-sdk-btn"),o=Ur(),i=document.createElement("span");s.append(i),e.append(s);let c=()=>{if(s.dataset.variant=t.variant??"default",s.dataset.size=t.size??"default",s.disabled=Boolean(t.disabled)||Boolean(t.loading),s.dataset.loading=t.loading?"true":"false",s.setAttribute("aria-busy",t.loading?"true":"false"),t.loading&&o.parentNode!==s)s.prepend(o);else if(!t.loading&&o.parentNode===s)o.remove();ee(i,t.label)},p=()=>{if(t.disabled||t.loading)return;t.onClick()};return s.addEventListener("click",p),c(),{update:(u)=>{t={...t,...u},c()},dispose:()=>{s.removeEventListener("click",p),s.remove()}}};var Po=(e,n)=>{K(z);let t=n,s=A("label","oc-sdk oc-sdk-field"),o=A("span","oc-sdk-field-label"),i=t.multiline?A("textarea","oc-sdk-input"):A("input","oc-sdk-input"),c=A("span","oc-sdk-field-note");s.append(o,i,c),e.append(s);let p=()=>{if(ee(o,t.label),o.hidden=!t.label,i instanceof HTMLInputElement)i.type=t.password?"password":"text";else i.rows=t.rows??3;if(i.value!==t.value)i.value=t.value;i.disabled=Boolean(t.disabled),Te(i,"placeholder",t.placeholder),i.dataset.mono=t.mono?"true":"false";let E=Boolean(t.error);s.dataset.invalid=E?"true":"false",i.setAttribute("aria-invalid",E?"true":"false");let _=t.error??t.helper??"";ee(c,_),c.hidden=_===""},u=()=>{t.onChange(i.value)};return i.addEventListener("input",u),p(),{update:(E)=>{t={...t,...E},p()},dispose:()=>{i.removeEventListener("input",u),s.remove()}}};var wr={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},Re=(e,n,t)=>{let s=document.createElementNS("http://www.w3.org/2000/svg","svg");if(s.setAttribute("viewBox","0 0 24 24"),s.setAttribute("width",String(n)),s.setAttribute("height",String(n)),s.setAttribute("aria-hidden","true"),s.setAttribute("fill","currentColor"),t)s.setAttribute("class",t);let o=document.createElementNS("http://www.w3.org/2000/svg","path");return o.setAttribute("d",wr[e]),s.append(o),s};var Fe=(e,n)=>{K(z);let t=n,s=A("div","oc-sdk oc-sdk-search"),o=A("input","oc-sdk-input");o.type="text",o.spellcheck=!1,o.autocomplete="off",o.setAttribute("role","searchbox");let i=Ee("oc-sdk-search-clear");i.append(Re("close",14)),i.tabIndex=-1,s.append(Re("search",16,"oc-sdk-search-icon"),o,i),e.append(s);let c=()=>{let _=t.placeholder??"Search";if(Te(o,"placeholder",_),o.setAttribute("aria-label",t.label??_),i.setAttribute("aria-label","Clear search"),o.value!==t.value)o.value=t.value;s.dataset.active=t.value.trim()===""?"false":"true"},p=()=>{if(t.value!=="")t.onChange("");o.focus()},u=()=>{t.onChange(o.value)},E=(_)=>{if(_.key==="Escape"&&o.value!=="")_.preventDefault(),p()};if(o.addEventListener("input",u),o.addEventListener("keydown",E),i.addEventListener("click",p),c(),t.autofocus)o.focus();return{update:(_)=>{t={...t,..._},c()},dispose:()=>{o.removeEventListener("input",u),o.removeEventListener("keydown",E),i.removeEventListener("click",p),s.remove()}}};var ve=(e,n="vertical")=>{let[t,s]=n==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];if(e.key===t||e.ctrlKey&&e.key.toLowerCase()==="n")return"next";if(e.key===s||e.ctrlKey&&e.key.toLowerCase()==="p")return"previous";if(e.key==="Home")return"first";if(e.key==="End")return"last";return null},Pe=(e,n,t)=>{let s=e.filter((u)=>!u.disabled);if(s.length===0)return null;let o=s[0],i=s[s.length-1];if(t==="first"||!o||!i)return o?.id??null;if(t==="last")return i.id;let c=s.findIndex((u)=>u.id===n);if(c===-1)return t==="next"?o.id:i.id;return s[Math.min(s.length-1,Math.max(0,c+(t==="next"?1:-1)))]?.id??null};var Yn=(e,n)=>`${e}-${n??""}`,Do=(e,n,t,s)=>{let o=Ee("oc-sdk-option");if(o.id=Yn(e,t.id),o.setAttribute("role",n),o.tabIndex=-1,o.disabled=Boolean(t.disabled),n==="option")o.setAttribute("aria-selected",t.selected?"true":"false");o.dataset.destructive=t.destructive?"true":"false";let i=A("span","oc-sdk-option-label");if(i.textContent=t.label,o.append(i),t.hint){let c=A("span","oc-sdk-option-hint");c.textContent=t.hint,o.append(c)}if(n==="option"){o.dataset.mark="check";let c=A("span","oc-sdk-option-check");c.append(Re("check",14)),o.append(c)}return o.addEventListener("pointerenter",s.hover),o.addEventListener("click",s.pick),o},Go=(e,n,t,s)=>{let o=Yn(t,s);for(let i of Array.from(e.children))if(i instanceof HTMLElement&&i.classList.contains("oc-sdk-option"))i.dataset.active=i.id===o?"true":"false";Te(n,"aria-activedescendant",s?o:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var Mr=(e,n)=>{let t=n.getBoundingClientRect();e.style.minWidth=`${Math.round(t.width)}px`,e.style.left=`${Math.round(t.left)}px`,e.style.top=`${Math.round(t.bottom+4)}px`;let s=e.offsetHeight,o=window.innerHeight-t.bottom-8;if(s>o&&t.top-8>o)e.style.top=`${Math.max(8,Math.round(t.top-4-s))}px`;let i=t.left+e.offsetWidth-window.innerWidth+8;if(i>0)e.style.left=`${Math.max(8,Math.round(t.left-i))}px`},Ho=(e,n,t,s)=>{e.append(t),Mr(t,n);let o=Qn(e,s),i=()=>{s()},c=(p)=>{if(p.target instanceof Node&&t.contains(p.target))return;s()};return window.addEventListener("resize",i),window.addEventListener("scroll",c,!0),()=>{o(),window.removeEventListener("resize",i),window.removeEventListener("scroll",c,!0),t.remove()}};var Zn=(e,n)=>{let t=n.trim().toLowerCase();if(!t)return[...e];return e.filter((s)=>s.label.toLowerCase().includes(t)||s.id.toLowerCase().includes(t))},Lr=0,ze=(e,n)=>{K(z);let t=n,s=`oc-sdk-select-${Lr+=1}`,o=A("div","oc-sdk oc-sdk-select"),i=A("span","oc-sdk-field-label");i.id=`${s}-label`;let c=Ee("oc-sdk-trigger");c.setAttribute("aria-haspopup","listbox"),c.setAttribute("aria-labelledby",i.id);let p=A("span","oc-sdk-trigger-value");c.append(p,Re("chevron",14,"oc-sdk-trigger-chevron")),o.append(i,c),e.append(o);let u="",E=null,_=null,y=A("div","oc-sdk oc-sdk-popup"),x=A("div","oc-sdk-popup-search"),h=A("input","oc-sdk-input");h.type="text",h.autocomplete="off",x.append(h);let b=A("div");b.setAttribute("role","listbox"),b.tabIndex=-1,y.append(b);let g=()=>Zn(t.options,t.searchable?u:""),R=()=>t.searchable?h:b,Q=(l)=>{E=l,Go(b,R(),s,l)},U=()=>{Le(b);let l=g();if(l.length===0){let d=A("div","oc-sdk-popup-empty");d.textContent="No matches",b.append(d)}for(let d of l)b.append(Do(s,"option",{...d,selected:d.id===t.value},{hover:()=>Q(d.id),pick:()=>X(d.id)}));Q(l.some((d)=>d.id===E)?E:l[0]?.id??null)},v=()=>{let l=_;_=null,l?.(),u="",h.value="",c.setAttribute("aria-expanded","false")},w=()=>{if(_||t.disabled)return;if(E=t.value,h.placeholder=t.searchPlaceholder??"Search",t.searchable)y.prepend(x);else x.remove();U(),_=Ho(o,c,y,v),c.setAttribute("aria-expanded","true"),R().focus()},X=(l)=>{if(v(),c.focus(),l!==t.value)t.onChange(l)},j=()=>{if(_)v();else w()},W=(l)=>{if(!_&&ve(l))l.preventDefault(),w()},Y=(l)=>{let d=ve(l);if(d)l.preventDefault(),Q(Pe(g(),E,d));else if(l.key==="Enter"){if(l.preventDefault(),E)X(E)}else if(l.key==="Escape")l.preventDefault(),v(),c.focus();else if(t.searchable&&l.target!==h&&l.key.length===1&&!l.ctrlKey&&!l.metaKey)h.focus()},ne=()=>{u=h.value,U()},Z=(l)=>{if(_&&!(l.relatedTarget instanceof Node&&o.contains(l.relatedTarget)))v()},D=()=>{ee(i,t.label),i.hidden=!t.label;let l=t.options.find((d)=>d.id===t.value);if(ee(p,l?.label??t.placeholder??"Select"),p.dataset.empty=l?"false":"true",c.disabled=Boolean(t.disabled),_)U()};return c.addEventListener("click",j),c.addEventListener("keydown",W),y.addEventListener("keydown",Y),h.addEventListener("input",ne),o.addEventListener("focusout",Z),D(),{update:(l)=>{t={...t,...l},D()},dispose:()=>{v(),c.removeEventListener("click",j),c.removeEventListener("keydown",W),y.removeEventListener("keydown",Y),h.removeEventListener("input",ne),o.removeEventListener("focusout",Z),o.remove()}}};var Vo=(e,n)=>{K(z);let t=n,s=A("div","oc-sdk oc-sdk-tabs");s.setAttribute("role","tablist"),e.append(s);let o=()=>{Le(s),s.dataset.track=t.trackBackground?"true":"false";for(let c of t.items){let p=Ee("oc-sdk-tab");p.setAttribute("role","tab");let u=c.id===t.activeId;p.setAttribute("aria-selected",u?"true":"false"),p.tabIndex=u?0:-1,p.dataset.id=c.id;let E=A("span");if(E.textContent=c.label,p.append(E),c.count!==void 0){let _=A("span","oc-sdk-tab-count");_.textContent=String(c.count),p.append(_)}p.addEventListener("click",()=>{if(c.id!==t.activeId)t.onChange(c.id)}),s.append(p)}},i=(c)=>{let p=ve(c,"horizontal");if(!p)return;let u=Pe(t.items,t.activeId,p);if(u&&u!==t.activeId){c.preventDefault(),t.onChange(u);let E=s.querySelector(`[data-id="${CSS.escape(u)}"]`);if(E instanceof HTMLElement)E.focus()}};return s.addEventListener("keydown",i),o(),{update:(c)=>{t={...t,...c},o()},dispose:()=>{s.removeEventListener("keydown",i),s.remove()}}};var $o=(e,n)=>{Te(e,"data-tone",n&&n!=="neutral"?n:null)},Xo=(e,n)=>{K(z);let t=n,s=A("span","oc-sdk oc-sdk-badge");e.append(s);let o=()=>{ee(s,t.label),$o(s,t.tone)};return o(),{update:(i)=>{t={...t,...i},o()},dispose:()=>{s.remove()}}};var tt=(e,n)=>{K(z);let t=n,s=A("div","oc-sdk oc-sdk-empty"),o=A("h2","oc-sdk-empty-title"),i=A("p","oc-sdk-empty-body"),c=A("div","oc-sdk-empty-action");s.append(o,i,c),e.append(s);let p=null,u=()=>{if(ee(o,t.title),ee(i,t.body),i.hidden=!t.body,c.hidden=!t.action,!t.action){p?.dispose(),p=null;return}let E={label:t.action.label,onClick:t.action.onClick};if(p)p.update(E);else p=ae(c,{...E,variant:"outline",size:"sm"})};return u(),{update:(E)=>{t={...t,...E},u()},dispose:()=>{p?.dispose(),p=null,s.remove()}}};function er(e,n=""){if(typeof e==="string")return e;if(typeof e==="number"||typeof e==="boolean"||typeof e==="bigint")return String(e);if(e===null||e===void 0)return n;return JSON.stringify(e)}function tr(e){let n=new Set(e);if(!n.has("default"))return"default";let t=2;while(n.has(`session-${t}`))t+=1;return`session-${t}`}var Pr={pin:["M12 17v5","M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"],terminal:["M4 17l6-5-6-5","M12 19h8"],check:["M5 13l4 4L19 7"],plusSquare:["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z","M12 8v8","M8 12h8"],plus:["M12 5v14","M5 12h14"],close:["M18 6L6 18","M6 6l12 12"],arrowLeft:["M19 12H5","M12 19l-7-7 7-7"],arrowRight:["M5 12h14","M12 5l7 7-7 7"],reload:["M21 12a9 9 0 1 1-2.64-6.36","M21 3v6h-6"],activity:["M22 12h-4l-3 9L9 3l-3 9H2"],error:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M15 9l-6 6","M9 9l6 6"],warning:["M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z","M12 9v4","M12 17h.01"],crosshair:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M22 12h-4","M6 12H2","M12 6V2","M12 22v-4"],code:["M16 18l6-6-6-6","M8 6l-6 6 6 6"],listBox:["M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z","M7 9h6","M7 13h10","M7 17h7","M16 9l1.5 1.5L19 9"],externalLink:["M15 3h6v6","M10 14L21 3","M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"],keyboard:["M3 6h18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z","M6 10h.01","M10 10h.01","M14 10h.01","M18 10h.01","M8 14h8"],attach:["M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"],copy:["M9 9h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z","M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"],globe:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M2 12h20","M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],chevronDown:["M6 9l6 6 6-6"],filter:["M22 3H2l8 9.46V19l4 2v-8.54L22 3z"]};function me(e,n=14,t="ab-svg-icon"){let s=document.createElementNS("http://www.w3.org/2000/svg","svg");if(s.setAttribute("viewBox","0 0 24 24"),s.setAttribute("width",String(n)),s.setAttribute("height",String(n)),s.setAttribute("fill","none"),s.setAttribute("stroke","currentColor"),s.setAttribute("stroke-width","1.75"),s.setAttribute("stroke-linecap","round"),s.setAttribute("stroke-linejoin","round"),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false"),t)s.setAttribute("class",t);for(let o of Pr[e]){let i=document.createElementNS("http://www.w3.org/2000/svg","path");i.setAttribute("d",o),s.appendChild(i)}return s}var rr=`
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
`;function Bo(e){let n=e.text.trim(),t=[];for(let s of e.argsPreview){let o=s.trim();if(!o)continue;let i=o;if(o.startsWith("{")&&o.endsWith("}"))try{let c=JSON.parse(o);if(typeof c.type==="string"){if(c.type==="string"&&typeof c.value==="string")i=c.value.trim();else if(typeof c.value==="number"||typeof c.value==="boolean")i=String(c.value);else if(c.type==="undefined")i="undefined";else if(typeof c.description==="string"&&c.description.trim())i=c.description.trim();else if(c.value!==void 0)i=JSON.stringify(c.value,null,2)}}catch{}if(!i)continue;if(i===n||n.includes(i))continue;if(!t.includes(i))t.push(i)}return t.length>0?`${e.text}
${t.join(`
`)}`:e.text}function ot(e){let n=e.trim();if(n.startsWith("{")&&n.endsWith("}")||n.startsWith("[")&&n.endsWith("]"))try{let t=JSON.parse(n);return{formatted:JSON.stringify(t,null,2),isJson:!0}}catch{return{formatted:e,isJson:!1}}return{formatted:e,isJson:!1}}function sr(e){try{let n=new URL(e),t=`${n.pathname||"/"}${n.search}${n.hash}`;return{origin:n.host,path:t}}catch{return{origin:"",path:e}}}function Fo(e){try{return new Date(e).toLocaleTimeString(void 0,{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}function nt(e,n,t="ab-redacted-tag"){if(!n.includes("[REDACTED]")){e.textContent=n;return}e.textContent="";let o=n.split("[REDACTED]");for(let i=0;i<o.length;i+=1){if(o[i])e.appendChild(document.createTextNode(o[i]));if(i<o.length-1){let c=document.createElement("span");c.className=t,c.textContent="[REDACTED]",e.appendChild(c)}}}var or=new WeakMap,nr="";function zo(e,n,t,s){let o=or.get(e);if(o)clearTimeout(o);if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),e.offsetWidth,e.setAttribute(t?"data-copied":"data-failed","true"),n){let i=t?"Copied":"Copy failed";if(i===nr)i+=" ";nr=i,n.textContent="",requestAnimationFrame(()=>{n.textContent=i})}or.set(e,setTimeout(()=>{if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),n)n.textContent="";s?.()},1800))}var Dr=`
${Pt}
${rr}
:root {
  --target-size: 26px;
  --obs-radius: var(--oc-radius, 9px);
  --obs-control-radius: calc(var(--obs-radius) - 2px);
  --obs-small-radius: calc(var(--obs-radius) - 4px);
  --obs-focus-ring: 0 0 0 2px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 55%, transparent);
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
  font-size: 0.875rem;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
h1, h2, h3 {
  text-wrap: balance;
  margin: 0;
}
p, li {
  text-wrap: pretty;
}
#root {
  container: observatory / inline-size;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: clamp(0.75rem, 2vw, 1.15rem);
  min-block-size: 100dvh;
}
.obs-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  padding-block-end: 0.75rem;
  border-block-end: 1px solid var(--oc-border, rgba(128, 128, 128, 0.22));
}
.obs-title-stack {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-inline-size: 0;
  flex: 1 1 16rem;
}
.obs-title-group {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  min-inline-size: 0;
}
.obs-title {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.25;
}
.obs-session-context {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-inline-size: 0;
  font-size: 0.78rem;
  color: var(--oc-muted, gray);
}
.obs-session-url {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-inline-size: 0;
}
.obs-controls {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}
.obs-tabs-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  flex-wrap: wrap;
}
.obs-toolbar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.obs-search-wrap {
  flex: 1 1 15rem;
  min-inline-size: 0;
}
.obs-search-wrap .oc-sdk-input {
  text-overflow: ellipsis;
}
.obs-count-label {
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  color: var(--oc-muted, gray);
  white-space: nowrap;
}
@container observatory (inline-size < 32rem) {
  .obs-search-wrap {
    flex-basis: 100%;
  }
}
.obs-pane {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-inline-size: 0;
}
.obs-feed {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.obs-card {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.65rem 0.8rem;
  border-radius: var(--obs-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.22)));
  background: var(--oc-elevated, rgba(128, 128, 128, 0.05));
}
.obs-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.obs-card-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  min-inline-size: 0;
  flex: 1 1 auto;
}
.obs-card-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  flex: 0 0 auto;
}
.obs-section-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.3;
}
.obs-mono {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.78rem;
}
.obs-tabular {
  font-variant-numeric: tabular-nums;
}
.obs-muted {
  color: var(--oc-muted, gray);
  font-size: 0.76rem;
}
.obs-target-preview {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  color: var(--oc-muted, gray);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-inline-size: 28rem;
}
.obs-pre {
  margin: 0;
  padding: 0.55rem 0.7rem;
  border-radius: var(--obs-control-radius);
  background: var(--oc-sdk-field-bg, color-mix(in srgb, var(--oc-fg, currentColor) 5%, transparent));
  box-shadow: inset 0 0 0 0.5px var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.18)));
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-block-size: 16rem;
  overflow-y: auto;
}
.obs-pre[data-tone="error"] {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--oc-error, #ef4444) 40%, transparent);
  color: var(--oc-error-text, #ef4444);
}
.obs-pre[data-tone="error-subtle"] {
  color: var(--oc-error-text, #ef4444);
}
.obs-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.08rem 0.45rem;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 600;
  line-height: 1.35;
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-variant-numeric: tabular-nums;
  background: color-mix(in srgb, var(--oc-fg, currentColor) 8%, transparent);
  color: var(--oc-muted, inherit);
  white-space: nowrap;
}
.obs-pill[data-tone="ok"] {
  background: color-mix(in srgb, var(--oc-success, #22c55e) 15%, transparent);
  color: var(--oc-success-text, #22c55e);
}
.obs-pill[data-tone="error"] {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 16%, transparent);
  color: var(--oc-error-text, #ef4444);
}
.obs-pill[data-tone="warn"] {
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 16%, transparent);
  color: var(--oc-warning-text, #f59e0b);
}
.obs-pill[data-tone="info"] {
  background: color-mix(in srgb, var(--oc-info, var(--oc-primary, #3b82f6)) 16%, transparent);
  color: var(--oc-info-text, var(--oc-primary-text, #3b82f6));
}
.ab-redacted-tag {
  display: inline-flex;
  align-items: center;
  padding: 0 0.3rem;
  margin-inline: 0.08rem;
  border-radius: 4px;
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 14%, transparent);
  color: var(--oc-warning-text, #f59e0b);
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.69rem;
  font-weight: 600;
}
.obs-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  min-block-size: var(--target-size);
  min-inline-size: var(--target-size);
  padding: 0 0.55rem;
  border-radius: var(--obs-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.25)));
  background: var(--oc-sdk-raised-bg, transparent);
  box-shadow: var(--oc-sdk-raised-lift, none);
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font: inherit;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  transition: background 140ms ease-out, border-color 140ms ease-out, color 140ms ease-out;
}
.obs-action-btn:hover:not(:disabled) {
  background-image: linear-gradient(var(--oc-hover, rgba(128, 128, 128, 0.12)), var(--oc-hover, rgba(128, 128, 128, 0.12)));
}
.obs-action-btn:active:not(:disabled) {
  background-image: linear-gradient(var(--oc-active, rgba(128, 128, 128, 0.2)), var(--oc-active, rgba(128, 128, 128, 0.2)));
  box-shadow: none;
}
.obs-action-btn:focus-visible {
  outline: none;
  box-shadow: var(--obs-focus-ring);
}
.obs-action-btn-ghost {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
  color: var(--oc-muted, inherit);
}
.obs-action-btn-ghost:hover:not(:disabled) {
  background: var(--oc-hover, rgba(128, 128, 128, 0.14));
  background-image: none;
  color: var(--oc-fg, inherit);
}
.obs-action-btn[data-copied="true"] {
  border-color: color-mix(in srgb, var(--oc-success, #22c55e) 42%, transparent);
  color: var(--oc-success-text, #22c55e);
}
.obs-action-btn-icon {
  padding-inline: 0.35rem;
}
.obs-details {
  border-radius: var(--obs-control-radius);
  border: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.2)) 80%, transparent);
  background: color-mix(in srgb, var(--oc-fg, currentColor) 2.5%, transparent);
  overflow: hidden;
}
.obs-details > summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.38rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--oc-muted, inherit);
  cursor: pointer;
  user-select: none;
  list-style: none;
}
.obs-details > summary::-webkit-details-marker {
  display: none;
}
.obs-details > summary:hover {
  color: var(--oc-fg, inherit);
  background: var(--oc-hover, rgba(128, 128, 128, 0.08));
}
.obs-details > summary:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 55%, transparent);
}
.obs-details > summary .ab-svg-icon {
  transition: transform 160ms ease-out;
}
.obs-details[open] > summary .ab-svg-icon {
  transform: rotate(180deg);
}
.obs-details-summary-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}
.obs-details-body {
  padding: 0.5rem 0.65rem 0.6rem;
  border-block-start: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.18)) 75%, transparent);
}
.obs-details-body-flush {
  padding: 0;
  border-block-start: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.18)) 75%, transparent);
}
.obs-details-body-flush > .obs-pre {
  border-radius: 0;
  box-shadow: none;
  background: var(--oc-sdk-field-bg, color-mix(in srgb, var(--oc-fg, currentColor) 4%, transparent));
}
.obs-kv-grid {
  display: grid;
  grid-template-columns: minmax(7.5rem, 12rem) minmax(0, 1fr);
  gap: 0.3rem 0.75rem;
  margin: 0;
  font-size: 0.75rem;
}
@container observatory (inline-size < 30rem) {
  .obs-kv-grid {
    grid-template-columns: 1fr;
    gap: 0.15rem;
  }
}
.obs-kv-key {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-weight: 500;
  color: var(--oc-muted, gray);
  overflow-wrap: anywhere;
}
.obs-kv-val {
  margin: 0;
  font-family: var(--oc-mono, ui-monospace, monospace);
  color: var(--oc-fg, inherit);
  overflow-wrap: anywhere;
}
.obs-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
  min-inline-size: 0;
}
@container observatory (inline-size > 54rem) {
  .obs-split[data-has-detail="true"] {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-items: start;
  }
}
.obs-split .obs-pre {
  max-block-size: min(22rem, 52dvh);
}
.obs-table-region {
  container: nettable / inline-size;
  overflow: auto;
  max-inline-size: 100%;
  max-block-size: min(36rem, 70dvh);
  border-radius: var(--obs-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.22)));
  background: var(--oc-bg, transparent);
}
.obs-table-region:focus-visible {
  outline: none;
  box-shadow: var(--obs-focus-ring);
}
.obs-table {
  inline-size: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 0.78rem;
  table-layout: fixed;
}
.obs-table caption {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.obs-table thead {
  position: sticky;
  inset-block-start: 0;
  z-index: 2;
  background: var(--oc-elevated, Canvas);
}
.obs-table thead th {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--oc-muted, gray);
  border-block-end: 1px solid var(--oc-border, rgba(128, 128, 128, 0.22));
}
.obs-table th,
.obs-table td {
  padding: 0.48rem 0.65rem;
  text-align: left;
  border-block-end: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.18)) 75%, transparent);
  vertical-align: middle;
}
.obs-col-url {
  inline-size: auto;
}
.obs-col-method {
  inline-size: 5rem;
}
.obs-col-status {
  inline-size: 5.5rem;
}
.obs-col-type {
  inline-size: 6.5rem;
}
.obs-table tbody th {
  font-weight: 400;
  min-inline-size: 0;
}
.obs-url-cell {
  display: flex;
  flex-direction: column;
  gap: 0.08rem;
  min-inline-size: 0;
}
.obs-url-path {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--oc-fg, inherit);
}
.obs-url-origin {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.7rem;
  color: var(--oc-muted, gray);
}
.obs-table tbody tr:last-child > * {
  border-block-end: 0;
}
.obs-table tbody tr {
  cursor: pointer;
  transition: background 110ms ease-out;
}
.obs-table tbody tr:hover {
  background: var(--oc-hover, rgba(128, 128, 128, 0.1));
}
.obs-table tbody tr:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 60%, transparent);
}
.obs-table tbody tr[data-selected="true"] {
  background: var(--oc-selection, rgba(59, 130, 246, 0.2));
}
.obs-table tbody tr[data-selected="true"] .obs-url-path {
  color: var(--oc-selection-fg, var(--oc-fg, inherit));
}
@container nettable (inline-size < 28rem) {
  .obs-table {
    table-layout: auto;
  }
  .obs-table,
  .obs-table thead,
  .obs-table tbody,
  .obs-table tr,
  .obs-table th,
  .obs-table td {
    display: block;
  }
  .obs-table thead {
    display: none;
  }
  .obs-table tbody tr {
    margin: 0.45rem;
    border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.24)));
    border-radius: var(--obs-control-radius);
    overflow: hidden;
  }
  .obs-table th,
  .obs-table td {
    padding: 0.34rem 0.55rem;
  }
  .obs-table tbody th {
    position: sticky;
    inset-block-start: 0;
    z-index: 1;
    background: var(--oc-elevated, Canvas);
    font-weight: 500;
  }
  .obs-url-path {
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .obs-table td[data-col] {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .obs-table td[data-col]::before {
    content: attr(data-col);
    font-size: 0.72rem;
    font-weight: 500;
    color: var(--oc-muted, gray);
  }
}
.obs-repl-box {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.75rem;
  border-radius: var(--obs-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.24)));
  background: var(--oc-elevated, rgba(128, 128, 128, 0.05));
}
.obs-repl-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.obs-repl-out-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.obs-har-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.4rem 0.65rem;
  border-radius: var(--obs-control-radius);
  background: color-mix(in srgb, var(--oc-error, #ef4444) 10%, transparent);
  color: var(--oc-error-text, #ef4444);
  font-size: 0.76rem;
}
.obs-har-dot {
  inline-size: 7px;
  block-size: 7px;
  border-radius: 999px;
  background: var(--oc-error, #ef4444);
  display: inline-block;
  flex: 0 0 auto;
}
.obs-detail-url-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  padding: 0.42rem 0.55rem;
  border-radius: var(--obs-control-radius);
  background: var(--oc-sdk-field-bg, color-mix(in srgb, var(--oc-fg, currentColor) 4%, transparent));
  box-shadow: inset 0 0 0 0.5px var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.18)));
}
.obs-detail-url-text {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.74rem;
  overflow-wrap: anywhere;
  min-inline-size: 0;
  flex: 1 1 auto;
}
.obs-cookie-row {
  display: grid;
  grid-template-columns: minmax(7rem, 11rem) minmax(0, 1fr) auto;
  gap: 0.45rem 0.75rem;
  align-items: start;
  padding: 0.45rem 0;
  border-block-end: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.16)) 80%, transparent);
  font-size: 0.76rem;
}
.obs-cookie-row:last-child {
  border-block-end: 0;
  padding-block-end: 0;
}
.obs-cookie-flags {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  flex-wrap: wrap;
}
@container observatory (inline-size < 34rem) {
  .obs-cookie-row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
`,N=Ro(),Gr=document.querySelector("#root"),dr=document.createElement("style");dr.textContent=Dr;document.head.appendChild(dr);var mt=null,ie="activity",Bt="",Ke="all",Ft="",De="all",Ko="",zt="",jo="",lt="({ title: document.title, url: location.href })",Dt=!1,le=null,ue=null,I={state:{sessions:[],activeSession:null,sessionPinned:!1,mode:"viewport",viewportPreset:"fit",customViewport:{width:1280,height:800},viewerScale:1,selectCompatibility:!1,harRecording:!1,lastHarPath:null,dashboardUrl:"http://localhost:4848",dashboardRunning:!1,controller:"none",viewGeneration:1,recentActivity:[],recentConsole:[]},activity:[],consoleEvents:[]},Ce=[],Se=null,te=null,Wo=!1,Kt,Jo,_e,pr,qo,je,rt,Qo,Yo,Gt,We,st,Zo,en,Ht,Je,jt,ur,ke,ye,dt,pt,at,Er,Ie,Vt,it,ut,Et,ct,ar,qe,mr;async function Ne(e,n,t){let s=await N.serviceRequest({method:e,path:n,...t!==void 0?{body:JSON.stringify(t)}:{}}),o=s.body?JSON.parse(s.body):{};if(s.status>=400)throw Error(o.message||`Request ${n} failed (${s.status})`);return o}function de(){return mt??I.state.activeSession??I.state.sessions[0]?.session??null}function tn(e,n,t){N.writeClipboard(e).then(()=>(zo(n,je,!0),N.toast({kind:"success",message:t}))).catch((s)=>{zo(n,je,!1),N.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}function Ge(){let e=te?te.cookies.length+Object.keys(te.localStorage).length+Object.keys(te.sessionStorage).length:0;qo.update({activeId:ie,items:[{id:"activity",label:"Activity",count:I.activity.length},{id:"console",label:"Console",count:I.consoleEvents.length},{id:"network",label:"Network",...Ce.length?{count:Ce.length}:{}},{id:"storage",label:"Storage",...e?{count:e}:{}}]})}async function $t(){try{let e=de(),n=e?`?session=${encodeURIComponent(e)}`:"";if(I=await Ne("GET",`/api/observatory${n}`),!mt&&I.state.activeSession)mt=I.state.activeSession;if(ie==="network")await Xt();else if(ie==="storage")await on();rn()}catch(e){await N.toast({kind:"error",message:e instanceof Error?e.message:String(e)})}}async function Xt(e=!1){let n=de();if(!n){Ce=[],Se=null,ue=null,be(),Ge();return}try{let t=new URLSearchParams({session:n});if(zt)t.set("type",zt);if(e)t.set("clear","1");if(Ce=(await Ne("GET",`/api/network?${t.toString()}`)).requests,e)Se=null,ue=null;be(),Ge()}catch(t){N.toast({kind:"error",message:t instanceof Error?t.message:String(t)})}}async function ir(e){let n=de();if(!n)return;ue=e,be();try{let t=new URLSearchParams({session:n,requestId:e}),s=await Ne("GET",`/api/network/detail?${t.toString()}`);if(ue===e)ue=null,Se=s.detail,be()}catch(t){if(ue===e)ue=null,be();N.toast({kind:"error",message:t instanceof Error?t.message:String(t)})}}async function on(){let e=de();if(!e){te=null,Wt(),Ge();return}try{te=(await Ne("GET",`/api/storage?session=${encodeURIComponent(e)}`)).storage,Wt(),Ge()}catch(n){N.toast({kind:"error",message:n instanceof Error?n.message:String(n)})}}function cr(){if(Dt||!de())return;if(!lt.trim())return;Dt=!0,jt.update({label:"Evaluating…",loading:!0,disabled:!0}),Ne("POST","/api/eval",{session:de(),expression:lt}).then((e)=>{let n=ot(e.output);le={ok:e.ok,text:n.formatted},Ue()}).catch((e)=>{let n=e instanceof Error?e.message:String(e);le={ok:!1,text:n},Ue(),N.toast({kind:"error",message:n})}).finally(()=>{Dt=!1,jt.update({label:"Evaluate JS",loading:!1,disabled:!de()})})}function Hr(){je=document.createElement("span"),je.className="ab-sr-only",je.setAttribute("role","status");let e=document.createElement("header");e.className="obs-header";let n=document.createElement("div");n.className="obs-title-stack";let t=document.createElement("div");t.className="obs-title-group";let s=document.createElement("h1");s.className="obs-title",s.textContent="Agent Browser Observatory";let o=document.createElement("span");Jo=Xo(o,{label:"Idle",tone:"neutral"}),t.append(s,o),_e=document.createElement("div"),_e.className="obs-session-context",_e.hidden=!0,n.append(t,_e);let i=document.createElement("div");i.className="obs-controls";let c=document.createElement("div");Kt=ze(c,{value:"",options:[{id:"",label:"No active session"}],placeholder:"Select session",onChange:(m)=>{mt=m||null,Se=null,ue=null,Kt.update({value:m}),$t()}});let p=document.createElement("span"),u=!1,E=ae(p,{label:"New Session",variant:"outline",size:"sm",onClick:()=>{if(u)return;let m=tr(I.state.sessions.map((oe)=>oe.session));u=!0,E.update({label:"Launching…",loading:!0,disabled:!0}),Ne("POST","/api/session/create",{session:m,url:"https://example.com"}).then((oe)=>(mt=oe.activeSession??m,$t())).catch((oe)=>{N.toast({kind:"error",message:oe instanceof Error?oe.message:String(oe)})}).finally(()=>{u=!1,E.update({label:"New Session",loading:!1,disabled:!1})})}}),_=document.createElement("span");ae(_,{label:"Refresh",variant:"outline",size:"sm",onClick:()=>void $t()});let y=document.createElement("span");pr=ae(y,{label:":4848 Dashboard",variant:"outline",size:"sm",onClick:()=>{Ne("POST","/api/dashboard/start",{}).then(async(m)=>{if(m.running)await N.openUrl(m.url);else await N.toast({kind:"error",message:m.error||"Failed to launch :4848 dashboard"})}).catch((m)=>{N.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),i.append(c,p,_,y),e.append(n,i);let x=document.createElement("div");x.className="obs-tabs-row",qo=Vo(x,{items:[{id:"activity",label:"Activity",count:0},{id:"console",label:"Console",count:0},{id:"network",label:"Network"},{id:"storage",label:"Storage"}],activeId:ie,trackBackground:!0,onChange:(m)=>{if(ie=m,qo.update({activeId:ie}),lr(),ie==="network")Xt();if(ie==="storage")on()}}),rt=document.createElement("section"),rt.className="obs-pane";let h=document.createElement("div");h.className="obs-toolbar";let b=document.createElement("div");b.className="obs-search-wrap",Qo=Fe(b,{value:Bt,placeholder:"Filter commands, @eN refs, URLs, or payloads…",onChange:(m)=>{Bt=m,Qo.update({value:m}),_t()}});let g=document.createElement("div");Yo=ze(g,{value:Ke,options:[{id:"all",label:"All statuses"},{id:"ok",label:"Succeeded"},{id:"error",label:"Failed"},{id:"running",label:"Running"}],onChange:(m)=>{Ke=m,Yo.update({value:m}),_t()}}),Gt=document.createElement("span"),Gt.className="obs-count-label",h.append(b,g,Gt),We=document.createElement("div"),We.className="obs-feed",rt.append(h,We),st=document.createElement("section"),st.className="obs-pane";let R=document.createElement("div");R.className="obs-repl-box";let Q=document.createElement("div");Q.className="obs-repl-head";let U=document.createElement("h2");U.className="obs-section-title",U.append(me("terminal",14),document.createTextNode("Live JavaScript REPL"));let v=document.createElement("span");v.className="obs-muted";let w=document.createElement("kbd");w.className="ab-kbd",w.textContent="⌘↵",v.append(w,document.createTextNode(" to evaluate in active tab")),Q.append(U,v);let X=document.createElement("div"),j=Po(X,{value:lt,placeholder:"Enter JavaScript expression…",multiline:!0,rows:2,mono:!0,onChange:(m)=>{lt=m,j.update({value:m})}});X.querySelector("textarea")?.setAttribute("aria-label","JavaScript expression to evaluate in active tab"),X.addEventListener("keydown",(m)=>{if((m.metaKey||m.ctrlKey)&&m.key==="Enter")m.preventDefault(),cr()});let W=document.createElement("div");W.className="obs-controls";let Y=document.createElement("span");jt=ae(Y,{label:"Evaluate JS",variant:"default",size:"sm",onClick:()=>cr()});let ne=document.createElement("span");ur=ae(ne,{label:"Attach Result",variant:"outline",size:"sm",disabled:!0,onClick:()=>{if(!le)return;N.attach({providerId:"agent-browser",id:`repl-${Date.now()}`,title:`JS Eval (${de()??"browser"})`,url:"http://localhost:4848",text:`### Browser JS Evaluation (\`${de()??"default"}\`)
\`\`\`js
${lt}
\`\`\`
**Result**:
\`\`\`json
${le.text}
\`\`\``}).then(()=>N.toast({kind:"success",message:"Attached REPL output to chat"})).catch((m)=>{N.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),ke=document.createElement("button"),ke.type="button",ke.className="obs-action-btn obs-action-btn-ghost",ke.textContent="Clear",ke.hidden=!0,ke.addEventListener("click",()=>{le=null,Ue()}),W.append(Y,ne,ke),ye=document.createElement("div"),ye.style.display="flex",ye.style.flexDirection="column",ye.style.gap="0.35rem",ye.hidden=!0;let Z=document.createElement("div");Z.className="obs-repl-out-head",dt=document.createElement("span"),dt.className="obs-pill";let D=document.createElement("button");D.type="button",D.className="obs-action-btn obs-action-btn-ghost",D.append(me("copy",12),document.createTextNode("Copy")),D.addEventListener("click",()=>{if(!le)return;tn(le.text,D,"Copied REPL output")}),Z.append(dt,D),pt=document.createElement("pre"),pt.className="obs-pre",ye.append(Z,pt),R.append(Q,X,W,ye);let l=document.createElement("div");l.className="obs-toolbar";let d=document.createElement("div");d.className="obs-search-wrap",Zo=Fe(d,{value:Ft,placeholder:"Filter console output and page exceptions…",onChange:(m)=>{Ft=m,Zo.update({value:m}),Ue()}});let re=document.createElement("div");en=ze(re,{value:De,options:[{id:"all",label:"All levels"},{id:"error",label:"Errors & exceptions"},{id:"warn",label:"Warnings"},{id:"log",label:"Logs & info"}],onChange:(m)=>{De=m,en.update({value:m}),Ue()}}),Ht=document.createElement("span"),Ht.className="obs-count-label",l.append(d,re,Ht),Je=document.createElement("div"),Je.className="obs-feed",st.append(R,l,Je),at=document.createElement("section"),at.className="obs-pane";let he=document.createElement("div");he.className="obs-toolbar";let ge=document.createElement("div");ge.className="obs-search-wrap";let St=Fe(ge,{value:Ko,placeholder:"Filter request URL or method…",onChange:(m)=>{Ko=m,St.update({value:m}),be()}}),Qe=document.createElement("div"),se=ze(Qe,{value:zt,options:[{id:"",label:"All types"},{id:"xhr,fetch",label:"XHR / Fetch"},{id:"document",label:"Document"},{id:"script,stylesheet",label:"JS / CSS"}],onChange:(m)=>{zt=m,se.update({value:m}),Xt()}}),Ye=document.createElement("span");ae(Ye,{label:"Clear",variant:"outline",size:"sm",onClick:()=>void Xt(!0)});let M=document.createElement("span");Er=ae(M,{label:"Start HAR Capture",variant:"outline",size:"sm",onClick:()=>{Ne("POST","/api/har/toggle",{session:de()}).then((m)=>{if(I={...I,state:m},be(),!m.harRecording&&m.lastHarPath)N.toast({kind:"success",message:`Saved HAR to ${m.lastHarPath}`})}).catch((m)=>{N.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),Vt=document.createElement("span"),Vt.className="obs-count-label",he.append(ge,Qe,Ye,M,Vt),Ie=document.createElement("div"),Ie.className="obs-har-banner",Ie.hidden=!0,it=document.createElement("div"),it.className="obs-split";let Oe=document.createElement("div");Oe.className="obs-table-region",Oe.tabIndex=0,Oe.setAttribute("role","region"),Oe.setAttribute("aria-labelledby","obs-net-caption");let J=document.createElement("table");J.className="obs-table",J.innerHTML=`
    <caption id="obs-net-caption">Captured browser network requests</caption>
    <thead>
      <tr>
        <th scope="col" class="obs-col-url">Request</th>
        <th scope="col" class="obs-col-method">Method</th>
        <th scope="col" class="obs-col-status">Status</th>
        <th scope="col" class="obs-col-type">Type</th>
      </tr>
    </thead>
  `,ut=document.createElement("tbody"),J.appendChild(ut),Oe.appendChild(J),Et=document.createElement("div"),it.append(Oe,Et),at.append(he,Ie,it),ct=document.createElement("section"),ct.className="obs-pane";let L=document.createElement("div");L.className="obs-toolbar";let G=document.createElement("div");G.className="obs-search-wrap",ar=Fe(G,{value:jo,placeholder:"Filter cookies, localStorage, or sessionStorage keys…",onChange:(m)=>{jo=m,ar.update({value:m}),Wt()}});let He=document.createElement("span");ae(He,{label:"Reload Storage",variant:"outline",size:"sm",onClick:()=>void on()});let Ze=document.createElement("span");mr=ae(Ze,{label:"Attach Summary",variant:"outline",size:"sm",disabled:!0,onClick:()=>{if(!te)return;let m=[`### Browser Storage Summary (\`${te.session}\`)`,`- **Cookies**: ${te.cookies.length} (${te.cookies.map((oe)=>oe.name).join(", ")||"none"})`,`- **localStorage keys**: ${Object.keys(te.localStorage).join(", ")||"none"}`,`- **sessionStorage keys**: ${Object.keys(te.sessionStorage).join(", ")||"none"}`].join(`
`);N.attach({providerId:"agent-browser",id:`stor-${Date.now()}`,title:`Storage (${te.session})`,url:"http://localhost:4848",text:m}).then(()=>N.toast({kind:"success",message:"Attached storage summary to chat"})).catch((oe)=>{N.toast({kind:"error",message:oe instanceof Error?oe.message:String(oe)})})}}),L.append(G,He,Ze),qe=document.createElement("div"),qe.className="obs-feed",ct.append(L,qe),Gr.append(je,e,x,rt,st,at,ct),document.addEventListener("keydown",(m)=>{if(m.key==="Escape"&&ie==="network"&&Se)Se=null,ue=null,be()}),lr()}function lr(){rt.hidden=ie!=="activity",st.hidden=ie!=="console",at.hidden=ie!=="network",ct.hidden=ie!=="storage"}function rn(){if(!Wo)return;let e=de(),n=I.state.sessions.find((t)=>t.session===e)??null;if(I.state.sessions.length===0)Kt.update({value:"",options:[{id:"",label:"No active session"}],disabled:!0}),Jo.update({label:"No sessions running",tone:"neutral"}),_e.hidden=!0;else if(Kt.update({value:e??I.state.sessions[0].session,options:I.state.sessions.map((t)=>({id:t.session,label:t.session,hint:`${t.engine} · ${t.viewportWidth}×${t.viewportHeight}`})),disabled:!1}),Jo.update({label:n?`${n.connected?"Live":"Idle"} · ${n.viewportWidth}×${n.viewportHeight}`:"Ready",tone:n?.connected?"success":"neutral"}),n&&(n.url||n.title)){_e.hidden=!1,_e.replaceChildren(),_e.appendChild(me("globe",13));let t=document.createElement("span");if(t.className="obs-session-url",t.textContent=n.title?`${n.title} — ${n.url||"about:blank"}`:n.url,t.title=n.url||n.title,_e.appendChild(t),n.errorCount>0){let s=document.createElement("span");s.className="obs-pill",s.dataset.tone="error",s.textContent=`${n.errorCount} err`,_e.appendChild(s)}if(n.warningCount>0){let s=document.createElement("span");s.className="obs-pill",s.dataset.tone="warn",s.textContent=`${n.warningCount} warn`,_e.appendChild(s)}}else _e.hidden=!0;pr.update({label:I.state.dashboardRunning?":4848 (Live)":":4848 Dashboard",variant:I.state.dashboardRunning?"default":"outline"}),jt.update({disabled:Dt||!e}),Ge(),_t(),Ue(),be(),Wt()}function _t(){We.replaceChildren();let e=Bt.trim().toLowerCase(),n=I.activity.length,t=[...I.activity].reverse().filter((o)=>{if(Ke!=="all"&&o.status!==Ke)return!1;if(!e)return!0;return o.action.toLowerCase().includes(e)||JSON.stringify(o.params).toLowerCase().includes(e)||(o.dataPreview?.toLowerCase().includes(e)??!1)}),s=Boolean(e)||Ke!=="all";if(Gt.textContent=s?`${t.length} of ${n}`:`${n} command${n===1?"":"s"}`,t.length===0){tt(We,{title:I.state.sessions.length===0?"No browser sessions active":s?"No commands match your filter":"No commands recorded yet",body:s?"Clear the search or status filter to view all recorded commands.":"Every agent-browser CLI or provider command streams here in real time with its @eN selector, duration, and return payload.",...s?{action:{label:"Clear filters",onClick:()=>{Bt="",Ke="all",Qo.update({value:""}),Yo.update({value:"all"}),_t()}}}:{}});return}for(let o of t.slice(0,120)){let i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let p=document.createElement("div");p.className="obs-card-meta";let u=document.createElement("span");u.className="obs-pill",u.dataset.tone=o.status==="error"?"error":o.status==="ok"?"ok":"info",u.textContent=o.status==="running"?"RUN":o.status.toUpperCase();let E=document.createElement("strong");E.className="obs-mono",E.textContent=o.action;let _=er(o.params.selector??o.params.url??o.params.key);if(p.append(u,E),_){let U=document.createElement("span");U.className="obs-target-preview",U.textContent=_,U.title=_,p.appendChild(U)}let y=document.createElement("div");y.className="obs-card-actions";let x=document.createElement("span");x.className="obs-muted obs-mono obs-tabular",x.textContent=o.durationMs!==null?`${o.durationMs}ms`:"running…";let h=document.createElement("span");h.className="obs-muted obs-mono obs-tabular",h.textContent=Fo(o.finishedAt??o.startedAt);let b=document.createElement("button");b.type="button",b.className="obs-action-btn",b.append(me("attach",12),document.createTextNode("Attach to Chat")),b.addEventListener("click",()=>{let U=[`### agent-browser Command (\`${o.session}\`)`,`- **Action**: \`${o.action}\``,`- **Params**: \`${JSON.stringify(o.params)}\``,`- **Status**: **${o.status.toUpperCase()}**${o.durationMs!==null?` (${o.durationMs}ms)`:""}`,...o.dataPreview?[`- **Payload**:
\`\`\`json
${o.dataPreview}
\`\`\``]:[]].join(`
`);N.attach({providerId:"agent-browser",id:`obs-act-${o.id}`,title:`${o.action} (${o.status})`,url:"http://localhost:4848",text:U}).then(()=>N.toast({kind:"success",message:`Attached ${o.action} to chat`})).catch((v)=>{N.toast({kind:"error",message:v instanceof Error?v.message:String(v)})})}),y.append(x,h,b),c.append(p,y),i.appendChild(c);let g=Object.keys(o.params).filter((U)=>U!=="action"&&U!=="id"),R=g.length>0,Q=Boolean(o.dataPreview);if(R||Q){let U=document.createElement("details");if(U.className="obs-details",o.status==="error")U.open=!0;let v=document.createElement("summary"),w=[];if(R)w.push(`Params (${g.slice(0,3).join(", ")}${g.length>3?"…":""})`);if(Q)w.push(o.status==="error"?"Error detail":"Result");v.append(document.createTextNode(w.join(" · ")),me("chevronDown",13)),U.appendChild(v);let X=document.createElement("div");if(X.className="obs-details-body",X.style.display="flex",X.style.flexDirection="column",X.style.gap="0.4rem",R){let j=Object.fromEntries(g.map((Y)=>[Y,o.params[Y]])),W=document.createElement("pre");W.className="obs-pre",W.textContent=JSON.stringify(j,null,2),X.appendChild(W)}if(o.dataPreview){let j=document.createElement("pre");if(j.className="obs-pre",o.status==="error")j.dataset.tone="error";j.textContent=ot(o.dataPreview).formatted,X.appendChild(j)}U.appendChild(X),i.appendChild(U)}We.appendChild(i)}}function Ue(){if(ur.update({disabled:!le}),ke.hidden=!le,le)ye.hidden=!1,dt.dataset.tone=le.ok?"ok":"error",dt.textContent=le.ok?"RESULT":"ERROR",pt.dataset.tone=le.ok?"":"error",pt.textContent=le.text;else ye.hidden=!0;Je.replaceChildren();let e=Ft.trim().toLowerCase(),n=I.consoleEvents.length,t=[...I.consoleEvents].reverse().filter((o)=>{if(De==="error"&&o.level!=="error"&&o.kind!=="page_error")return!1;if(De==="warn"&&o.level!=="warn")return!1;if(De==="log"&&o.level!=="log"&&o.level!=="info"&&o.level!=="debug")return!1;if(!e)return!0;return Bo(o).toLowerCase().includes(e)}),s=Boolean(e)||De!=="all";if(Ht.textContent=s?`${t.length} of ${n}`:`${n} event${n===1?"":"s"}`,t.length===0){tt(Je,{title:s?"No matching console entries":"Console is clean",body:s?"Clear the search query or level filter to view all captured console entries.":"Console messages and uncaught page exceptions stream here automatically.",...s?{action:{label:"Clear filters",onClick:()=>{Ft="",De="all",Zo.update({value:""}),en.update({value:"all"}),Ue()}}}:{}});return}for(let o of t.slice(0,120)){let i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let p=document.createElement("div");p.className="obs-card-meta";let u=document.createElement("span");u.className="obs-pill",u.dataset.tone=o.kind==="page_error"||o.level==="error"?"error":o.level==="warn"?"warn":o.level==="info"?"info":"",u.textContent=o.kind==="page_error"?"EXCEPTION":o.level.toUpperCase();let E=document.createElement("span");E.className="obs-muted obs-mono obs-tabular";let _=[];if(o.line!==null)_.push(`line ${o.line}${o.column!==null?`:${o.column}`:""}`);let y=Fo(o.timestamp);if(y)_.push(y);E.textContent=_.join(" · "),p.append(u,E);let x=Bo(o),h=document.createElement("button");h.type="button",h.className="obs-action-btn",h.append(me("attach",12),document.createTextNode("Attach to Chat")),h.addEventListener("click",()=>{N.attach({providerId:"agent-browser",id:`obs-con-${o.seq}`,title:`[${o.level.toUpperCase()}] ${o.text.slice(0,44)}`,url:"http://localhost:4848",text:`### Browser Console (${o.session})
\`\`\`text
${x}
\`\`\``}).then(()=>N.toast({kind:"success",message:"Attached console entry to chat"})).catch((g)=>{N.toast({kind:"error",message:g instanceof Error?g.message:String(g)})})}),c.append(p,h);let b=document.createElement("pre");if(b.className="obs-pre",o.kind==="page_error"||o.level==="error")b.dataset.tone="error-subtle";b.textContent=x,i.append(c,b),Je.appendChild(i)}}function nn(e){if(Object.keys(e).length===0){let s=document.createElement("div");return s.className="obs-muted",s.textContent="None",s}let t=document.createElement("dl");t.className="obs-kv-grid";for(let[s,o]of Object.entries(e)){let i=document.createElement("dt");i.className="obs-kv-key",i.textContent=s;let c=document.createElement("dd");c.className="obs-kv-val",nt(c,o),t.append(i,c)}return t}function be(){let e=Boolean(de());if(Er.update({label:I.state.harRecording?"Stop HAR Capture":"Start HAR Capture",variant:I.state.harRecording?"destructive":"outline",disabled:!e}),I.state.harRecording){Ie.hidden=!1,Ie.replaceChildren();let o=document.createElement("span");o.style.display="inline-flex",o.style.alignItems="center",o.style.gap="0.45rem";let i=document.createElement("span");i.className="obs-har-dot",i.setAttribute("aria-hidden","true"),o.append(i,document.createTextNode("Recording HAR capture — click Stop HAR Capture to save the archive.")),Ie.appendChild(o)}else Ie.hidden=!0;ut.replaceChildren();let n=Ko.trim().toLowerCase(),t=[...Ce].reverse().filter((o)=>{if(!n)return!0;return o.url.toLowerCase().includes(n)||o.method.toLowerCase().includes(n)||o.resourceType.toLowerCase().includes(n)});if(Vt.textContent=n?`${t.length} of ${Ce.length}`:`${Ce.length} request${Ce.length===1?"":"s"}`,t.length===0){let o=document.createElement("tr");o.style.cursor="default";let i=document.createElement("td");i.colSpan=4,i.className="obs-muted",i.style.padding="1.25rem 0.75rem",i.style.textAlign="center",i.textContent=n?"No network requests match your filter.":"No network requests recorded yet. Navigate or trigger page activity to inspect traffic.",o.appendChild(i),ut.appendChild(o)}else for(let o of t.slice(0,150)){let i=(ue??Se?.requestId)===o.requestId,c=document.createElement("tr");c.tabIndex=0,c.dataset.selected=i?"true":"false",c.setAttribute("aria-selected",i?"true":"false"),c.addEventListener("click",()=>void ir(o.requestId)),c.addEventListener("keydown",(R)=>{if(R.key==="Enter"||R.key===" ")R.preventDefault(),ir(o.requestId)});let p=document.createElement("th");p.scope="row",p.className="obs-mono",p.title=o.url;let{origin:u,path:E}=sr(o.url),_=document.createElement("div");_.className="obs-url-cell";let y=document.createElement("span");if(y.className="obs-url-path",nt(y,E),_.appendChild(y),u){let R=document.createElement("span");R.className="obs-url-origin",R.textContent=u,_.appendChild(R)}p.appendChild(_);let x=document.createElement("td");x.dataset.col="Method",x.className="obs-mono",x.textContent=o.method;let h=document.createElement("td");h.dataset.col="Status";let b=document.createElement("span");b.className="obs-pill",b.dataset.tone=o.status===null?"":o.status>=400?"error":o.status>=200&&o.status<300?"ok":"warn",b.textContent=o.status===null?"pending":String(o.status),h.appendChild(b);let g=document.createElement("td");g.dataset.col="Type",g.className="obs-muted",g.textContent=o.resourceType,c.append(p,x,h,g),ut.appendChild(c)}Et.replaceChildren();let s=Boolean(Se||ue);if(it.dataset.hasDetail=s?"true":"false",ue&&!Se){let o=document.createElement("article");o.className="obs-card";let i=document.createElement("div");i.className="obs-muted",i.textContent="Loading request details…",o.appendChild(i),Et.appendChild(o);return}if(Se){let o=Se,i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let p=document.createElement("div");p.className="obs-card-meta";let u=document.createElement("strong");u.className="obs-mono",u.textContent=o.method;let E=document.createElement("span");if(E.className="obs-pill",E.dataset.tone=o.status===null?"":o.status>=400?"error":o.status>=200&&o.status<300?"ok":"warn",E.textContent=o.status===null?"pending":String(o.status),p.append(u,E),o.mimeType||o.resourceType){let v=document.createElement("span");v.className="obs-muted obs-mono",v.textContent=o.mimeType||o.resourceType,p.appendChild(v)}let _=document.createElement("div");_.className="obs-card-actions";let y=document.createElement("button");y.type="button",y.className="obs-action-btn",y.append(me("attach",12),document.createTextNode("Attach Request to Chat")),y.addEventListener("click",()=>{let v=[`### Network Request (\`${o.method} ${o.status??"pending"}\`)`,`- **URL**: ${o.url}`,`- **Headers**: \`${JSON.stringify(o.headers)}\``,...o.postData?[`- **Request Body**:
\`\`\`
${o.postData.slice(0,2000)}
\`\`\``]:[],...o.responseBody?[`- **Response Body**:
\`\`\`
${o.responseBody.slice(0,3000)}
\`\`\``]:[]].join(`
`);N.attach({providerId:"agent-browser",id:`net-${o.requestId}`,title:`${o.method} ${o.status??""} ${o.url.slice(0,36)}`,url:o.url.startsWith("http")?o.url:"http://localhost:4848",text:v}).then(()=>N.toast({kind:"success",message:"Attached network request to chat"})).catch((w)=>{N.toast({kind:"error",message:w instanceof Error?w.message:String(w)})})});let x=document.createElement("button");x.type="button",x.className="obs-action-btn obs-action-btn-ghost obs-action-btn-icon",x.setAttribute("aria-label","Close request inspector"),x.title="Close (Esc)",x.appendChild(me("close",14)),x.addEventListener("click",()=>{Se=null,ue=null,be()}),_.append(y,x),c.append(p,_);let h=document.createElement("div");h.className="obs-detail-url-bar";let b=document.createElement("div");b.className="obs-detail-url-text",nt(b,o.url);let g=document.createElement("button");g.type="button",g.className="obs-action-btn obs-action-btn-ghost obs-action-btn-icon",g.setAttribute("aria-label","Copy request URL"),g.title="Copy redacted URL",g.appendChild(me("copy",13)),g.addEventListener("click",()=>{tn(o.url,g,"Copied request URL")}),h.append(b,g),i.append(c,h);let R=(v,w,X,j={})=>{let W=document.createElement("details");W.className="obs-details",W.open=X;let Y=document.createElement("summary"),ne=document.createElement("span");ne.textContent=v;let Z=document.createElement("span");if(Z.className="obs-details-summary-actions",j.copyPayload){let l=j.copyPayload,d=document.createElement("button");d.type="button",d.className="obs-action-btn obs-action-btn-ghost",d.style.minBlockSize="22px",d.style.padding="0 0.42rem",d.style.fontSize="0.71rem",d.append(me("copy",11),document.createTextNode("Copy")),d.addEventListener("click",(re)=>{re.preventDefault(),re.stopPropagation(),tn(l,d,`Copied ${v}`)}),Z.appendChild(d)}Z.appendChild(me("chevronDown",13)),Y.append(ne,Z),W.appendChild(Y);let D=document.createElement("div");return D.className=j.flush?"obs-details-body-flush":"obs-details-body",D.appendChild(w),W.appendChild(D),W};if(o.responseBody){let v=ot(o.responseBody),w=document.createElement("pre");w.className="obs-pre",w.textContent=v.formatted,i.appendChild(R(v.isJson?"Response Body (JSON)":"Response Body",w,!0,{copyPayload:v.formatted,flush:!0}))}if(o.postData){let v=ot(o.postData),w=document.createElement("pre");w.className="obs-pre",w.textContent=v.formatted,i.appendChild(R(v.isJson?"Request Body (JSON)":"Request Body",w,!0,{copyPayload:v.formatted,flush:!0}))}let Q=Object.keys(o.headers).length;i.appendChild(R(`Request Headers (${Q})`,nn(o.headers),!o.responseBody));let U=Object.keys(o.responseHeaders).length;i.appendChild(R(`Response Headers (${U})`,nn(o.responseHeaders),!o.responseBody)),Et.appendChild(i)}}function Wt(){if(mr.update({disabled:!te}),qe.replaceChildren(),!te){tt(qe,{title:"No storage loaded",body:"Select an active session to inspect credential-redacted cookies, localStorage, and sessionStorage."});return}let e=jo.trim().toLowerCase(),n=te.cookies.filter((u)=>!e||u.name.toLowerCase().includes(e)||u.domain.toLowerCase().includes(e)||u.value.toLowerCase().includes(e)),t=document.createElement("article");t.className="obs-card";let s=document.createElement("div");s.className="obs-card-head";let o=document.createElement("h2");o.className="obs-section-title";let i=document.createElement("span");i.className="obs-pill",i.textContent=String(n.length),o.append(document.createTextNode("Cookies"),i);let c=document.createElement("span");if(c.className="obs-muted",c.textContent="Sensitive & HttpOnly values are redacted",s.append(o,c),t.appendChild(s),n.length===0){let u=document.createElement("div");u.className="obs-muted",u.textContent=e?"No cookies match your filter.":"No cookies set on the current origin.",t.appendChild(u)}else{let u=document.createElement("div");for(let E of n){let _=document.createElement("div");_.className="obs-cookie-row";let y=document.createElement("div"),x=document.createElement("div");x.className="obs-mono",x.style.fontWeight="600",x.textContent=E.name;let h=document.createElement("div");h.className="obs-muted obs-mono",h.textContent=`${E.domain}${E.path}`,y.append(x,h);let b=document.createElement("div");b.className="obs-mono",nt(b,E.value);let g=document.createElement("div");if(g.className="obs-cookie-flags",E.httpOnly){let R=document.createElement("span");R.className="obs-pill",R.textContent="HttpOnly",g.appendChild(R)}if(E.secure){let R=document.createElement("span");R.className="obs-pill",R.dataset.tone="ok",R.textContent="Secure",g.appendChild(R)}if(E.sameSite){let R=document.createElement("span");R.className="obs-pill",R.textContent=`SameSite=${E.sameSite}`,g.appendChild(R)}_.append(y,b,g),u.appendChild(_)}t.appendChild(u)}let p=(u,E)=>{let _=Object.entries(E).filter(([b,g])=>!e||b.toLowerCase().includes(e)||g.toLowerCase().includes(e)),y=document.createElement("article");y.className="obs-card";let x=document.createElement("h2");x.className="obs-section-title";let h=document.createElement("span");if(h.className="obs-pill",h.textContent=String(_.length),x.append(document.createTextNode(u),h),y.appendChild(x),_.length===0){let b=document.createElement("div");b.className="obs-muted",b.textContent=e?`No ${u} entries match your filter.`:"Empty",y.appendChild(b)}else y.appendChild(nn(Object.fromEntries(_)));return y};qe.append(t,p("localStorage",te.localStorage),p("sessionStorage",te.sessionStorage))}N.onReady((e)=>{if(yo(e,document.documentElement),!Wo)Wo=!0,Hr(),$t();else rn()});N.onServiceEvent((e)=>{if(e.topic==="state"&&e.data&&typeof e.data==="object"){I={...I,state:e.data},rn();return}if(e.topic==="activity"&&e.data&&typeof e.data==="object"){let n=e.data;if(n.session===de()){let t=I.activity.findIndex((o)=>o.id===n.id),s=t>=0?I.activity.map((o,i)=>i===t?n:o):[...I.activity,n];if(I={...I,activity:s},ie==="activity")_t();Ge()}return}if(e.topic==="console"&&e.data&&typeof e.data==="object"){let n=e.data;if(n.session===de()){if(I={...I,consoleEvents:[...I.consoleEvents,n]},ie==="console")Ue();Ge()}}});})();
