(()=>{var A="openchamber.sdk",O=1;var Zt=`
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
`;function nn(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let i=s.target===e?o:s.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let p=r.get(i);if(p!==void 0)clearTimeout(p);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var dr=`(${nn.toString()})(document);`;var Jt=128,Yt=65536;var mt=128;var St=65536;var Qt=8000,qt=192000,eo=120000;var rn=(e)=>{let o=[],r=0,s=0;return{push:(i)=>{o.push(i),s+=i.length;while(s-r>e&&o.length>1){let p=o.shift();s-=p?.length??0,r=0}},pull:(i)=>{let p=0;while(p<i.length&&o.length>0){let T=o[0],m=Math.min(i.length-p,T.length-r);if(i.set(T.subarray(r,r+m),p),p+=m,r+=m,r>=T.length)o.shift(),s-=T.length,r=0}i.fill(0,p)},clear:()=>{o.length=0,r=0,s=0},get size(){return s-r}}};var ln=/^[a-z][a-z0-9-]{0,39}$/;var sn=(e)=>Object(e)===e&&!Array.isArray(e),to=(e,o)=>Object.keys(e).every((r)=>o.includes(r)),an=(e)=>String(e)===e&&e.length>=1&&e.length<=60,cn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,dn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let r of e){if(!sn(r)||!ln.test(r.id)||!an(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(o.has(r.id))return!1;if(o.add(r.id),r.kind==="button"){if(!to(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!to(r,["kind","id","label","value","options","disabled"]))return!1;if(!cn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let i of r.options){if(!sn(i)||!to(i,["value","label"])||!cn(i.value)||!an(i.label)||s.has(i.value))return!1;s.add(i.value)}if(!s.has(r.value))return!1}return!0};var pn=["{id}","{segment}","{segments+}"];var ts=new Set(pn);var un=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var as=new Set(un);var Tt=20000000,ft=256;var oo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,En=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==o.bytes[r])return!1;return!0};var _n=/^[A-Za-z0-9_-]{1,80}$/;var mn=["left","right","top","bottom"];var Sn=(e,o=0,r={remaining:16000})=>{if(--r.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of s)if(!Sn(i,o+1,r))return!1;return!0},no=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(no);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(no)}return String(e)===e||Number.isFinite(e)},ro=(e)=>{try{if(String(e.id)!==e.id||!_n.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!mn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Sn(e.data)||!no(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Tn=/^[0-9a-f]{7,64}$/i,fn=(e)=>Tn.test(e),so=255,bn=(e,o,r)=>({openSurface:(s,i)=>e({channel:A,v:O,type:"open-surface",id:o(),payload:i===void 0?{surfaceId:s}:{surfaceId:s,options:i}}),openCommit:(s)=>fn(s)?e({channel:A,v:O,type:"open-commit",id:o(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let i=s.trim();if(!i||i.length>so)return r(`Base must contain 1 to ${so} characters.`);return e({channel:A,v:O,type:"open-walkthrough",id:o(),payload:{base:i}})}});var io=2000;var gn=["file","directory","other","missing"],co=(e)=>Boolean(e&&"sessionId"in e),lo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var bt=500,ht=32000,An=16000,On=128,Rn=200,gt=2000,xn=16000,vn=80,Cn=200,yn=16000;var kn=2000;var po=20000,At=1024,Ot=2000000;var Rt=64000,xt=8000,uo=4000;var Eo=960000;var In=999,Mn=1e4,at=500,Nn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Un=["stopped","starting","ready","failed"],hr=new Set(Nn),Ln=(e)=>hr.has(e),wn=(e)=>e&&Ln(e)?e:"HOST_REJECTED",Ye=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Ye);if(Object(e)===e)return Object.values(e).every(Ye);return!1},Pn=(e)=>Ye(e)&&JSON.stringify(e).length<=yn,hn=(e)=>e?.trim().slice(0,Cn)??"",Be=(e)=>{let o=e.id.trim().slice(0,On),r=e.title.trim().slice(0,Rn),s=e.url.trim().slice(0,gt),i=e.text?.trim().slice(0,xn),p=e.author?.trim().slice(0,vn),T=e.kind==="pull"?"pull":"issue",m={providerId:e.providerId.trim(),id:o,title:r||o,url:s,kind:T};if(i)m.text=i;if(p)m.author=p;if(T==="pull"){let j=hn(e.branches?.head),Z=hn(e.branches?.base);if(j&&Z)m.branches={head:j,base:Z}}if(Pn(e.data))m.data=e.data;return m},_o=(e)=>{let o=Be(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},mo=(e)=>{let o={text:e.text.trim().slice(0,An)};if(e.send)o.send=!0;return o},So=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(In,Math.max(0,Math.round(e)))},To=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Mn,Math.max(0,Math.ceil(e)))};var Qe=(e)=>e.length>0&&e.length<=At&&!e.includes("\x00")&&!e.includes("\\");var vt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>kn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},gr=new Set(Un),fo=(e)=>Boolean(e&&"status"in e&&gr.has(String(e.status))&&!("body"in e)),Ct=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),bo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ho=(e)=>Boolean(e&&"written"in e&&e.written===!0),go=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Ar=new Set(gn),Ao=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Ar.has(String(e.kind))&&Number.isFinite(e.size)),Oo=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Or=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Rr=(e)=>Object(e)===e?e:null,ao=(e)=>String(e)===e&&e.length>0,xr=(e)=>{if(!ao(e.id))return null;if(e.ok===!0){let o={channel:A,v:O,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&ao(e.error))return{channel:A,v:O,type:"result",id:e.id,ok:!1,error:e.error,code:wn(ao(e.code)?e.code:void 0)};return null},Ro=(e)=>{let o=Rr(e);if(!o||o.channel!==A||o.v!==O)return null;if(o.type==="result")return xr(o);if(!Or.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Dn=(e,o,r,s)=>{let i={channel:A,v:O},p=(m)=>m!==void 0&&(!m.trim()||m.length>1024),T=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(m)=>{if(p(m.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(m.sessionId!==void 0&&!s())return T();return e({...i,type:"session-link",id:o(),payload:{...Be(m),sessionId:m.sessionId}})},sessionUnlink:({url:m,sessionId:j})=>{if(p(j))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return T();let Z=m.trim().slice(0,gt);if(!Z)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:o(),payload:{url:Z,sessionId:j}})}}};var Hn=(e)=>{if(!e||Object(e)!==e)return!1;let o=e;if(o.kind==="image"){let r=String(o.mime),s=String(o.dataUrl),i=o.background===null?null:String(o.background);return r===o.mime&&r.length>0&&s===o.dataUrl&&s.startsWith("data:")&&(i===null||i===o.background)}if(o.kind==="symbol"){let r=String(o.symbol),s=o.color===null?null:String(o.color);return r===o.symbol&&r.length>0&&(s===null||s===o.color)}return!1};var Gn=(e,o,r,s)=>{let i={channel:A,v:O},p=async(T)=>{if(T.kind!=="projects")r(T.projectId);let m=await e({...i,type:"workspace-read",id:o(),payload:T});if(!m||!("kind"in m)||!("state"in m)||m.kind!==T.kind)return s("Host did not return workspace data.");return m};return{listProjects:async()=>{let T=await p({kind:"projects"});if(T.kind!=="projects")return s("Expected projects.");return T},getProjectIcon:async(T)=>{r(T);let m=await e({...i,type:"project-icon",id:o(),payload:{projectId:T}});if(!Hn(m))return s("Host did not return a project icon.");return m},listWorktrees:async(T)=>{let m=await p({kind:"worktrees",projectId:T});if(m.kind!=="worktrees")return s("Expected worktrees.");return m},listSessions:async(T)=>{let m=await p({kind:"sessions",projectId:T});if(m.kind!=="sessions")return s("Expected sessions.");return m}}};var Vn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),vr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class S extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var $n=()=>Promise.reject(new S("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),yt=()=>Promise.reject(new S("BAD_PATH",`File path must be 1 to ${At} characters without NUL or backslash.`)),kt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new S("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},h=(e)=>(e.value+=1,`oc-${e.value}`),xo=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new S("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??po,i=new Set,p=new Set,T=new Set,m=new Set,j=new Set,Z=new Set,pe=new Set,Se=new Set,u=new Set,g=new Set,x=new Set,v=new Set,W=[],y=null,ee=null,k=new Set,F=new Set,R=null,c=null,b=!1,C=new Map,H=new Map,J=new Map,z=!1,f={value:0},E=null,Ie=null,rt=!1,st=!1,zo=null,ae=null,Ko=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},te=(t)=>{o.parent.postMessage(t,"*")},Wo=()=>{if(z||o.parent===o||v.size===0||E?.features?.lateGenerateResults!==!0)return;te({channel:A,v:O,type:"generate-late-listen"})},w=(t,n)=>{for(let d of t)try{d(n)}catch(l){console.error(l)}},jo=(t)=>{if(!(t instanceof MessageEvent))return;if(!r(t.source))return;let n=Ro(t.data);if(!n)return;if(n.type==="workspace"){let l=H.get(n.payload.subscriptionId);if(l)w([l],n.payload.snapshot);return}if(n.type==="shells"){let l=J.get(n.payload.subscriptionId);if(l)w([l],n.payload.snapshot);return}if(n.type==="microphone-audio"){ae?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let l=ae;if(!l)return;ae=null,l.release(),w(l.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(E=n.payload,Ie=Ko(n.payload.session),w(i,n.payload),w(p,n.payload.directory),w(T,n.payload.session),Ie)w(m,Ie);if(w(j,n.payload.connection),w(Z,n.payload.settings),w(pe,n.payload.item),n.payload.block)w(Se,n.payload.block);Wo();return}if(n.type==="service-event"){w(u,n.payload);return}if(n.type==="generate-late"){if(v.size===0)W.push(n.payload);else w(v,n.payload);return}if(n.type==="directory"){if(E)E={...E,directory:n.payload.directory};w(p,n.payload.directory);return}if(n.type==="session"){if(E)E={...E,session:n.payload.session};if(!n.payload.session)Ie=null;else if(Ie?.sessionId!==n.payload.session.id)Ie=Ko(n.payload.session);w(T,n.payload.session);return}if(n.type==="session-lifecycle"){Ie=n.payload,w(m,n.payload);return}if(n.type==="connection"){if(E)E={...E,connection:n.payload.connection};w(j,n.payload.connection);return}if(n.type==="settings"){if(E)E={...E,settings:n.payload.settings};w(Z,n.payload.settings);return}if(n.type==="item"){if(E)E={...E,item:n.payload.item};w(pe,n.payload.item);let l=t.ports[0];l?.postMessage(null),l?.close();return}if(n.type==="status-control-event"){w(g,n.payload);return}if(n.type==="popover-closed"){w(x,n.payload);return}if(n.type==="action"){let l=(M)=>{if(!z)te({channel:A,v:O,type:"action-result",id:n.id,payload:M})},I=ee;if(!I){l({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>I(n.payload)).then(()=>l({ok:!0}),(M)=>{let P=(M instanceof Error?M.message:String(M)).trim();l({ok:!1,error:(P||"Action failed.").slice(0,at)})});return}if(n.type==="file-open"){let l=n.payload;if(c&&En(c,l))return;c=l,w(k,n.payload);return}if(n.type==="file-saved"){w(F,n.payload.version);return}if(n.type==="file-snapshot"){let l=(P)=>{if(!z)te({channel:A,v:O,type:"file-snapshot-result",id:n.id,payload:P})},I=(P)=>l({error:(P.trim()||"Could not read the edited file.").slice(0,at)}),M=R;if(!M){I("This extension does not edit files.");return}Promise.resolve().then(()=>M(n.payload.purpose)).then((P)=>{if(oo(P)>Tt){I(`The file is over ${Tt} ${"bytes"in P?"bytes":"characters"}.`);return}if(P.version.length>ft){I(`The snapshot version is over ${ft} characters.`);return}l({snapshot:"bytes"in P?{bytes:P.bytes,version:P.version}:{content:P.content,version:P.version}})},(P)=>I(P instanceof Error?P.message:String(P)));return}if(n.type==="resolve"){let l=(M)=>{te({channel:A,v:O,type:"resolve-result",id:n.id,payload:M})},I=y;if(!I){l({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>I(n.payload)).then((M)=>l({item:M?Be(M):null}),(M)=>{let P=(M instanceof Error?M.message:String(M)).trim();l({error:(P||"Command failed.").slice(0,at)})});return}let d=C.get(n.id);if(!d)return;if(clearTimeout(d.timer),C.delete(n.id),n.ok){d.resolve(n.payload);return}d.reject(new S(n.code,n.error))};o.addEventListener("message",jo),te({channel:A,v:O,type:"hello"});let Y=(t,n=s)=>{if(z||o.parent===o)return Promise.reject(new S("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((d,l)=>{let I=setTimeout(()=>{C.delete(t.id),l(new S("HOST_TIMEOUT","Host did not answer in time."))},n);C.set(t.id,{resolve:d,reject:l,timer:I}),te(t)})},K=(t)=>Y(t).then(()=>{return}),X={channel:A,v:O},Kt=(t)=>{if(!z&&o.parent!==o)te(t)},Zo=()=>Kt({...X,type:"file-save"}),Wt=()=>{if(!z&&o.parent!==o)te({...X,type:"microphone-close",id:h(f)})},cr=async()=>{if(ae)throw new S("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new S("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new S("UNSUPPORTED","This frame has no Web Audio.");let n=new t;if(n.sampleRate<Qt||n.sampleRate>qt)throw n.close().catch(()=>{return}),new S("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let d=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,l=rn(Math.round(n.sampleRate/4)),I=n.createScriptProcessor(1024,1,1);I.onaudioprocess=(ue)=>l.pull(ue.outputBuffer.getChannelData(0));let M=n.createMediaStreamDestination();I.connect(M);let P=new Set,Je={queue:l,endedListeners:P,release:()=>{I.onaudioprocess=null,I.disconnect(),l.clear();for(let ue of M.stream.getTracks())ue.stop();n.close().catch(()=>{return})}};ae=Je;try{let ue=await Y({...X,type:"microphone-open",id:h(f),payload:{sampleRate:n.sampleRate}},eo);if(!ue||!("opened"in ue)||ue.opened!==!0)throw new S("HOST_REJECTED","Host did not open the microphone.");if(await d,ae!==Je)throw new S("DISCONNECTED","The microphone closed while it was opening.")}catch(ue){if(ae===Je)ae=null;throw Je.release(),Wt(),ue}return{stream:M.stream,close:()=>{if(ae!==Je)return;ae=null,Je.release(),Wt()},onEnded:(ue)=>(P.add(ue),()=>{P.delete(ue)})}},Jo=(t)=>{if(!Vn(t)||!vr(t))return;t.preventDefault(),Zo()},Yo=(t)=>{if(!Vn(t)||t.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;t.preventDefault(),tn(E.popover.id,"escape").catch(()=>{return})},ut=()=>{let t=E?.surface==="popover"?E.popover:void 0;if(!t)return;let n=rt||st;if(zo===n)return;zo=n,on(t.id,n).catch(()=>{return})},Et=()=>{if(E?.surface!=="popover"||rt)return;rt=!0,ut()},Qo=(t)=>{if(E?.surface!=="popover"||t.relatedTarget!==null||!rt)return;rt=!1,ut()},qo=()=>{if(E?.surface!=="popover"||st)return;st=!0,ut()},en=()=>{if(E?.surface!=="popover"||!st)return;st=!1,ut()},Te=(t,n=1024)=>{if(!t.trim()||t.length>n)throw new S("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},jt=async(t,n)=>{if(t.kind!=="projects")Te(t.projectId);let d=h(f);H.set(d,n);try{await K({...X,type:"workspace-subscribe",id:h(f),payload:{subscriptionId:d,query:t}})}catch(l){if(H.delete(d),!z)te({...X,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:d}});throw l}return()=>{if(!H.delete(d)||z)return;te({...X,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:d}})}},lr=async(t,n)=>{if(t.kind==="session")Te(t.sessionId);if(t.kind==="project")Te(t.projectId);let d=h(f);J.set(d,n);try{await K({...X,type:"shells-subscribe",id:h(f),payload:{subscriptionId:d,scope:t}})}catch(l){if(J.delete(d),!z)te({...X,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:d}});throw l}return()=>{if(!J.delete(d)||z)return;te({...X,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:d}})}},_t=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Jt))throw new S("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!Ye(t.value))throw new S("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Yt)throw new S("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&E?.features?.deviceStorage!==!0)throw new S("UNSUPPORTED","This host does not support device storage.");let n=await Y({...X,type:"storage",id:h(f),payload:t});if(!n||!("storage"in n)||n.op!==t.op)throw new S("HOST_REJECTED","Host did not return storage data.");return n},tn=(t,n)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):K({...X,type:"popover-close",id:h(f),payload:n?{id:t,reason:n}:{id:t}}),on=(t,n)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):K({...X,type:"popover-anchor",id:h(f),payload:{id:t,active:n}});return o.addEventListener("keydown",Yo,!0),o.addEventListener("pointerover",Et),o.addEventListener("pointermove",Et),o.addEventListener("pointerout",Qo),o.addEventListener("focus",qo),o.addEventListener("blur",en),{onAction:(t)=>(ee=t,()=>{if(ee===t)ee=null}),...Gn(Y,()=>h(f),Te,(t)=>Promise.reject(new S("HOST_REJECTED",t))),onProjects:(t)=>jt({kind:"projects"},(n)=>{if(n.kind==="projects")t(n)}),onWorktrees:(t,n)=>jt({kind:"worktrees",projectId:t},(d)=>{if(d.kind==="worktrees")n(d)}),onSessions:(t,n)=>jt({kind:"sessions",projectId:t},(d)=>{if(d.kind==="sessions")n(d)}),onRunningShells:(t,n)=>lr(t,n),readShellOutput:async(t,n)=>{Te(t,mt);let d=n?.cursor;if(d!==void 0&&(!Number.isInteger(d)||d<0))throw new S("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let l=n?.tailBytes;if(l!==void 0&&(!Number.isInteger(l)||l<1||l>St))throw new S("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${St}.`);let M=await Y({...X,type:"shell-output",id:h(f),payload:{shellId:t,cursor:d,tailBytes:l}});if(!M||typeof M.output!=="string"||!Number.isFinite(M.cursor))throw new S("HOST_REJECTED","Host did not return shell output.");return M},stopShell:async(t)=>{if(Te(t,mt),(await Y({...X,type:"shell-stop",id:h(f),payload:{shellId:t}}))?.stopped!==!0)throw new S("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t,n)=>{Te(t),await K({...X,type:"open-session",id:h(f),payload:{sessionId:t,messageId:n?.messageId}})},storage:{get:async(t,n)=>{let d=kt(n),l={op:"get",key:t};if(d)l.scope=d;let I=await _t(l);return I.op==="get"&&I.found?I.value:void 0},set:async(t,n,d)=>{let l=kt(d),I={op:"set",key:t,value:n};if(l)I.scope=l;await _t(I)},delete:async(t,n)=>{let d=kt(n),l={op:"delete",key:t};if(d)l.scope=d;await _t(l)},keys:async(t)=>{let n=kt(t),d={op:"keys"};if(n)d.scope=n;let l=await _t(d);if(l.op!=="keys")throw new S("HOST_REJECTED","Expected storage keys.");return l.keys}},onReady:(t)=>{if(i.add(t),E)t(E);return()=>{i.delete(t)}},onDirectory:(t)=>{if(p.add(t),E)t(E.directory);return()=>{p.delete(t)}},onSession:(t)=>{if(T.add(t),E)t(E.session);return()=>{T.delete(t)}},onSessionLifecycle:(t)=>{if(m.add(t),Ie)t(Ie);return()=>{m.delete(t)}},onConnection:(t)=>{if(j.add(t),E)t(E.connection);return()=>{j.delete(t)}},onSettings:(t)=>{if(Z.add(t),E)t(E.settings);return()=>{Z.delete(t)}},onItem:(t)=>{if(pe.add(t),E)t(E.item);return()=>{pe.delete(t)}},onBlock:(t)=>{if(Se.add(t),E?.block)t(E.block);return()=>{Se.delete(t)}},onServiceEvent:(t)=>(u.add(t),()=>{u.delete(t)}),onStatusControl:(t)=>(g.add(t),()=>{g.delete(t)}),onPopoverClosed:(t)=>(x.add(t),()=>{x.delete(t)}),setStatusControls:(t)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new S("UNSUPPORTED","This host does not support status controls."));if(!dn(t))return Promise.reject(new S("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return K({...X,type:"status-controls",id:h(f),payload:{controls:t}})},openPopover:(t)=>{if(E?.features?.popovers!==!0)return Promise.reject(new S("UNSUPPORTED","This host does not support popovers."));if(!ro(t))return Promise.reject(new S("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return K({...X,type:"popover-open",id:h(f),payload:t})},closePopover:tn,setPopoverAnchorActive:on,onResolve:(t)=>(y=t,()=>{if(y===t)y=null}),toast:(t)=>{let n=t.message.trim();if(!n||n.length>bt)return Promise.reject(new S("HOST_REJECTED",`Toast message must contain 1 to ${bt} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>ht))return Promise.reject(new S("HOST_REJECTED",`Toast copy text must contain 1 to ${ht} characters.`));return K({channel:A,v:O,type:"toast",id:h(f),payload:{...t,message:n}})},openUrl:(t)=>K({channel:A,v:O,type:"open-url",id:h(f),payload:{url:t}}),...bn(K,()=>h(f),(t)=>Promise.reject(new S("HOST_REJECTED",t))),answerBlock:(t)=>K({channel:A,v:O,type:"block-answer",id:h(f),payload:{text:t.trim().slice(0,io)}}),writeClipboard:(t)=>K({channel:A,v:O,type:"clipboard-write",id:h(f),payload:{text:t}}),compose:(t)=>K({channel:A,v:O,type:"compose",id:h(f),payload:t}),attach:(t)=>K({channel:A,v:O,type:"attach",id:h(f),payload:Be(t)}),startSession:async(t)=>{if(t.projectId!==void 0)Te(t.projectId);let n=t.worktree;if(n&&n!==!0)if(n.kind==="existing")Te(n.directory);else{if(n.name!==void 0)Te(n.name,200);if(n.baseBranch!==void 0)Te(n.baseBranch,200)}let d=await Y({channel:A,v:O,type:"start-session",id:h(f),payload:_o(t)},e.requestTimeoutMs??180000);if(!co(d))throw new S("HOST_REJECTED","Host did not return a session.");return d},prompt:(t)=>Y({channel:A,v:O,type:"prompt",id:h(f),payload:mo(t)}).then((n)=>{if(!lo(n))throw new S("HOST_REJECTED","Host did not return a prompt result.");return n}),...Dn(K,()=>h(f),(t,n)=>Promise.reject(new S(t,n)),()=>E?.features?.sessionLinks===!0),close:()=>K({channel:A,v:O,type:"close",id:h(f)}),oauthStart:()=>K({channel:A,v:O,type:"oauth-start",id:h(f)}),oauthDisconnect:()=>K({channel:A,v:O,type:"oauth-disconnect",id:h(f)}),request:(t)=>(vt(t.path)?Y({channel:A,v:O,type:"request",id:h(f),payload:t}):$n()).then((n)=>{if(!Ct(n))throw new S("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(t)=>(vt(t.path)?Y({channel:A,v:O,type:"service-request",id:h(f),payload:t}):$n()).then((n)=>{if(!Ct(n))throw new S("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>Y({channel:A,v:O,type:"service-status",id:h(f)}).then((t)=>{if(!fo(t))throw new S("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Qe(t)?Y({channel:A,v:O,type:"file-read",id:h(f),payload:{path:t}}):yt()).then((n)=>{if(!bo(n))throw new S("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(t,n)=>{if(!Qe(t))return yt();if(n.length>Ot)return Promise.reject(new S("FILE_TOO_LARGE",`Content is over ${Ot} characters.`));return Y({channel:A,v:O,type:"file-write",id:h(f),payload:{path:t,content:n}}).then((d)=>{if(!ho(d))throw new S("HOST_REJECTED","Host did not confirm the write.");return d})},listDir:(t)=>(Qe(t)?Y({channel:A,v:O,type:"file-list",id:h(f),payload:{path:t}}):yt()).then((n)=>{if(!go(n))throw new S("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(t)=>(Qe(t)?Y({channel:A,v:O,type:"file-stat",id:h(f),payload:{path:t}}):yt()).then((n)=>{if(!Ao(n))throw new S("HOST_REJECTED","Host did not return file status.");return n}),generate:(t)=>{let n=t.prompt.trim(),d=t.system?.trim();if(n.length===0||n.length>Rt)return Promise.reject(new S("HOST_REJECTED",`Prompt must be 1 to ${Rt} characters.`));if(d!==void 0&&(d.length===0||d.length>xt))return Promise.reject(new S("HOST_REJECTED",`System prompt must be 1 to ${xt} characters.`));let l=t.maxOutputTokens===void 0?void 0:Math.min(uo,Math.max(1,Math.floor(t.maxOutputTokens)));if(l!==void 0&&!Number.isFinite(l))return Promise.reject(new S("HOST_REJECTED","maxOutputTokens must be a number."));let I={prompt:n};if(d!==void 0)I.system=d;if(l!==void 0)I.maxOutputTokens=l;return Y({channel:A,v:O,type:"generate",id:h(f),payload:I},e.requestTimeoutMs??Eo).then((M)=>{if(!Oo(M))throw new S("HOST_REJECTED","Host did not return generated text.");return M})},onLateGenerateResult:(t)=>{v.add(t);for(let n of W.splice(0))w([t],n);return Wo(),()=>{v.delete(t)}},openMicrophone:cr,setBadge:(t)=>K({channel:A,v:O,type:"badge",id:h(f),payload:{count:So(t)}}),setHeight:(t)=>K({channel:A,v:O,type:"resize",id:h(f),payload:{height:To(t)}}),onFileOpen:(t)=>{if(k.add(t),!b)b=!0,o.addEventListener("keydown",Jo,!0);if(c)t(c);return()=>{k.delete(t)}},onFileSnapshot:(t)=>(R=t,()=>{if(R===t)R=null}),onFileSaved:(t)=>(F.add(t),()=>{F.delete(t)}),reportFileChange:(t)=>Kt({...X,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Zo,reportFileUnsupported:()=>Kt({...X,type:"file-unsupported"}),dispose:()=>{for(let t of H.keys())te({...X,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:t}});H.clear();for(let t of J.keys())te({...X,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:t}});if(J.clear(),ae)Wt(),ae.release(),ae=null;if(z=!0,y=null,ee=null,R=null,k.clear(),F.clear(),b)o.removeEventListener("keydown",Jo,!0);o.removeEventListener("message",jo),o.removeEventListener("keydown",Yo,!0),o.removeEventListener("pointerover",Et),o.removeEventListener("pointermove",Et),o.removeEventListener("pointerout",Qo),o.removeEventListener("focus",qo),o.removeEventListener("blur",en);for(let t of C.values())clearTimeout(t.timer),t.reject(new S("HOST_UNAVAILABLE","Host client was disposed."));C.clear(),i.clear(),p.clear(),T.clear(),m.clear(),j.clear(),Z.clear(),pe.clear(),Se.clear(),u.clear(),g.clear(),x.clear(),v.clear(),W.length=0}}};var Xn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ws=new Set(Xn);var Bn=["none","agent","user"];var Ds=new Set(Bn);var Cr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],yr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Fn=(e,o)=>{o.style.colorScheme=e.mode;for(let[r,s]of Cr)o.style.setProperty(r,e.tokens[s]);for(let[r,s,i]of yr){let p=e.tokens[i]??"";o.style.setProperty(r,p),o.style.setProperty(s,p)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},vo=(e,o)=>{if(Fn(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var kr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},D=(e,o)=>`var(--${e}, var(--oc-${kr[e]}, ${o}))`,Ne=D("surface-background","transparent"),Mt=D("surface-elevated","transparent"),qe=D("surface-elevated-foreground","inherit"),ie=D("surface-foreground","inherit"),G=D("surface-muted-foreground","gray"),Ir=D("surface-muted","transparent"),Fe=D("interactive-border","currentColor"),oe=D("interactive-hover","transparent"),ze=D("interactive-active","transparent"),Co=D("interactive-selection","transparent"),yo=D("interactive-selection-foreground","inherit"),Me=D("primary","currentColor"),ko=D("primary-text","inherit"),Io=D("error-text","inherit"),Mr=D("font-sans","inherit"),Mo=D("font-mono","monospace"),jn=D("radius","9px"),No=`calc(${jn} - 2px)`,zn=`calc(${jn} - 4px)`,V=(e,o,r="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${r})`,Kn=`background-image: linear-gradient(${oe}, ${oe});`,Uo=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,Lo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Wn="box-shadow: var(--oc-sdk-lit);",wo=`inset 0 0.5px 0 0 ${V(ie,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Nr=`
:root {
  --oc-sdk-edge: ${V(ie,16)};
  --oc-sdk-field-bg: ${Mt};
  --oc-sdk-raised-bg: ${Ne};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${V(ie,14)};
  --oc-sdk-field-bg: ${V(Ne,50,Mt)};
  --oc-sdk-raised-bg: ${Mt};
  --oc-sdk-field-lift: ${wo};
  --oc-sdk-raised-lift: ${wo};
  --oc-sdk-lit: ${wo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,It=(e)=>{let o=D(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${D(`${e}-text`,"inherit")}; }`},a=(e)=>`calc(${e}rem / 14)`,Ur=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${a(8)}; height: ${a(32)}; padding: 0 ${a(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${a(6)}; height: ${a(28)}; padding: 0 ${a(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${a(4)}; height: ${a(24)}; padding: 0 ${a(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${a(14)}; height: ${a(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${a(32)}; padding: 0 ${a(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${a(8)} ${a(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${a(34)}; padding-right: ${a(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${a(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${a(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${a(24)}; height: ${a(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${a(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${a(28)}; padding: 0 ${a(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${a(2)}; min-width: ${a(160)}; max-width: calc(100vw - ${a(16)}); max-height: min(${a(320)}, calc(100vh - ${a(16)})); overflow: auto; padding: ${a(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${a(2)} ${a(2)} ${a(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${a(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${a(8)}; width: 100%; padding: ${a(6)} ${a(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${a(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${a(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${a(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${a(14)}; height: ${a(14)}; margin-top: ${a(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${a(36)}; height: ${a(20)}; --oc-sdk-thumb-travel: ${a(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${a(2)}; left: ${a(2)}; width: ${a(16)}; height: ${a(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${a(2)}; padding: ${a(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${a(6)}; height: ${a(28)}; padding: 0 ${a(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${a(1)} ${a(6)}; font-size: ${a(11)}; font-weight: 500; line-height: ${a(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${a(8)}; width: 100%; padding: ${a(6)} ${a(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${a(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${a(16)} ${a(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${a(4)}; padding: ${a(40)} ${a(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${a(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${a(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${a(16)}; height: ${a(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${a(12)}; height: ${a(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${a(12)}; padding: ${a(8)} ${a(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${a(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${a(8)}; width: 100%; margin: ${a(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${a(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${a(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${a(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${a(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${a(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${a(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${a(36)}; height: ${a(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${a(44)}; }
  .oc-sdk-check { min-height: ${a(36)}; padding: ${a(8)} 0; }
}
`,Nt=`${Nr}
.oc-sdk { color: ${ie}; font-family: ${Mr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Kn} }
.oc-sdk-mono { font-family: ${Mo}; }
.oc-sdk-muted { color: ${G}; }
${It("success")}${It("warning")}${It("error")}${It("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Me}; --oc-sdk-tone-text: ${ko}; }

.oc-sdk-btn { border-radius: ${No}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${zn}; }
.oc-sdk-btn[data-variant="default"] { color: ${ko}; background: ${V(Me,10,Ne)}; border-color: ${V(Me,12)}; ${Wn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${V(Me,16,Ne)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${V(Me,22,Ne)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Ir}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ze}, ${ze}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${qe}; ${Lo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ze}, ${ze}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${oe}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ze}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${D("status-error","red")}; color: ${Io}; background: ${V("var(--oc-sdk-tone)",7,Ne)}; border-color: ${V("var(--oc-sdk-tone)",12)}; ${Wn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${V("var(--oc-sdk-tone)",9,Ne)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${V("var(--oc-sdk-tone)",11,Ne)}; box-shadow: none; }

.oc-sdk-field-note { color: ${G}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Io}; }
.oc-sdk-input { border-radius: ${No}; background: var(--oc-sdk-field-bg); color: ${qe}; ${Uo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${G}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Uo(V(ie,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Uo(D("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Mo}; }

.oc-sdk-search-icon { color: ${G}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Me}; }
.oc-sdk-search-clear { border-radius: ${zn}; color: ${G}; }
.oc-sdk-search-clear:hover { background: ${oe}; color: ${ie}; }

.oc-sdk-trigger { border-radius: ${No}; background: var(--oc-sdk-raised-bg); color: ${qe}; ${Lo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ze}, ${ze}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${G}; }
.oc-sdk-trigger-chevron { color: ${G}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${qe}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Mt}; background-clip: padding-box; color: ${qe}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${oe}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Co}; color: ${yo}; }
.oc-sdk-option-check { color: ${ie}; }
.oc-sdk-option[data-destructive="true"] { color: ${Io}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${V(D("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${G}; }
.oc-sdk-popup-empty { color: ${G}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Fe}; border-radius: 4px; color: ${ie}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${V(ie,60,Fe)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Fe}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ne}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Me}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Kn} }
.oc-sdk-check-desc { color: ${G}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${V(ie,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${G}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ie}; }
.oc-sdk-tab[aria-selected="true"] { color: ${yo}; background: ${Co}; border-color: ${Fe}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${qe}; background: var(--oc-sdk-raised-bg); ${Lo} }
.oc-sdk-tab-count { color: ${G}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${V(ie,6)}; color: ${G}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${V("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${oe}; }
.oc-sdk-row[aria-selected="true"] { background: ${Co}; color: ${yo}; }
.oc-sdk-row-lead { font-family: ${Mo}; color: ${G}; }
.oc-sdk-row-sub { color: ${G}; }
.oc-sdk-row-meta { color: ${G}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${G}; }

.oc-sdk-empty-body { color: ${G}; }

.oc-sdk-spinner { color: ${G}; }
.oc-sdk-spinner-ring { border-color: ${Fe}; border-top-color: ${Me}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${V("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${G}; }

.oc-sdk-separator { color: ${G}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${V(Fe,40)}; }

.oc-sdk-progress-label { color: ${G}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${V(ie,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Me}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${D("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${D("success-text","inherit")}; }

.oc-sdk-text a { color: ${ko}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${V(Fe,60)}; }
`,Q=`
${Zt}
${Ur}
${Nt}`;function Zn(e,o=""){if(typeof e==="string")return e;if(typeof e==="number"||typeof e==="boolean"||typeof e==="bigint")return String(e);if(e===null||e===void 0)return o;return JSON.stringify(e)}function Do(e){let o=new Set(e);if(!o.has("default"))return"default";let r=2;while(o.has(`session-${r}`))r+=1;return`session-${r}`}var Hr={pin:["M18 3V5H17V11L19 14V16H13V23H11V16H5V14L7 11V5H6V3H18ZM9 5V11.6056L7.4037 14H16.5963L15 11.6056V5H9Z"],terminal:["M10.9999 12L3.92886 19.0711L2.51465 17.6569L8.1715 12L2.51465 6.34317L3.92886 4.92896L10.9999 12ZM10.9999 19H20.9999V21H10.9999V19Z"],check:["M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z"],plusSquare:["M4 3H20C20.5523 3 21 3.44772 21 4V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3ZM5 5V19H19V5H5ZM11 11V7H13V11H17V13H13V17H11V13H7V11H11Z"],plus:["M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z"],close:["M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z"],arrowLeft:["M7.82843 10.9999H20V12.9999H7.82843L13.1924 18.3638L11.7782 19.778L4 11.9999L11.7782 4.22168L13.1924 5.63589L7.82843 10.9999Z"],arrowRight:["M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"],reload:["M5.46257 4.43262C7.21556 2.91688 9.5007 2 12 2C17.5228 2 22 6.47715 22 12C22 14.1361 21.3302 16.1158 20.1892 17.7406L17 12H20C20 7.58172 16.4183 4 12 4C9.84982 4 7.89777 4.84827 6.46023 6.22842L5.46257 4.43262ZM18.5374 19.5674C16.7844 21.0831 14.4993 22 12 22C6.47715 22 2 17.5228 2 12C2 9.86386 2.66979 7.88416 3.8108 6.25944L7 12H4C4 16.4183 7.58172 20 12 20C14.1502 20 16.1022 19.1517 17.5398 17.7716L18.5374 19.5674Z"],activity:["M9 7.53861L15 21.5386L18.6594 13H23V11H17.3406L15 16.4614L9 2.46143L5.3406 11H1V13H6.6594L9 7.53861Z"],error:["M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM12 10.5858L14.8284 7.75736L16.2426 9.17157L13.4142 12L16.2426 14.8284L14.8284 16.2426L12 13.4142L9.17157 16.2426L7.75736 14.8284L10.5858 12L7.75736 9.17157L9.17157 7.75736L12 10.5858Z"],warning:["M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM4.20568 19.0002H19.7941L11.9999 5.50017L4.20568 19.0002ZM10.9999 16.0002H12.9999V18.0002H10.9999V16.0002ZM10.9999 9.00017H12.9999V14.0002H10.9999V9.00017Z"],crosshair:["M11 5.07089C7.93431 5.5094 5.5094 7.93431 5.07089 11H7V13H5.07089C5.5094 16.0657 7.93431 18.4906 11 18.9291V17H13V18.9291C16.0657 18.4906 18.4906 16.0657 18.9291 13H17V11H18.9291C18.4906 7.93431 16.0657 5.5094 13 5.07089V7H11V5.07089ZM3.05493 11C3.51608 6.82838 6.82838 3.51608 11 3.05493V1H13V3.05493C17.1716 3.51608 20.4839 6.82838 20.9451 11H23V13H20.9451C20.4839 17.1716 17.1716 20.4839 13 20.9451V23H11V20.9451C6.82838 20.4839 3.51608 17.1716 3.05493 13H1V11H3.05493ZM14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z"],code:["M24 12L18.3431 17.6569L16.9289 16.2426L21.1716 12L16.9289 7.75736L18.3431 6.34315L24 12ZM2.82843 12L7.07107 16.2426L5.65685 17.6569L0 12L5.65685 6.34315L7.07107 7.75736L2.82843 12ZM9.78845 21H7.66009L14.2116 3H16.3399L9.78845 21Z"],listBox:["M20 22H4C3.44772 22 3 21.5523 3 21V3C3 2.44772 3.44772 2 4 2H20C20.5523 2 21 2.44772 21 3V21C21 21.5523 20.5523 22 20 22ZM19 20V4H5V20H19ZM8 7H16V9H8V7ZM8 11H16V13H8V11ZM8 15H13V17H8V15Z"],dashboard:["M14 21C13.4477 21 13 20.5523 13 20V12C13 11.4477 13.4477 11 14 11H20C20.5523 11 21 11.4477 21 12V20C21 20.5523 20.5523 21 20 21H14ZM4 13C3.44772 13 3 12.5523 3 12V4C3 3.44772 3.44772 3 4 3H10C10.5523 3 11 3.44772 11 4V12C11 12.5523 10.5523 13 10 13H4ZM9 11V5H5V11H9ZM4 21C3.44772 21 3 20.5523 3 20V16C3 15.4477 3.44772 15 4 15H10C10.5523 15 11 15.4477 11 16V20C11 20.5523 10.5523 21 10 21H4ZM5 19H9V17H5V19ZM15 19H19V13H15V19ZM13 4C13 3.44772 13.4477 3 14 3H20C20.5523 3 21 3.44772 21 4V8C21 8.55228 20.5523 9 20 9H14C13.4477 9 13 8.55228 13 8V4ZM15 5V7H19V5H15Z"],keyboard:["M3 17H21V19H3V17ZM3 11H6V14H3V11ZM8 11H11V14H8V11ZM3 5H6V8H3V5ZM13 5H16V8H13V5ZM18 5H21V8H18V5ZM13 11H16V14H13V11ZM18 11H21V14H18V11ZM8 5H11V8H8V5Z"],attach:["M14.8287 7.75737L9.1718 13.4142C8.78127 13.8047 8.78127 14.4379 9.1718 14.8284C9.56232 15.219 10.1955 15.219 10.586 14.8284L16.2429 9.17158C17.4144 8.00001 17.4144 6.10052 16.2429 4.92894C15.0713 3.75737 13.1718 3.75737 12.0002 4.92894L6.34337 10.5858C4.39075 12.5384 4.39075 15.7042 6.34337 17.6569C8.29599 19.6095 11.4618 19.6095 13.4144 17.6569L19.0713 12L20.4855 13.4142L14.8287 19.0711C12.095 21.8047 7.66283 21.8047 4.92916 19.0711C2.19549 16.3374 2.19549 11.9053 4.92916 9.17158L10.586 3.51473C12.5386 1.56211 15.7045 1.56211 17.6571 3.51473C19.6097 5.46735 19.6097 8.63317 17.6571 10.5858L12.0002 16.2427C10.8287 17.4142 8.92916 17.4142 7.75759 16.2427C6.58601 15.0711 6.58601 13.1716 7.75759 12L13.4144 6.34316L14.8287 7.75737Z"],copy:["M6.9998 6V3C6.9998 2.44772 7.44752 2 7.9998 2H19.9998C20.5521 2 20.9998 2.44772 20.9998 3V17C20.9998 17.5523 20.5521 18 19.9998 18H16.9998V20.9991C16.9998 21.5519 16.5499 22 15.993 22H4.00666C3.45059 22 3 21.5554 3 20.9991L3.0026 7.00087C3.0027 6.44811 3.45264 6 4.00942 6H6.9998ZM5.00242 8L5.00019 20H14.9998V8H5.00242ZM8.9998 6H16.9998V16H18.9998V4H8.9998V6Z"],globe:["M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM9.71002 19.6674C8.74743 17.6259 8.15732 15.3742 8.02731 13H4.06189C4.458 16.1765 6.71639 18.7747 9.71002 19.6674ZM10.0307 13C10.1811 15.4388 10.8778 17.7297 12 19.752C13.1222 17.7297 13.8189 15.4388 13.9693 13H10.0307ZM19.9381 13H15.9727C15.8427 15.3742 15.2526 17.6259 14.29 19.6674C17.2836 18.7747 19.542 16.1765 19.9381 13ZM4.06189 11H8.02731C8.15732 8.62577 8.74743 6.37407 9.71002 4.33256C6.71639 5.22533 4.458 7.8235 4.06189 11ZM10.0307 11H13.9693C13.8189 8.56122 13.1222 6.27025 12 4.24799C10.8778 6.27025 10.1811 8.56122 10.0307 11ZM14.29 4.33256C15.2526 6.37407 15.8427 8.62577 15.9727 11H19.9381C19.542 7.8235 17.2836 5.22533 14.29 4.33256Z"],chevronDown:["M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"],filter:["M10 18H14V16H10V18ZM3 6V8H21V6H3ZM6 13H18V11H6V13Z"]};function N(e,o=14,r="ab-svg-icon"){let s=document.createElementNS("http://www.w3.org/2000/svg","svg");if(s.setAttribute("viewBox","0 0 24 24"),s.setAttribute("width",String(o)),s.setAttribute("height",String(o)),s.setAttribute("fill","currentColor"),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false"),r)s.setAttribute("class",r);for(let i of Hr[e]){let p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",i),s.appendChild(p)}return s}var Qn=`
:root {
  accent-color: var(--oc-primary, #3b82f6);
  caret-color: var(--oc-primary, #3b82f6);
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
`;function Ho(e){let o=e.text.trim(),r=[];for(let s of e.argsPreview){let i=s.trim();if(!i)continue;let p=i;if(i.startsWith("{")&&i.endsWith("}"))try{let T=JSON.parse(i);if(typeof T.type==="string"){if(T.type==="string"&&typeof T.value==="string")p=T.value.trim();else if(typeof T.value==="number"||typeof T.value==="boolean")p=String(T.value);else if(T.type==="undefined")p="undefined";else if(typeof T.description==="string"&&T.description.trim())p=T.description.trim();else if(T.value!==void 0)p=JSON.stringify(T.value,null,2)}}catch{}if(!p)continue;if(p===o||o.includes(p))continue;if(!r.includes(p))r.push(p)}return r.length>0?`${e.text}
${r.join(`
`)}`:e.text}function Go(e){try{return new Date(e).toLocaleTimeString(void 0,{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}var Jn=new WeakMap,Yn="";function Vo(e,o,r,s){let i=Jn.get(e);if(i)clearTimeout(i);if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),e.getBoundingClientRect(),e.setAttribute(r?"data-copied":"data-failed","true"),o){let p=r?"Copied":"Copy failed";if(p===Yn)p+=" ";Yn=p,o.textContent="",requestAnimationFrame(()=>{o.textContent=p})}Jn.set(e,setTimeout(()=>{if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),o)o.textContent="";s?.()},1800))}var Gr=`
${Nt}
${Qn}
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
:root:root {
  scrollbar-gutter: auto;
  overflow: hidden;
}
body {
  margin: 0;
  padding: 0;
  overflow: hidden;
  background: var(--oc-bg, transparent);
  color: var(--oc-fg, inherit);
  font-family: var(--oc-font, system-ui, sans-serif);
  font-size: 0.8125rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
:root:root[data-host-clamped="true"],
:root:root[data-host-clamped="true"] body {
  overflow-x: hidden;
  overflow-y: auto;
}
#root {
  container: dock / inline-size;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.35rem 0.5rem;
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
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='%2394a3b8'%3E%3Cpath d='M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z'/%3E%3C/svg%3E");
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
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='%2394a3b8'%3E%3Cpath d='M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z'/%3E%3C/svg%3E"),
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
  flex: 1 1 0%;
  min-inline-size: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.ab-tabs::-webkit-scrollbar {
  display: none;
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
  flex: 1 1 8rem;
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
  .ab-tab-close {
    min-inline-size: 36px;
    min-block-size: 36px;
    inline-size: 36px;
    block-size: 36px;
    margin-inline-end: 0.1rem;
  }
  .ab-pill {
    min-inline-size: 36px;
    min-block-size: 32px;
    block-size: 32px;
    justify-content: center;
    padding: 0 0.48rem;
    font-size: 0.75rem;
  }
  .ab-row-attach {
    block-size: 36px;
    min-block-size: 36px;
    min-inline-size: 36px;
    padding: 0 0.6rem;
    font-size: 0.75rem;
  }
  .ab-url-input,
  .ab-inline-input,
  .ab-hidden-kb {
    font-size: max(16px, 1rem);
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
@container dock (inline-size < 48rem) {
  .ab-row-nav .ab-btn-text-optional {
    display: none;
  }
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
@container dock (inline-size < 38rem) {
  .ab-omnibox {
    flex: 1 0 100%;
    order: -1;
  }
  .ab-row-nav {
    gap: 0.22rem;
  }
  .ab-row-nav .ab-sep {
    display: none;
  }
  .ab-row-nav .ab-select {
    flex: 1 1 4.5rem;
    min-inline-size: 4.5rem;
    max-inline-size: 9.5rem;
  }
  .ab-drawer-list {
    max-block-size: 8rem;
  }
}
@container dock (inline-size < 34rem) {
  .ab-btn-text-narrow-hide {
    display: none;
  }
}
`;function Vr(e){let o=e.ref?`### Picked Element \`${e.ref}\` (\`<${e.tag}>\` in \`${e.session}\`)`:`### Picked Element \`<${e.tag}>\` (in \`${e.session}\`)`,r=Object.entries(e.styles).slice(0,8).map(([s,i])=>`${s}: ${i}`).join("; ");return[o,`- **Page**: ${e.title} (${e.url})`,...e.ref?[`- **agent-browser ref**: \`${e.ref}\``]:[],`- **Selector**: \`${e.selector}\``,...e.role?[`- **Role**: \`${e.role}\``]:[],...e.accessibleName?[`- **Accessible Name**: ${JSON.stringify(e.accessibleName)}`]:[],`- **Bounds**: \`${e.bounds.width}×${e.bounds.height}\` at \`(${e.bounds.x}, ${e.bounds.y})\``,...e.textSnippet?[`- **Text**: ${JSON.stringify(e.textSnippet)}`]:[],...r?[`- **Styles**: \`${r}\``]:[]].join(`
`)}var L=xo(),$t=document.querySelector("#root"),sr=document.createElement("style");sr.textContent=Gr;document.head.appendChild(sr);var _={sessions:[],activeSession:null,sessionPinned:!1,mode:"viewport",viewportPreset:"fit",customViewport:{width:1280,height:800},viewerScale:1,selectCompatibility:!1,harRecording:!1,lastHarPath:null,dashboardUrl:"http://localhost:4848",dashboardRunning:!1,controller:"none",viewGeneration:1,recentActivity:[],recentConsole:[]},Ft="dark",Ge=!1,q="none",Ke=!1,fe=!1,be=null,se=!1,Ve=!1,Bo=null,ct=!1,Xt=0,qn=0,$o=null,Dt=null,er="",tr="",or="",nr=null,Bt=!1;function ar(){let e=Math.ceil($t.getBoundingClientRect().height);if(window.innerHeight>0&&e>window.innerHeight+2)document.documentElement.dataset.hostClamped="true";else delete document.documentElement.dataset.hostClamped}function Fo(){if(!Bt||$o!==null)return;$o=window.requestAnimationFrame(()=>{$o=null,window.requestResize?.();let e=Math.ceil($t.getBoundingClientRect().height),o=Math.max(48,Math.min(440,e+2));if(o!==qn)qn=o,L.setHeight(o).catch(()=>{});if(Dt!==null)window.clearTimeout(Dt);Dt=window.setTimeout(()=>{Dt=null,ar()},260)})}async function me(e,o,r){let s=await L.serviceRequest({method:e,path:o,...r!==void 0?{body:JSON.stringify(r)}:{}}),i=s.body?JSON.parse(s.body):{};if(s.status>=400)throw Error(i.message||`Request ${o} failed (${s.status})`);return i}function zt(){if(!_.activeSession)return _.sessions[0]??null;return _.sessions.find((e)=>e.session===_.activeSession)??_.sessions[0]??null}function ir(){let e=Math.round(window.devicePixelRatio||1);if(e>=3)return 3;if(e===2)return 2;return 1}async function Xo(){let e=ir();if(e===Xt)return;Xt=e;try{_=await me("POST","/api/viewport",{viewerScale:e,colorScheme:Ft}),U()}catch{}}var le,Ae,he,tt,ot,He,Ee,de,nt,ve,ce,$e,Pe,je,Le,we,Ce,Ht,lt,B,ge,Gt,_e,dt,Vt,ye,Oe,De,ke,We,xe,Re,Xe;function $r(){let e=document.createElement("div");e.className="ab-row ab-row-top";let o=document.createElement("div");o.className="ab-session-cluster",le=document.createElement("select"),le.className="ab-select",le.setAttribute("aria-label","Active agent-browser session"),le.addEventListener("change",()=>{let c=le.value;if(!c)return;me("POST","/api/session/select",{session:c}).then((b)=>{_=b,U()}).catch((b)=>{L.toast({kind:"error",message:b instanceof Error?b.message:String(b)})})}),Ae=document.createElement("button"),Ae.type="button",Ae.className="ab-btn ab-btn-ghost ab-icon-btn",Ae.setAttribute("aria-label","Pin current session (disable auto-follow on browser.open)"),Ae.title="Pin session so browser.open does not switch away",Ae.appendChild(N("pin",14)),Ae.addEventListener("click",()=>{me("POST","/api/session/pin",{pinned:!_.sessionPinned}).then((c)=>{_=c,U()}).catch((c)=>{L.toast({kind:"error",message:c instanceof Error?c.message:String(c)})})}),he=document.createElement("button"),he.type="button",he.className="ab-btn ab-btn-ghost",he.setAttribute("aria-label","Copy agent-browser --session flag"),tt=document.createElement("span"),tt.style.display="inline-flex",tt.appendChild(N("terminal",13));let r=document.createElement("span");r.className="ab-btn-text-narrow-hide",r.textContent="CLI",he.append(tt,r),ot=document.createElement("span"),ot.className="ab-sr-only",ot.setAttribute("role","status"),he.addEventListener("click",()=>{let c=zt();if(!c)return;let b=`agent-browser --session ${c.session}`;L.writeClipboard(b).then(()=>(tt.replaceChildren(N("check",13)),Vo(he,ot,!0,()=>{tt.replaceChildren(N("terminal",13))}),L.toast({kind:"success",message:`Copied: ${b}`}))).catch((C)=>{Vo(he,ot,!1),L.toast({kind:"error",message:C instanceof Error?C.message:String(C)})})}),Ee=document.createElement("button"),Ee.type="button",Ee.className="ab-btn",Ee.setAttribute("aria-label","Start new browser session");let s=document.createElement("span");s.className="ab-btn-text-optional",s.textContent="Session",Ee.append(N("plusSquare",13),s),Ee.addEventListener("click",()=>{if(se)return;if(fe=!fe,be=null,fe){if(ve.value=Do(_.sessions.map((c)=>c.session)),!ce.value.trim())ce.value="https://example.com"}if(U(),fe)ce.focus(),ce.select()}),o.append(le,Ee,Ae,he,ot);let i=document.createElement("span");i.className="ab-sep",i.setAttribute("aria-hidden","true"),He=document.createElement("div"),He.className="ab-tabs",He.setAttribute("role","tablist"),He.setAttribute("aria-label","Browser tabs"),de=document.createElement("button"),de.type="button",de.className="ab-btn",de.setAttribute("aria-label","Open full agent-browser dashboard on port 4848"),de.addEventListener("click",()=>{if(Ge){L.toast({kind:"info",message:"The :4848 dashboard binds to host localhost and is unavailable on phone."});return}me("POST","/api/dashboard/start",{}).then(async(c)=>{if(!c.running){await L.toast({kind:"error",message:c.error||"Could not start :4848 dashboard"});return}await L.openUrl(c.url)}).catch((c)=>{L.toast({kind:"error",message:c instanceof Error?c.message:String(c)})})}),e.append(o,i,He,de),nt=document.createElement("div"),nt.className="ab-new-bar",nt.hidden=!0;let p=document.createElement("div");p.className="ab-new-fields";let T=document.createElement("label");T.className="ab-inline-field";let m=document.createElement("span");m.className="ab-inline-label",m.textContent="Name",ve=document.createElement("input"),ve.className="ab-inline-input ab-inline-input-mono",ve.placeholder="default",ve.value="default",ve.setAttribute("aria-label","New session name"),T.append(m,ve);let j=document.createElement("label");j.className="ab-inline-field ab-inline-field-url";let Z=document.createElement("span");Z.className="ab-inline-label",Z.textContent="URL",ce=document.createElement("input"),ce.className="ab-inline-input ab-inline-input-mono",ce.placeholder="https://example.com",ce.value="https://example.com",ce.setAttribute("aria-label","Initial URL"),j.append(Z,ce),Pe=document.createElement("button"),Pe.type="button",Pe.className="ab-btn",Pe.dataset.tone="active",Pe.textContent="Launch",je=document.createElement("button"),je.type="button",je.className="ab-btn ab-btn-ghost",je.textContent="Cancel",je.addEventListener("click",()=>{if(se)return;fe=!1,be=null,U(),Ee.focus()}),$e=document.createElement("div"),$e.className="ab-inline-err",$e.setAttribute("role","alert"),$e.hidden=!0;let pe=()=>{if(se)return;let c=ve.value.trim()||Do(_.sessions.map((C)=>C.session)),b=ce.value.trim()||"https://example.com";se=!0,be=null,U(),me("POST","/api/session/create",{session:c,url:b}).then((C)=>{_=C,fe=!1,be=null}).catch((C)=>{let H=C instanceof Error?C.message:String(C);be=H,L.toast({kind:"error",message:H})}).finally(()=>{se=!1,U()})};Pe.addEventListener("click",pe);for(let c of[ve,ce])c.addEventListener("input",()=>{if(be)be=null,U()}),c.addEventListener("keydown",(b)=>{if(b.key==="Enter"&&!b.isComposing)b.preventDefault(),pe();else if(b.key==="Escape"&&!se)b.preventDefault(),fe=!1,be=null,U(),Ee.focus()});p.append(T,j,Pe,je),nt.append(p,$e);let Se=document.createElement("div");Se.className="ab-row ab-row-nav";let u=document.createElement("div");u.className="ab-group",Le=document.createElement("button"),Le.type="button",Le.className="ab-btn ab-btn-ghost ab-icon-btn",Le.setAttribute("aria-label","Back"),Le.title="Back",Le.appendChild(N("arrowLeft",14)),Le.addEventListener("click",()=>void Ze("back")),we=document.createElement("button"),we.type="button",we.className="ab-btn ab-btn-ghost ab-icon-btn",we.setAttribute("aria-label","Forward"),we.title="Forward",we.appendChild(N("arrowRight",14)),we.addEventListener("click",()=>void Ze("forward")),Ce=document.createElement("button"),Ce.type="button",Ce.className="ab-btn ab-btn-ghost ab-icon-btn",Ce.setAttribute("aria-label","Reload page"),Ce.title="Reload page",Ce.appendChild(N("reload",14)),Ce.addEventListener("click",()=>void Ze("reload")),u.append(Le,we,Ce),Ht=document.createElement("div"),Ht.className="ab-omnibox";let g=N("globe",13,"ab-svg-icon ab-url-icon");B=document.createElement("input"),B.type="text",B.className="ab-url-input",B.placeholder="Enter URL to open in agent-browser…",B.setAttribute("aria-label","Page URL"),B.setAttribute("spellcheck","false"),B.setAttribute("autocomplete","off"),B.addEventListener("focus",()=>{ct=!0,B.select()}),B.addEventListener("blur",()=>{ct=!1,U()}),B.addEventListener("keydown",(c)=>{if(c.key==="Enter"&&!c.isComposing){c.preventDefault();let b=B.value.trim();if(!b)return;ct=!1,B.blur(),Ze("navigate",{url:b})}else if(c.key==="Escape")ct=!1,B.blur()});let x=document.createElement("div");x.className="ab-pill-group",ge=document.createElement("button"),ge.type="button",ge.className="ab-pill",ge.setAttribute("aria-label","Toggle live command activity feed"),ge.title="Toggle live command activity",Gt=document.createElement("span"),Gt.textContent="0",ge.append(N("activity",12),Gt),ge.addEventListener("click",()=>{q=q==="activity"?"none":"activity",U()}),_e=document.createElement("button"),_e.type="button",_e.className="ab-pill",_e.setAttribute("aria-label","Toggle console and page errors drawer"),_e.title="Toggle console and page errors",dt=document.createElement("span"),dt.style.display="inline-flex",dt.appendChild(N("warning",12)),Vt=document.createElement("span"),Vt.textContent="0",_e.append(dt,Vt),_e.addEventListener("click",()=>{q=q==="console"?"none":"console",U()}),x.append(ge,_e),lt=document.createElement("div"),lt.className="ab-omnibox-progress",lt.hidden=!0,Ht.append(g,B,x,lt);let v=document.createElement("div");v.className="ab-group",ye=document.createElement("button"),ye.type="button",ye.className="ab-btn",ye.setAttribute("aria-label","Pick element on page and attach @eN ref to chat"),ye.title="Pick element and attach @eN ref to chat";let W=document.createElement("span");W.className="ab-btn-text-optional",W.textContent="Pick @ref",ye.append(N("crosshair",13),W),ye.addEventListener("click",()=>{let c=_.mode==="pick"?"viewport":"pick";pt(c)}),Oe=document.createElement("button"),Oe.type="button",Oe.className="ab-btn",Oe.setAttribute("aria-label","Toggle Chrome DevTools inspector");let y=document.createElement("span");y.className="ab-btn-text-optional",y.textContent="DevTools",Oe.append(N("code",13),y),Oe.addEventListener("click",()=>{let c=_.mode==="devtools"?"viewport":"devtools";pt(c)}),v.append(ye,Oe);let ee=document.createElement("span");ee.className="ab-sep",ee.setAttribute("aria-hidden","true"),De=document.createElement("select"),De.className="ab-select",De.setAttribute("aria-label","Viewport size preset");for(let[c,b]of[["fit","Fit panel"],["mobile","Mobile 390×844"],["tablet","Tablet 768×1024"],["desktop","Desktop 1280×800"]]){let C=document.createElement("option");C.value=c,C.textContent=b,De.appendChild(C)}De.addEventListener("change",()=>{let c=De.value;me("POST","/api/viewport",{preset:c,viewerScale:ir(),colorScheme:Ft}).then((b)=>{_=b,U()}).catch((b)=>{L.toast({kind:"error",message:b instanceof Error?b.message:String(b)})})}),ke=document.createElement("button"),ke.type="button",ke.className="ab-btn ab-btn-ghost",ke.title="Render native <select> popups in-page (base-select)",ke.setAttribute("aria-label","Toggle in-page native select rendering");let k=document.createElement("span");k.className="ab-btn-text-optional",k.textContent="Selects",ke.append(N("listBox",13),k),ke.addEventListener("click",()=>{me("POST","/api/viewport",{selectCompatibility:!_.selectCompatibility}).then((c)=>{_=c,U()}).catch((c)=>{L.toast({kind:"error",message:c instanceof Error?c.message:String(c)})})}),We=document.createElement("button"),We.type="button",We.className="ab-btn ab-btn-ghost ab-icon-btn ab-soft-kb",We.setAttribute("aria-label","Open touch keyboard"),We.appendChild(N("keyboard",14)),xe=document.createElement("textarea"),xe.className="ab-hidden-kb",xe.setAttribute("aria-hidden","true"),xe.tabIndex=-1;let F="";We.addEventListener("click",()=>{F="",xe.value="",xe.focus()}),xe.addEventListener("input",()=>{let c=xe.value;if(c.endsWith(`
`)){let J=c.slice(0,-1),z=rr(F,J),f=F.length-z,E=J.slice(z);F="",xe.value="",me("POST","/api/type",{backspaces:f,text:E,enter:!0});return}let b=rr(F,c),C=F.length-b,H=c.slice(b);F=c,me("POST","/api/type",{backspaces:C,text:H,enter:!1})}),Se.append(u,Ht,v,ee,De,ke,We,xe),Re=document.createElement("div"),Re.className="ab-hint",Re.hidden=!0,Xe=document.createElement("div"),Xe.className="ab-drawer",Xe.hidden=!0,$t.append(e,nt,Se,Re,Xe),document.addEventListener("keydown",(c)=>{if((c.metaKey||c.ctrlKey)&&c.key.toLowerCase()==="l"){c.preventDefault(),B.focus(),B.select();return}if(c.key==="Escape"&&!c.defaultPrevented){if(q!=="none"){let b=q==="activity"?ge:_e;q="none",U(),b.focus()}else if(_.mode==="pick")pt("viewport");else if(fe&&!se)fe=!1,be=null,U(),Ee.focus()}}),new ResizeObserver(()=>{Fo()}).observe($t),window.addEventListener("resize",()=>{ar()}),Fo()}function rr(e,o){let r=Math.min(e.length,o.length),s=0;while(s<r&&e[s]===o[s])s+=1;return s}async function Ze(e,o={}){let r=e==="navigate"?o.url:void 0,s=!1;if(r||e==="reload"||e==="back"||e==="forward"){if(r)Bo=r;Ve=!0,U()}try{_=await me("POST","/api/nav",{op:e,...o})}catch(i){s=!0,await L.toast({kind:"error",message:i instanceof Error?i.message:String(i)})}finally{if(Ve=!1,Bo=null,U(),s&&r)B.value=r}}async function pt(e){try{_=await me("POST","/api/mode",{mode:e,colorScheme:Ft}),U()}catch(o){await L.toast({kind:"error",message:o instanceof Error?o.message:String(o)})}}function Xr(e){let o=[`### agent-browser Command (\`${e.session}\`)`,`- **Action**: \`${e.action}\``,`- **Params**: \`${JSON.stringify(e.params)}\``,`- **Status**: **${e.status.toUpperCase()}**${e.durationMs!==null?` (${e.durationMs}ms)`:""}`,...e.dataPreview?[`- **Result**: \`${e.dataPreview}\``]:[]].join(`
`),r=zt();L.attach({providerId:"agent-browser",id:`act-${e.id}`,title:`${e.action} (${e.status})`,url:r?.url||"http://localhost:4848",text:o}).then(()=>L.toast({kind:"success",message:`Attached ${e.action} to composer`})).catch((s)=>{L.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}function Br(e){let o=zt(),r=Ho(e),s=[`### Browser ${e.kind==="page_error"?"Uncaught Exception":`Console ${e.level.toUpperCase()}`} (\`${e.session}\`)`,`- **Page**: ${o?.url||"about:blank"}`,...e.line!==null?[`- **Line**: ${e.line}${e.column!==null?`:${e.column}`:""}`]:[],"```text",r,"```"].join(`
`);L.attach({providerId:"agent-browser",id:`con-${e.seq}`,title:`[${e.level.toUpperCase()}] ${e.text.slice(0,48)}`,url:o?.url||"http://localhost:4848",text:s}).then(()=>L.toast({kind:"success",message:"Attached console event to composer"})).catch((i)=>{L.toast({kind:"error",message:i instanceof Error?i.message:String(i)})})}function U(){if(!Bt)return;let e=zt(),o=Boolean(e),r=_.sessions.length===0?"empty":`${e?.session??""}|${_.sessions.map((u)=>`${u.session}:${u.engine}`).join(",")}`;if(r!==er)if(er=r,le.innerHTML="",_.sessions.length===0){let u=document.createElement("option");u.value="",u.textContent="No session",le.appendChild(u),le.disabled=!0,le.title="No active agent-browser session"}else{le.disabled=!1;for(let u of _.sessions){let g=document.createElement("option");g.value=u.session;let x=u.session.startsWith("oc-")?"chat":"panel";g.textContent=`${u.session} · ${x} (${u.engine})`,g.selected=u.session===e?.session,le.appendChild(g)}le.title=e?`${e.session} (${e.session.startsWith("oc-")?"openchamber_web chat session":"panel/CLI session"})`:"Active agent-browser session"}if(Ae.disabled=!o,Ae.setAttribute("aria-pressed",_.sessionPinned?"true":"false"),Ae.title=_.sessionPinned?"Pinned: browser.open will not switch away from this session":"Pin current session (prevent auto-follow on browser.open)",he.disabled=!o,he.title=e?`Copy: agent-browser --session ${e.session}`:"No active session to copy",Ee.disabled=se,Ee.dataset.tone=!o||fe?"active":"",nt.hidden=!fe,ve.disabled=se,ce.disabled=se,Pe.disabled=se,Pe.textContent=se?"Launching…":"Launch",je.disabled=se,be)$e.hidden=!1,$e.replaceChildren(N("error",13),document.createTextNode(be));else $e.hidden=!0;He.hidden=!o;let s=e?e.tabs.length>0?e.tabs:[{tabId:"t1",title:e.title||"Tab 1",url:e.url,type:"page",active:!0}]:[],i=e?`${e.session}|${s.map((u)=>`${u.tabId}:${u.active?"1":"0"}:${u.title||u.url}`).join("|")}`:"none";if(i!==tr){if(tr=i,He.innerHTML="",e){for(let g of s){let x=document.createElement("div");x.className="ab-tab-item",x.dataset.active=g.active?"true":"false";let v=document.createElement("button");v.type="button",v.className="ab-tab",v.setAttribute("role","tab"),v.setAttribute("aria-selected",g.active?"true":"false"),v.dataset.active=g.active?"true":"false",v.title=`${g.title||g.url||g.tabId}`,v.addEventListener("click",()=>{if(!g.active)Ze("tab_switch",{tabId:g.tabId})});let W=document.createElement("span");if(W.className="ab-tab-label",W.textContent=g.title||g.url||g.tabId,v.appendChild(W),x.appendChild(v),s.length>1){let y=document.createElement("button");y.type="button",y.className="ab-tab-close",y.setAttribute("aria-label",`Close ${g.title||g.tabId}`),y.title=`Close ${g.title||g.tabId}`,y.appendChild(N("close",11)),y.addEventListener("click",()=>{Ze("tab_close",{tabId:g.tabId})}),x.appendChild(y)}He.appendChild(x)}let u=document.createElement("button");u.type="button",u.className="ab-btn ab-btn-ghost ab-icon-btn",u.setAttribute("aria-label","New tab"),u.title="Open new tab",u.appendChild(N("plus",14)),u.addEventListener("click",()=>void Ze("tab_new",{url:"about:blank"})),He.appendChild(u)}}de.hidden=Ge;let p=`${_.dashboardRunning?"live":"idle"}`;if(p!==or){if(or=p,de.replaceChildren(),_.dashboardRunning){let u=document.createElement("span");u.className="ab-live-dot",u.setAttribute("aria-hidden","true");let g=document.createElement("span");g.textContent=":4848",de.append(u,N("dashboard",12),g),de.title="Standalone agent-browser dashboard is running on :4848"}else{let u=document.createElement("span");u.textContent=":4848",de.append(N("dashboard",12),u),de.title="Start and open standalone agent-browser dashboard (:4848)"}de.dataset.tone=_.dashboardRunning?"active":""}if(Le.disabled=!o||Ve,we.disabled=!o||Ve,Ce.disabled=!o||Ve,Ce.classList.toggle("ab-spinning",Ve),lt.hidden=!Ve,B.disabled=Ve||se,B.placeholder=o?"Enter URL or path…":"Enter URL to launch a browser session…",!ct)B.value=Bo??e?.url??"";let T=e?.commandCount??_.recentActivity.length;Gt.textContent=String(T),ge.setAttribute("aria-expanded",q==="activity"?"true":"false");let m=e?.errorCount??0,j=e?.warningCount??0,Z=m+j,pe=m>0?"error":"warning";if(pe!==nr)nr=pe,dt.replaceChildren(N(pe,12));Vt.textContent=String(Z),_e.dataset.tone=m>0?"error":j>0?"warn":"",_e.setAttribute("aria-expanded",q==="console"?"true":"false"),ye.disabled=!o,ye.setAttribute("aria-pressed",_.mode==="pick"?"true":"false");let Se=Boolean(e?.canInspectDevTools);if(Oe.hidden=Ge&&_.mode!=="devtools",Oe.disabled=!Se,Oe.title=Se?"Inspect live tab with bundled Chrome DevTools":"Chrome DevTools requires an active local Chrome session",Oe.setAttribute("aria-pressed",_.mode==="devtools"?"true":"false"),De.value=_.viewportPreset,De.disabled=!o,ke.disabled=!o,ke.setAttribute("aria-pressed",_.selectCompatibility?"true":"false"),_.mode==="pick"){Re.hidden=!1,Re.replaceChildren();let u=document.createElement("span");u.className="ab-hint-lead";let g=document.createElement("span");if(g.textContent=Ge?"Pick mode — tap any element to attach its @eN ref to chat.":"Pick mode — hover any element to preview its @eN ref, then click to attach it to chat.",u.append(N("crosshair",14),g),!Ge){let v=document.createElement("kbd");v.className="ab-kbd",v.textContent="Esc",u.appendChild(v)}let x=document.createElement("button");x.type="button",x.className="ab-btn",x.textContent=Ge?"Cancel":"Cancel (Esc)",x.addEventListener("click",()=>void pt("viewport")),Re.append(u,x)}else if(Ge&&_.mode==="devtools"){Re.hidden=!1,Re.replaceChildren();let u=document.createElement("span");u.className="ab-hint-lead";let g=document.createElement("span");g.textContent="Chrome DevTools is sized for desktop — switch back to page view for phone.",u.append(N("code",14),g);let x=document.createElement("button");x.type="button",x.className="ab-btn",x.textContent="Back to Page",x.addEventListener("click",()=>void pt("viewport")),Re.append(u,x)}else Re.hidden=!0;if(q==="none")Xe.hidden=!0;else{Xe.hidden=!1,Xe.replaceChildren();let u=document.createElement("div");u.className="ab-drawer-head";let g=document.createElement("div");g.className="ab-drawer-title";let x=document.createElement("div");x.className="ab-drawer-controls";let v=document.createElement("div");if(v.className="ab-drawer-list",q==="activity"){let y=[..._.recentActivity].reverse().slice(0,25),ee=document.createElement("span");if(ee.className="ab-drawer-count",ee.textContent=`${y.length}`,g.append(N("activity",13),document.createTextNode("Command Activity"),ee),y.length===0){let k=document.createElement("div");k.className="ab-log-empty",k.textContent="No agent-browser commands recorded yet in this session.",v.appendChild(k)}else for(let k of y){let F=document.createElement("div");F.className="ab-log-row";let R=document.createElement("span");R.className="ab-log-badge",R.dataset.status=k.status,R.textContent=k.status==="running"?"RUN":k.durationMs!==null?`${k.durationMs}ms`:k.status.toUpperCase();let c=document.createElement("span");c.className="ab-log-main";let b=Zn(k.params.selector??k.params.url??k.params.key);if(c.textContent=k.action,b){let J=document.createElement("span");J.className="ab-log-target",J.textContent=b,c.appendChild(J)}c.title=JSON.stringify(k.params);let C=document.createElement("span");C.className="ab-log-time",C.textContent=Go(k.finishedAt??k.startedAt);let H=document.createElement("button");H.type="button",H.className="ab-btn ab-btn-ghost ab-row-attach",H.append(N("attach",11),document.createTextNode("Attach")),H.addEventListener("click",()=>Xr(k)),F.append(R,c,C,H),v.appendChild(F)}}else{let y=[..._.recentConsole].reverse(),k=(Ke?y.filter((R)=>R.level==="error"||R.kind==="page_error"):y).slice(0,25),F=document.createElement("span");if(F.className="ab-drawer-count",F.textContent=Ke?`${k.length} of ${y.length}`:`${y.length}`,g.append(N(m>0?"error":"warning",13),document.createTextNode("Console & Errors"),F),y.length>0&&m>0&&m<y.length){let R=document.createElement("button");R.type="button",R.className="ab-btn ab-btn-ghost ab-row-attach",R.setAttribute("aria-pressed",Ke?"true":"false"),R.textContent=Ke?"Show all":"Errors only",R.addEventListener("click",()=>{Ke=!Ke,U()}),x.appendChild(R)}if(k.length===0){let R=document.createElement("div");R.className="ab-log-empty",R.textContent=Ke?"No console errors in this session.":"No console messages or page errors recorded.",v.appendChild(R)}else for(let R of k){let c=document.createElement("div");c.className="ab-log-row";let b=document.createElement("span");b.className="ab-log-badge",b.dataset.status=R.level==="error"||R.kind==="page_error"?"error":R.level==="warn"?"warn":"neutral",b.textContent=R.kind==="page_error"?"ERR":R.level.toUpperCase();let C=Ho(R),H=document.createElement("span");H.className="ab-log-main",H.textContent=C,H.title=C;let J=document.createElement("span");J.className="ab-log-time",J.textContent=Go(R.timestamp);let z=document.createElement("button");z.type="button",z.className="ab-btn ab-btn-ghost ab-row-attach",z.append(N("attach",11),document.createTextNode("Attach")),z.addEventListener("click",()=>Br(R)),c.append(b,H,J,z),v.appendChild(c)}}let W=document.createElement("button");W.type="button",W.className="ab-btn ab-btn-ghost ab-icon-btn ab-row-attach",W.setAttribute("aria-label","Close drawer"),W.title="Close (Esc)",W.appendChild(N("close",12)),W.addEventListener("click",()=>{let y=q==="activity"?ge:_e;q="none",U(),y.focus()}),x.appendChild(W),u.append(g,x),Xe.append(u,v)}Fo()}L.onReady((e)=>{if(vo(e,document.documentElement),Ft=e.theme.mode,Ge=e.device?.formFactor==="phone",!Bt)Bt=!0,$r(),me("GET","/api/state").then((o)=>{_=o,U(),Xo()}).catch(()=>{U()}),matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change",()=>{Xt=0,Xo()});else Xt=0,Xo(),U()});L.onServiceEvent((e)=>{if(e.topic==="state"&&e.data&&typeof e.data==="object"){_=e.data,U();return}if(e.topic==="activity"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===(_.activeSession??_.sessions[0]?.session)){let r=_.recentActivity.findIndex((i)=>i.id===o.id),s=r>=0?_.recentActivity.map((i,p)=>p===r?o:i):[..._.recentActivity.slice(-39),o];if(_={..._,recentActivity:s},q==="activity")U()}return}if(e.topic==="console"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===(_.activeSession??_.sessions[0]?.session)){if(_={..._,recentConsole:[..._.recentConsole.slice(-39),o]},q==="console")U()}return}if(e.topic==="element-picked"&&e.data&&typeof e.data==="object"){let o=e.data,r=o.ref?`${o.ref} <${o.tag}>${o.accessibleName?` "${o.accessibleName.slice(0,24)}"`:""}`:`<${o.tag}> ${o.selector.slice(0,28)}`;L.attach({providerId:"agent-browser",id:`pick-${Date.now()}`,title:r,url:o.url||"http://localhost:4848",text:Vr(o)}).then(()=>L.toast({kind:"success",message:`Attached ${r} to chat composer`})).catch((s)=>{L.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}});})();
