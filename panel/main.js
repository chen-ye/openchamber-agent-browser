(()=>{var g="openchamber.sdk",A=1;var Kt=`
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
`;function en(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let i=s.target===e?o:s.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let u=r.get(i);if(u!==void 0)clearTimeout(u);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var or=`(${en.toString()})(document);`;var Wt=128,jt=65536;var mt=128;var St=65536;var Jt=8000,Yt=192000,Qt=120000;var tn=(e)=>{let o=[],r=0,s=0;return{push:(i)=>{o.push(i),s+=i.length;while(s-r>e&&o.length>1){let u=o.shift();s-=u?.length??0,r=0}},pull:(i)=>{let u=0;while(u<i.length&&o.length>0){let _=o[0],c=Math.min(i.length-u,_.length-r);if(i.set(_.subarray(r,r+c),u),u+=c,r+=c,r>=_.length)o.shift(),s-=_.length,r=0}i.fill(0,u)},clear:()=>{o.length=0,r=0,s=0},get size(){return s-r}}};var sn=/^[a-z][a-z0-9-]{0,39}$/;var on=(e)=>Object(e)===e&&!Array.isArray(e),Zt=(e,o)=>Object.keys(e).every((r)=>o.includes(r)),nn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,rn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,an=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let r of e){if(!on(r)||!sn.test(r.id)||!nn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(o.has(r.id))return!1;if(o.add(r.id),r.kind==="button"){if(!Zt(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Zt(r,["kind","id","label","value","options","disabled"]))return!1;if(!rn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let i of r.options){if(!on(i)||!Zt(i,["value","label"])||!rn(i.value)||!nn(i.label)||s.has(i.value))return!1;s.add(i.value)}if(!s.has(r.value))return!1}return!0};var cn=["{id}","{segment}","{segments+}"];var Wr=new Set(cn);var ln=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Zr=new Set(ln);var Tt=20000000,ft=256;var qt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,dn=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==o.bytes[r])return!1;return!0};var pn=/^[A-Za-z0-9_-]{1,80}$/;var un=["left","right","top","bottom"];var En=(e,o=0,r={remaining:16000})=>{if(--r.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of s)if(!En(i,o+1,r))return!1;return!0},eo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(eo);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(eo)}return String(e)===e||Number.isFinite(e)},to=(e)=>{try{if(String(e.id)!==e.id||!pn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!un.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!En(e.data)||!eo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var _n=/^[0-9a-f]{7,64}$/i,mn=(e)=>_n.test(e),oo=255,Sn=(e,o,r)=>({openSurface:(s,i)=>e({channel:g,v:A,type:"open-surface",id:o(),payload:i===void 0?{surfaceId:s}:{surfaceId:s,options:i}}),openCommit:(s)=>mn(s)?e({channel:g,v:A,type:"open-commit",id:o(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let i=s.trim();if(!i||i.length>oo)return r(`Base must contain 1 to ${oo} characters.`);return e({channel:g,v:A,type:"open-walkthrough",id:o(),payload:{base:i}})}});var ro=2000;var fn=["file","directory","other","missing"],so=(e)=>Boolean(e&&"sessionId"in e),ao=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var bt=500,ht=32000,bn=16000,hn=128,gn=200,gt=2000,An=16000,On=80,Rn=200,xn=16000;var vn=2000;var io=20000,At=1024,Ot=2000000;var Rt=64000,xt=8000,co=4000;var lo=960000;var yn=999,kn=1e4,at=500,In=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Cn=["stopped","starting","ready","failed"],ur=new Set(In),Mn=(e)=>ur.has(e),Nn=(e)=>e&&Mn(e)?e:"HOST_REJECTED",Qe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Qe);if(Object(e)===e)return Object.values(e).every(Qe);return!1},Un=(e)=>Qe(e)&&JSON.stringify(e).length<=xn,Tn=(e)=>e?.trim().slice(0,Rn)??"",Be=(e)=>{let o=e.id.trim().slice(0,hn),r=e.title.trim().slice(0,gn),s=e.url.trim().slice(0,gt),i=e.text?.trim().slice(0,An),u=e.author?.trim().slice(0,On),_=e.kind==="pull"?"pull":"issue",c={providerId:e.providerId.trim(),id:o,title:r||o,url:s,kind:_};if(i)c.text=i;if(u)c.author=u;if(_==="pull"){let h=Tn(e.branches?.head),S=Tn(e.branches?.base);if(h&&S)c.branches={head:h,base:S}}if(Un(e.data))c.data=e.data;return c},po=(e)=>{let o=Be(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},uo=(e)=>{let o={text:e.text.trim().slice(0,bn)};if(e.send)o.send=!0;return o},Eo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(yn,Math.max(0,Math.round(e)))},_o=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(kn,Math.max(0,Math.ceil(e)))};var Ze=(e)=>e.length>0&&e.length<=At&&!e.includes("\x00")&&!e.includes("\\");var vt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>vn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Er=new Set(Cn),mo=(e)=>Boolean(e&&"status"in e&&Er.has(String(e.status))&&!("body"in e)),yt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),So=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),To=(e)=>Boolean(e&&"written"in e&&e.written===!0),fo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),_r=new Set(fn),bo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&_r.has(String(e.kind))&&Number.isFinite(e.size)),ho=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),mr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Sr=(e)=>Object(e)===e?e:null,no=(e)=>String(e)===e&&e.length>0,Tr=(e)=>{if(!no(e.id))return null;if(e.ok===!0){let o={channel:g,v:A,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&no(e.error))return{channel:g,v:A,type:"result",id:e.id,ok:!1,error:e.error,code:Nn(no(e.code)?e.code:void 0)};return null},go=(e)=>{let o=Sr(e);if(!o||o.channel!==g||o.v!==A)return null;if(o.type==="result")return Tr(o);if(!mr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var wn=(e,o,r,s)=>{let i={channel:g,v:A},u=(c)=>c!==void 0&&(!c.trim()||c.length>1024),_=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(c)=>{if(u(c.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(c.sessionId!==void 0&&!s())return _();return e({...i,type:"session-link",id:o(),payload:{...Be(c),sessionId:c.sessionId}})},sessionUnlink:({url:c,sessionId:h})=>{if(u(h))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return _();let S=c.trim().slice(0,gt);if(!S)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:o(),payload:{url:S,sessionId:h}})}}};var Ln=(e)=>{if(!e||Object(e)!==e)return!1;let o=e;if(o.kind==="image"){let r=String(o.mime),s=String(o.dataUrl),i=o.background===null?null:String(o.background);return r===o.mime&&r.length>0&&s===o.dataUrl&&s.startsWith("data:")&&(i===null||i===o.background)}if(o.kind==="symbol"){let r=String(o.symbol),s=o.color===null?null:String(o.color);return r===o.symbol&&r.length>0&&(s===null||s===o.color)}return!1};var Pn=(e,o,r,s)=>{let i={channel:g,v:A},u=async(_)=>{if(_.kind!=="projects")r(_.projectId);let c=await e({...i,type:"workspace-read",id:o(),payload:_});if(!c||!("kind"in c)||!("state"in c)||c.kind!==_.kind)return s("Host did not return workspace data.");return c};return{listProjects:async()=>{let _=await u({kind:"projects"});if(_.kind!=="projects")return s("Expected projects.");return _},getProjectIcon:async(_)=>{r(_);let c=await e({...i,type:"project-icon",id:o(),payload:{projectId:_}});if(!Ln(c))return s("Host did not return a project icon.");return c},listWorktrees:async(_)=>{let c=await u({kind:"worktrees",projectId:_});if(c.kind!=="worktrees")return s("Expected worktrees.");return c},listSessions:async(_)=>{let c=await u({kind:"sessions",projectId:_});if(c.kind!=="sessions")return s("Expected sessions.");return c}}};var Dn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),fr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class m extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Gn=()=>Promise.reject(new m("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),kt=()=>Promise.reject(new m("BAD_PATH",`File path must be 1 to ${At} characters without NUL or backslash.`)),It=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new m("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},b=(e)=>(e.value+=1,`oc-${e.value}`),Ao=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new m("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??io,i=new Set,u=new Set,_=new Set,c=new Set,h=new Set,S=new Set,N=new Set,M=new Set,U=new Set,z=new Set,x=new Set,W=new Set,R=[],K=null,j=null,Y=new Set,G=new Set,q=null,l=null,O=!1,w=new Map,me=new Map,Ie=new Map,ee=!1,f={value:0},E=null,Ce=null,rt=!1,st=!1,Vo=null,ae=null,Bo=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},te=(t)=>{o.parent.postMessage(t,"*")},Fo=()=>{if(ee||o.parent===o||W.size===0||E?.features?.lateGenerateResults!==!0)return;te({channel:g,v:A,type:"generate-late-listen"})},L=(t,n)=>{for(let p of t)try{p(n)}catch(d){console.error(d)}},zo=(t)=>{if(!(t instanceof MessageEvent))return;if(!r(t.source))return;let n=go(t.data);if(!n)return;if(n.type==="workspace"){let d=me.get(n.payload.subscriptionId);if(d)L([d],n.payload.snapshot);return}if(n.type==="shells"){let d=Ie.get(n.payload.subscriptionId);if(d)L([d],n.payload.snapshot);return}if(n.type==="microphone-audio"){ae?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let d=ae;if(!d)return;ae=null,d.release(),L(d.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(E=n.payload,Ce=Bo(n.payload.session),L(i,n.payload),L(u,n.payload.directory),L(_,n.payload.session),Ce)L(c,Ce);if(L(h,n.payload.connection),L(S,n.payload.settings),L(N,n.payload.item),n.payload.block)L(M,n.payload.block);Fo();return}if(n.type==="service-event"){L(U,n.payload);return}if(n.type==="generate-late"){if(W.size===0)R.push(n.payload);else L(W,n.payload);return}if(n.type==="directory"){if(E)E={...E,directory:n.payload.directory};L(u,n.payload.directory);return}if(n.type==="session"){if(E)E={...E,session:n.payload.session};if(!n.payload.session)Ce=null;else if(Ce?.sessionId!==n.payload.session.id)Ce=Bo(n.payload.session);L(_,n.payload.session);return}if(n.type==="session-lifecycle"){Ce=n.payload,L(c,n.payload);return}if(n.type==="connection"){if(E)E={...E,connection:n.payload.connection};L(h,n.payload.connection);return}if(n.type==="settings"){if(E)E={...E,settings:n.payload.settings};L(S,n.payload.settings);return}if(n.type==="item"){if(E)E={...E,item:n.payload.item};L(N,n.payload.item);let d=t.ports[0];d?.postMessage(null),d?.close();return}if(n.type==="status-control-event"){L(z,n.payload);return}if(n.type==="popover-closed"){L(x,n.payload);return}if(n.type==="action"){let d=(y)=>{if(!ee)te({channel:g,v:A,type:"action-result",id:n.id,payload:y})},v=j;if(!v){d({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>v(n.payload)).then(()=>d({ok:!0}),(y)=>{let P=(y instanceof Error?y.message:String(y)).trim();d({ok:!1,error:(P||"Action failed.").slice(0,at)})});return}if(n.type==="file-open"){let d=n.payload;if(l&&dn(l,d))return;l=d,L(Y,n.payload);return}if(n.type==="file-saved"){L(G,n.payload.version);return}if(n.type==="file-snapshot"){let d=(P)=>{if(!ee)te({channel:g,v:A,type:"file-snapshot-result",id:n.id,payload:P})},v=(P)=>d({error:(P.trim()||"Could not read the edited file.").slice(0,at)}),y=q;if(!y){v("This extension does not edit files.");return}Promise.resolve().then(()=>y(n.payload.purpose)).then((P)=>{if(qt(P)>Tt){v(`The file is over ${Tt} ${"bytes"in P?"bytes":"characters"}.`);return}if(P.version.length>ft){v(`The snapshot version is over ${ft} characters.`);return}d({snapshot:"bytes"in P?{bytes:P.bytes,version:P.version}:{content:P.content,version:P.version}})},(P)=>v(P instanceof Error?P.message:String(P)));return}if(n.type==="resolve"){let d=(y)=>{te({channel:g,v:A,type:"resolve-result",id:n.id,payload:y})},v=K;if(!v){d({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>v(n.payload)).then((y)=>d({item:y?Be(y):null}),(y)=>{let P=(y instanceof Error?y.message:String(y)).trim();d({error:(P||"Command failed.").slice(0,at)})});return}let p=w.get(n.id);if(!p)return;if(clearTimeout(p.timer),w.delete(n.id),n.ok){p.resolve(n.payload);return}p.reject(new m(n.code,n.error))};o.addEventListener("message",zo),te({channel:g,v:A,type:"hello"});let J=(t,n=s)=>{if(ee||o.parent===o)return Promise.reject(new m("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,d)=>{let v=setTimeout(()=>{w.delete(t.id),d(new m("HOST_TIMEOUT","Host did not answer in time."))},n);w.set(t.id,{resolve:p,reject:d,timer:v}),te(t)})},F=(t)=>J(t).then(()=>{return}),V={channel:g,v:A},Bt=(t)=>{if(!ee&&o.parent!==o)te(t)},Ko=()=>Bt({...V,type:"file-save"}),Ft=()=>{if(!ee&&o.parent!==o)te({...V,type:"microphone-close",id:b(f)})},er=async()=>{if(ae)throw new m("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new m("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new m("UNSUPPORTED","This frame has no Web Audio.");let n=new t;if(n.sampleRate<Jt||n.sampleRate>Yt)throw n.close().catch(()=>{return}),new m("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let p=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,d=tn(Math.round(n.sampleRate/4)),v=n.createScriptProcessor(1024,1,1);v.onaudioprocess=(pe)=>d.pull(pe.outputBuffer.getChannelData(0));let y=n.createMediaStreamDestination();v.connect(y);let P=new Set,Ye={queue:d,endedListeners:P,release:()=>{v.onaudioprocess=null,v.disconnect(),d.clear();for(let pe of y.stream.getTracks())pe.stop();n.close().catch(()=>{return})}};ae=Ye;try{let pe=await J({...V,type:"microphone-open",id:b(f),payload:{sampleRate:n.sampleRate}},Qt);if(!pe||!("opened"in pe)||pe.opened!==!0)throw new m("HOST_REJECTED","Host did not open the microphone.");if(await p,ae!==Ye)throw new m("DISCONNECTED","The microphone closed while it was opening.")}catch(pe){if(ae===Ye)ae=null;throw Ye.release(),Ft(),pe}return{stream:y.stream,close:()=>{if(ae!==Ye)return;ae=null,Ye.release(),Ft()},onEnded:(pe)=>(P.add(pe),()=>{P.delete(pe)})}},Wo=(t)=>{if(!Dn(t)||!fr(t))return;t.preventDefault(),Ko()},jo=(t)=>{if(!Dn(t)||t.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;t.preventDefault(),Zo(E.popover.id,"escape").catch(()=>{return})},ut=()=>{let t=E?.surface==="popover"?E.popover:void 0;if(!t)return;let n=rt||st;if(Vo===n)return;Vo=n,qo(t.id,n).catch(()=>{return})},Et=()=>{if(E?.surface!=="popover"||rt)return;rt=!0,ut()},Jo=(t)=>{if(E?.surface!=="popover"||t.relatedTarget!==null||!rt)return;rt=!1,ut()},Yo=()=>{if(E?.surface!=="popover"||st)return;st=!0,ut()},Qo=()=>{if(E?.surface!=="popover"||!st)return;st=!1,ut()},Se=(t,n=1024)=>{if(!t.trim()||t.length>n)throw new m("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},zt=async(t,n)=>{if(t.kind!=="projects")Se(t.projectId);let p=b(f);me.set(p,n);try{await F({...V,type:"workspace-subscribe",id:b(f),payload:{subscriptionId:p,query:t}})}catch(d){if(me.delete(p),!ee)te({...V,type:"workspace-unsubscribe",id:b(f),payload:{subscriptionId:p}});throw d}return()=>{if(!me.delete(p)||ee)return;te({...V,type:"workspace-unsubscribe",id:b(f),payload:{subscriptionId:p}})}},tr=async(t,n)=>{if(t.kind==="session")Se(t.sessionId);if(t.kind==="project")Se(t.projectId);let p=b(f);Ie.set(p,n);try{await F({...V,type:"shells-subscribe",id:b(f),payload:{subscriptionId:p,scope:t}})}catch(d){if(Ie.delete(p),!ee)te({...V,type:"shells-unsubscribe",id:b(f),payload:{subscriptionId:p}});throw d}return()=>{if(!Ie.delete(p)||ee)return;te({...V,type:"shells-unsubscribe",id:b(f),payload:{subscriptionId:p}})}},_t=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Wt))throw new m("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!Qe(t.value))throw new m("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>jt)throw new m("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&E?.features?.deviceStorage!==!0)throw new m("UNSUPPORTED","This host does not support device storage.");let n=await J({...V,type:"storage",id:b(f),payload:t});if(!n||!("storage"in n)||n.op!==t.op)throw new m("HOST_REJECTED","Host did not return storage data.");return n},Zo=(t,n)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):F({...V,type:"popover-close",id:b(f),payload:n?{id:t,reason:n}:{id:t}}),qo=(t,n)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):F({...V,type:"popover-anchor",id:b(f),payload:{id:t,active:n}});return o.addEventListener("keydown",jo,!0),o.addEventListener("pointerover",Et),o.addEventListener("pointermove",Et),o.addEventListener("pointerout",Jo),o.addEventListener("focus",Yo),o.addEventListener("blur",Qo),{onAction:(t)=>(j=t,()=>{if(j===t)j=null}),...Pn(J,()=>b(f),Se,(t)=>Promise.reject(new m("HOST_REJECTED",t))),onProjects:(t)=>zt({kind:"projects"},(n)=>{if(n.kind==="projects")t(n)}),onWorktrees:(t,n)=>zt({kind:"worktrees",projectId:t},(p)=>{if(p.kind==="worktrees")n(p)}),onSessions:(t,n)=>zt({kind:"sessions",projectId:t},(p)=>{if(p.kind==="sessions")n(p)}),onRunningShells:(t,n)=>tr(t,n),readShellOutput:async(t,n)=>{Se(t,mt);let p=n?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new m("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let d=n?.tailBytes;if(d!==void 0&&(!Number.isInteger(d)||d<1||d>St))throw new m("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${St}.`);let y=await J({...V,type:"shell-output",id:b(f),payload:{shellId:t,cursor:p,tailBytes:d}});if(!y||typeof y.output!=="string"||!Number.isFinite(y.cursor))throw new m("HOST_REJECTED","Host did not return shell output.");return y},stopShell:async(t)=>{if(Se(t,mt),(await J({...V,type:"shell-stop",id:b(f),payload:{shellId:t}}))?.stopped!==!0)throw new m("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t,n)=>{Se(t),await F({...V,type:"open-session",id:b(f),payload:{sessionId:t,messageId:n?.messageId}})},storage:{get:async(t,n)=>{let p=It(n),d={op:"get",key:t};if(p)d.scope=p;let v=await _t(d);return v.op==="get"&&v.found?v.value:void 0},set:async(t,n,p)=>{let d=It(p),v={op:"set",key:t,value:n};if(d)v.scope=d;await _t(v)},delete:async(t,n)=>{let p=It(n),d={op:"delete",key:t};if(p)d.scope=p;await _t(d)},keys:async(t)=>{let n=It(t),p={op:"keys"};if(n)p.scope=n;let d=await _t(p);if(d.op!=="keys")throw new m("HOST_REJECTED","Expected storage keys.");return d.keys}},onReady:(t)=>{if(i.add(t),E)t(E);return()=>{i.delete(t)}},onDirectory:(t)=>{if(u.add(t),E)t(E.directory);return()=>{u.delete(t)}},onSession:(t)=>{if(_.add(t),E)t(E.session);return()=>{_.delete(t)}},onSessionLifecycle:(t)=>{if(c.add(t),Ce)t(Ce);return()=>{c.delete(t)}},onConnection:(t)=>{if(h.add(t),E)t(E.connection);return()=>{h.delete(t)}},onSettings:(t)=>{if(S.add(t),E)t(E.settings);return()=>{S.delete(t)}},onItem:(t)=>{if(N.add(t),E)t(E.item);return()=>{N.delete(t)}},onBlock:(t)=>{if(M.add(t),E?.block)t(E.block);return()=>{M.delete(t)}},onServiceEvent:(t)=>(U.add(t),()=>{U.delete(t)}),onStatusControl:(t)=>(z.add(t),()=>{z.delete(t)}),onPopoverClosed:(t)=>(x.add(t),()=>{x.delete(t)}),setStatusControls:(t)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support status controls."));if(!an(t))return Promise.reject(new m("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return F({...V,type:"status-controls",id:b(f),payload:{controls:t}})},openPopover:(t)=>{if(E?.features?.popovers!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support popovers."));if(!to(t))return Promise.reject(new m("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return F({...V,type:"popover-open",id:b(f),payload:t})},closePopover:Zo,setPopoverAnchorActive:qo,onResolve:(t)=>(K=t,()=>{if(K===t)K=null}),toast:(t)=>{let n=t.message.trim();if(!n||n.length>bt)return Promise.reject(new m("HOST_REJECTED",`Toast message must contain 1 to ${bt} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>ht))return Promise.reject(new m("HOST_REJECTED",`Toast copy text must contain 1 to ${ht} characters.`));return F({channel:g,v:A,type:"toast",id:b(f),payload:{...t,message:n}})},openUrl:(t)=>F({channel:g,v:A,type:"open-url",id:b(f),payload:{url:t}}),...Sn(F,()=>b(f),(t)=>Promise.reject(new m("HOST_REJECTED",t))),answerBlock:(t)=>F({channel:g,v:A,type:"block-answer",id:b(f),payload:{text:t.trim().slice(0,ro)}}),writeClipboard:(t)=>F({channel:g,v:A,type:"clipboard-write",id:b(f),payload:{text:t}}),compose:(t)=>F({channel:g,v:A,type:"compose",id:b(f),payload:t}),attach:(t)=>F({channel:g,v:A,type:"attach",id:b(f),payload:Be(t)}),startSession:async(t)=>{if(t.projectId!==void 0)Se(t.projectId);let n=t.worktree;if(n&&n!==!0)if(n.kind==="existing")Se(n.directory);else{if(n.name!==void 0)Se(n.name,200);if(n.baseBranch!==void 0)Se(n.baseBranch,200)}let p=await J({channel:g,v:A,type:"start-session",id:b(f),payload:po(t)},e.requestTimeoutMs??180000);if(!so(p))throw new m("HOST_REJECTED","Host did not return a session.");return p},prompt:(t)=>J({channel:g,v:A,type:"prompt",id:b(f),payload:uo(t)}).then((n)=>{if(!ao(n))throw new m("HOST_REJECTED","Host did not return a prompt result.");return n}),...wn(F,()=>b(f),(t,n)=>Promise.reject(new m(t,n)),()=>E?.features?.sessionLinks===!0),close:()=>F({channel:g,v:A,type:"close",id:b(f)}),oauthStart:()=>F({channel:g,v:A,type:"oauth-start",id:b(f)}),oauthDisconnect:()=>F({channel:g,v:A,type:"oauth-disconnect",id:b(f)}),request:(t)=>(vt(t.path)?J({channel:g,v:A,type:"request",id:b(f),payload:t}):Gn()).then((n)=>{if(!yt(n))throw new m("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(t)=>(vt(t.path)?J({channel:g,v:A,type:"service-request",id:b(f),payload:t}):Gn()).then((n)=>{if(!yt(n))throw new m("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>J({channel:g,v:A,type:"service-status",id:b(f)}).then((t)=>{if(!mo(t))throw new m("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Ze(t)?J({channel:g,v:A,type:"file-read",id:b(f),payload:{path:t}}):kt()).then((n)=>{if(!So(n))throw new m("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(t,n)=>{if(!Ze(t))return kt();if(n.length>Ot)return Promise.reject(new m("FILE_TOO_LARGE",`Content is over ${Ot} characters.`));return J({channel:g,v:A,type:"file-write",id:b(f),payload:{path:t,content:n}}).then((p)=>{if(!To(p))throw new m("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(t)=>(Ze(t)?J({channel:g,v:A,type:"file-list",id:b(f),payload:{path:t}}):kt()).then((n)=>{if(!fo(n))throw new m("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(t)=>(Ze(t)?J({channel:g,v:A,type:"file-stat",id:b(f),payload:{path:t}}):kt()).then((n)=>{if(!bo(n))throw new m("HOST_REJECTED","Host did not return file status.");return n}),generate:(t)=>{let n=t.prompt.trim(),p=t.system?.trim();if(n.length===0||n.length>Rt)return Promise.reject(new m("HOST_REJECTED",`Prompt must be 1 to ${Rt} characters.`));if(p!==void 0&&(p.length===0||p.length>xt))return Promise.reject(new m("HOST_REJECTED",`System prompt must be 1 to ${xt} characters.`));let d=t.maxOutputTokens===void 0?void 0:Math.min(co,Math.max(1,Math.floor(t.maxOutputTokens)));if(d!==void 0&&!Number.isFinite(d))return Promise.reject(new m("HOST_REJECTED","maxOutputTokens must be a number."));let v={prompt:n};if(p!==void 0)v.system=p;if(d!==void 0)v.maxOutputTokens=d;return J({channel:g,v:A,type:"generate",id:b(f),payload:v},e.requestTimeoutMs??lo).then((y)=>{if(!ho(y))throw new m("HOST_REJECTED","Host did not return generated text.");return y})},onLateGenerateResult:(t)=>{W.add(t);for(let n of R.splice(0))L([t],n);return Fo(),()=>{W.delete(t)}},openMicrophone:er,setBadge:(t)=>F({channel:g,v:A,type:"badge",id:b(f),payload:{count:Eo(t)}}),setHeight:(t)=>F({channel:g,v:A,type:"resize",id:b(f),payload:{height:_o(t)}}),onFileOpen:(t)=>{if(Y.add(t),!O)O=!0,o.addEventListener("keydown",Wo,!0);if(l)t(l);return()=>{Y.delete(t)}},onFileSnapshot:(t)=>(q=t,()=>{if(q===t)q=null}),onFileSaved:(t)=>(G.add(t),()=>{G.delete(t)}),reportFileChange:(t)=>Bt({...V,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Ko,reportFileUnsupported:()=>Bt({...V,type:"file-unsupported"}),dispose:()=>{for(let t of me.keys())te({...V,type:"workspace-unsubscribe",id:b(f),payload:{subscriptionId:t}});me.clear();for(let t of Ie.keys())te({...V,type:"shells-unsubscribe",id:b(f),payload:{subscriptionId:t}});if(Ie.clear(),ae)Ft(),ae.release(),ae=null;if(ee=!0,K=null,j=null,q=null,Y.clear(),G.clear(),O)o.removeEventListener("keydown",Wo,!0);o.removeEventListener("message",zo),o.removeEventListener("keydown",jo,!0),o.removeEventListener("pointerover",Et),o.removeEventListener("pointermove",Et),o.removeEventListener("pointerout",Jo),o.removeEventListener("focus",Yo),o.removeEventListener("blur",Qo);for(let t of w.values())clearTimeout(t.timer),t.reject(new m("HOST_UNAVAILABLE","Host client was disposed."));w.clear(),i.clear(),u.clear(),_.clear(),c.clear(),h.clear(),S.clear(),N.clear(),M.clear(),U.clear(),z.clear(),x.clear(),W.clear(),R.length=0}}};var Hn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ys=new Set(Hn);var $n=["none","agent","user"];var Is=new Set($n);var br=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],hr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Xn=(e,o)=>{o.style.colorScheme=e.mode;for(let[r,s]of br)o.style.setProperty(r,e.tokens[s]);for(let[r,s,i]of hr){let u=e.tokens[i]??"";o.style.setProperty(r,u),o.style.setProperty(s,u)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Oo=(e,o)=>{if(Xn(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var gr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},D=(e,o)=>`var(--${e}, var(--oc-${gr[e]}, ${o}))`,Ne=D("surface-background","transparent"),Mt=D("surface-elevated","transparent"),qe=D("surface-elevated-foreground","inherit"),ie=D("surface-foreground","inherit"),H=D("surface-muted-foreground","gray"),Ar=D("surface-muted","transparent"),Fe=D("interactive-border","currentColor"),oe=D("interactive-hover","transparent"),ze=D("interactive-active","transparent"),Ro=D("interactive-selection","transparent"),xo=D("interactive-selection-foreground","inherit"),Me=D("primary","currentColor"),vo=D("primary-text","inherit"),yo=D("error-text","inherit"),Or=D("font-sans","inherit"),ko=D("font-mono","monospace"),zn=D("radius","9px"),Io=`calc(${zn} - 2px)`,Vn=`calc(${zn} - 4px)`,X=(e,o,r="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${r})`,Bn=`background-image: linear-gradient(${oe}, ${oe});`,Co=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,Mo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Fn="box-shadow: var(--oc-sdk-lit);",No=`inset 0 0.5px 0 0 ${X(ie,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Rr=`
:root {
  --oc-sdk-edge: ${X(ie,16)};
  --oc-sdk-field-bg: ${Mt};
  --oc-sdk-raised-bg: ${Ne};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${X(ie,14)};
  --oc-sdk-field-bg: ${X(Ne,50,Mt)};
  --oc-sdk-raised-bg: ${Mt};
  --oc-sdk-field-lift: ${No};
  --oc-sdk-raised-lift: ${No};
  --oc-sdk-lit: ${No};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ct=(e)=>{let o=D(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${D(`${e}-text`,"inherit")}; }`},a=(e)=>`calc(${e}rem / 14)`,xr=`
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
`,Nt=`${Rr}
.oc-sdk { color: ${ie}; font-family: ${Or}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Bn} }
.oc-sdk-mono { font-family: ${ko}; }
.oc-sdk-muted { color: ${H}; }
${Ct("success")}${Ct("warning")}${Ct("error")}${Ct("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Me}; --oc-sdk-tone-text: ${vo}; }

.oc-sdk-btn { border-radius: ${Io}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Vn}; }
.oc-sdk-btn[data-variant="default"] { color: ${vo}; background: ${X(Me,10,Ne)}; border-color: ${X(Me,12)}; ${Fn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${X(Me,16,Ne)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${X(Me,22,Ne)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Ar}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ze}, ${ze}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${qe}; ${Mo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ze}, ${ze}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${oe}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ze}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${D("status-error","red")}; color: ${yo}; background: ${X("var(--oc-sdk-tone)",7,Ne)}; border-color: ${X("var(--oc-sdk-tone)",12)}; ${Fn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${X("var(--oc-sdk-tone)",9,Ne)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${X("var(--oc-sdk-tone)",11,Ne)}; box-shadow: none; }

.oc-sdk-field-note { color: ${H}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${yo}; }
.oc-sdk-input { border-radius: ${Io}; background: var(--oc-sdk-field-bg); color: ${qe}; ${Co("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${H}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Co(X(ie,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Co(D("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${ko}; }

.oc-sdk-search-icon { color: ${H}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Me}; }
.oc-sdk-search-clear { border-radius: ${Vn}; color: ${H}; }
.oc-sdk-search-clear:hover { background: ${oe}; color: ${ie}; }

.oc-sdk-trigger { border-radius: ${Io}; background: var(--oc-sdk-raised-bg); color: ${qe}; ${Mo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ze}, ${ze}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${H}; }
.oc-sdk-trigger-chevron { color: ${H}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${qe}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Mt}; background-clip: padding-box; color: ${qe}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${oe}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ro}; color: ${xo}; }
.oc-sdk-option-check { color: ${ie}; }
.oc-sdk-option[data-destructive="true"] { color: ${yo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${X(D("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${H}; }
.oc-sdk-popup-empty { color: ${H}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Fe}; border-radius: 4px; color: ${ie}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${X(ie,60,Fe)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Fe}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ne}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Me}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Bn} }
.oc-sdk-check-desc { color: ${H}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${X(ie,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${H}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ie}; }
.oc-sdk-tab[aria-selected="true"] { color: ${xo}; background: ${Ro}; border-color: ${Fe}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${qe}; background: var(--oc-sdk-raised-bg); ${Mo} }
.oc-sdk-tab-count { color: ${H}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${X(ie,6)}; color: ${H}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${X("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${oe}; }
.oc-sdk-row[aria-selected="true"] { background: ${Ro}; color: ${xo}; }
.oc-sdk-row-lead { font-family: ${ko}; color: ${H}; }
.oc-sdk-row-sub { color: ${H}; }
.oc-sdk-row-meta { color: ${H}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${H}; }

.oc-sdk-empty-body { color: ${H}; }

.oc-sdk-spinner { color: ${H}; }
.oc-sdk-spinner-ring { border-color: ${Fe}; border-top-color: ${Me}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${X("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${H}; }

.oc-sdk-separator { color: ${H}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${X(Fe,40)}; }

.oc-sdk-progress-label { color: ${H}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${X(ie,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Me}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${D("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${D("success-text","inherit")}; }

.oc-sdk-text a { color: ${vo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${X(Fe,60)}; }
`,Q=`
${Kt}
${xr}
${Nt}`;function Kn(e,o=""){if(typeof e==="string")return e;if(typeof e==="number"||typeof e==="boolean"||typeof e==="bigint")return String(e);if(e===null||e===void 0)return o;return JSON.stringify(e)}function wo(e){let o=new Set(e);if(!o.has("default"))return"default";let r=2;while(o.has(`session-${r}`))r+=1;return`session-${r}`}var Cr={pin:["M12 17v5","M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"],terminal:["M4 17l6-5-6-5","M12 19h8"],check:["M5 13l4 4L19 7"],plusSquare:["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z","M12 8v8","M8 12h8"],plus:["M12 5v14","M5 12h14"],close:["M18 6L6 18","M6 6l12 12"],arrowLeft:["M19 12H5","M12 19l-7-7 7-7"],arrowRight:["M5 12h14","M12 5l7 7-7 7"],reload:["M21 12a9 9 0 1 1-2.64-6.36","M21 3v6h-6"],activity:["M22 12h-4l-3 9L9 3l-3 9H2"],error:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M15 9l-6 6","M9 9l6 6"],warning:["M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z","M12 9v4","M12 17h.01"],crosshair:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M22 12h-4","M6 12H2","M12 6V2","M12 22v-4"],code:["M16 18l6-6-6-6","M8 6l-6 6 6 6"],listBox:["M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z","M7 9h6","M7 13h10","M7 17h7","M16 9l1.5 1.5L19 9"],externalLink:["M15 3h6v6","M10 14L21 3","M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"],keyboard:["M3 6h18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z","M6 10h.01","M10 10h.01","M14 10h.01","M18 10h.01","M8 14h8"],attach:["M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"],copy:["M9 9h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z","M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"],globe:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M2 12h20","M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],chevronDown:["M6 9l6 6 6-6"],filter:["M22 3H2l8 9.46V19l4 2v-8.54L22 3z"]};function k(e,o=14,r="ab-svg-icon"){let s=document.createElementNS("http://www.w3.org/2000/svg","svg");if(s.setAttribute("viewBox","0 0 24 24"),s.setAttribute("width",String(o)),s.setAttribute("height",String(o)),s.setAttribute("fill","none"),s.setAttribute("stroke","currentColor"),s.setAttribute("stroke-width","1.75"),s.setAttribute("stroke-linecap","round"),s.setAttribute("stroke-linejoin","round"),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false"),r)s.setAttribute("class",r);for(let i of Cr[e]){let u=document.createElementNS("http://www.w3.org/2000/svg","path");u.setAttribute("d",i),s.appendChild(u)}return s}var Jn=`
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
`;function Lo(e){let o=e.text.trim(),r=[];for(let s of e.argsPreview){let i=s.trim();if(!i)continue;let u=i;if(i.startsWith("{")&&i.endsWith("}"))try{let _=JSON.parse(i);if(typeof _.type==="string"){if(_.type==="string"&&typeof _.value==="string")u=_.value.trim();else if(typeof _.value==="number"||typeof _.value==="boolean")u=String(_.value);else if(_.type==="undefined")u="undefined";else if(typeof _.description==="string"&&_.description.trim())u=_.description.trim();else if(_.value!==void 0)u=JSON.stringify(_.value,null,2)}}catch{}if(!u)continue;if(u===o||o.includes(u))continue;if(!r.includes(u))r.push(u)}return r.length>0?`${e.text}
${r.join(`
`)}`:e.text}function Po(e){try{return new Date(e).toLocaleTimeString(void 0,{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}var Wn=new WeakMap,jn="";function Do(e,o,r,s){let i=Wn.get(e);if(i)clearTimeout(i);if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),e.offsetWidth,e.setAttribute(r?"data-copied":"data-failed","true"),o){let u=r?"Copied":"Copy failed";if(u===jn)u+=" ";jn=u,o.textContent="",requestAnimationFrame(()=>{o.textContent=u})}Wn.set(e,setTimeout(()=>{if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),o)o.textContent="";s?.()},1800))}var Mr=`
${Nt}
${Jn}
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
`;function Nr(e){let o=e.ref?`### Picked Element \`${e.ref}\` (\`<${e.tag}>\` in \`${e.session}\`)`:`### Picked Element \`<${e.tag}>\` (in \`${e.session}\`)`,r=Object.entries(e.styles).slice(0,8).map(([s,i])=>`${s}: ${i}`).join("; ");return[o,`- **Page**: ${e.title} (${e.url})`,...e.ref?[`- **agent-browser ref**: \`${e.ref}\``]:[],`- **Selector**: \`${e.selector}\``,...e.role?[`- **Role**: \`${e.role}\``]:[],...e.accessibleName?[`- **Accessible Name**: ${JSON.stringify(e.accessibleName)}`]:[],`- **Bounds**: \`${e.bounds.width}×${e.bounds.height}\` at \`(${e.bounds.x}, ${e.bounds.y})\``,...e.textSnippet?[`- **Text**: ${JSON.stringify(e.textSnippet)}`]:[],...r?[`- **Styles**: \`${r}\``]:[]].join(`
`)}var C=Ao(),Go=document.querySelector("#root"),Zn=document.createElement("style");Zn.textContent=Mr;document.head.appendChild(Zn);var T={sessions:[],activeSession:null,sessionPinned:!1,mode:"viewport",viewportPreset:"fit",customViewport:{width:1280,height:800},viewerScale:1,selectCompatibility:!1,harRecording:!1,lastHarPath:null,dashboardUrl:"http://localhost:4848",dashboardRunning:!1,controller:"none",viewGeneration:1,recentActivity:[],recentConsole:[]},Xt="dark",He=!1,Z="none",Ke=!1,Te=!1,fe=null,se=!1,$e=!1,$o=null,ct=!1,$t=0,Yn=0,Xo=!1;async function _e(e,o,r){let s=await C.serviceRequest({method:e,path:o,...r!==void 0?{body:JSON.stringify(r)}:{}}),i=s.body?JSON.parse(s.body):{};if(s.status>=400)throw Error(i.message||`Request ${o} failed (${s.status})`);return i}function Vt(){if(!T.activeSession)return T.sessions[0]??null;return T.sessions.find((e)=>e.session===T.activeSession)??T.sessions[0]??null}function qn(){let e=Math.round(window.devicePixelRatio||1);if(e>=3)return 3;if(e===2)return 2;return 1}async function Ho(){let e=qn();if(e===$t)return;$t=e;try{T=await _e("POST","/api/viewport",{viewerScale:e,colorScheme:Xt}),I()}catch{}}var le,ge,be,tt,ot,Ge,ue,de,nt,xe,ce,Xe,Pe,je,we,Le,ve,Dt,lt,B,he,Gt,Ee,dt,Ht,ye,Ae,De,ke,We,Re,Oe,Ve;function Ur(){let e=document.createElement("div");e.className="ab-row ab-row-top";let o=document.createElement("div");o.className="ab-session-cluster",le=document.createElement("select"),le.className="ab-select",le.setAttribute("aria-label","Active agent-browser session"),le.addEventListener("change",()=>{let l=le.value;if(!l)return;_e("POST","/api/session/select",{session:l}).then((O)=>{T=O,I()}).catch((O)=>{C.toast({kind:"error",message:O instanceof Error?O.message:String(O)})})}),ge=document.createElement("button"),ge.type="button",ge.className="ab-btn ab-btn-ghost ab-icon-btn",ge.setAttribute("aria-label","Pin current session (disable auto-follow on browser.open)"),ge.title="Pin session so browser.open does not switch away",ge.appendChild(k("pin",14)),ge.addEventListener("click",()=>{_e("POST","/api/session/pin",{pinned:!T.sessionPinned}).then((l)=>{T=l,I()}).catch((l)=>{C.toast({kind:"error",message:l instanceof Error?l.message:String(l)})})}),be=document.createElement("button"),be.type="button",be.className="ab-btn ab-btn-ghost",be.setAttribute("aria-label","Copy agent-browser --session flag"),tt=document.createElement("span"),tt.style.display="inline-flex",tt.appendChild(k("terminal",13));let r=document.createElement("span");r.className="ab-btn-text-narrow-hide",r.textContent="CLI",be.append(tt,r),ot=document.createElement("span"),ot.className="ab-sr-only",ot.setAttribute("role","status"),be.addEventListener("click",()=>{let l=Vt();if(!l)return;let O=`agent-browser --session ${l.session}`;C.writeClipboard(O).then(()=>(tt.replaceChildren(k("check",13)),Do(be,ot,!0,()=>{tt.replaceChildren(k("terminal",13))}),C.toast({kind:"success",message:`Copied: ${O}`}))).catch((w)=>{Do(be,ot,!1),C.toast({kind:"error",message:w instanceof Error?w.message:String(w)})})}),ue=document.createElement("button"),ue.type="button",ue.className="ab-btn",ue.setAttribute("aria-label","Start new browser session");let s=document.createElement("span");s.className="ab-btn-text-optional",s.textContent="Session",ue.append(k("plusSquare",13),s),ue.addEventListener("click",()=>{if(se)return;if(Te=!Te,fe=null,Te){if(xe.value=wo(T.sessions.map((l)=>l.session)),!ce.value.trim())ce.value="https://example.com"}if(I(),Te)ce.focus(),ce.select()}),o.append(le,ue,ge,be,ot);let i=document.createElement("span");i.className="ab-sep",i.setAttribute("aria-hidden","true"),Ge=document.createElement("div"),Ge.className="ab-tabs",Ge.setAttribute("role","tablist"),Ge.setAttribute("aria-label","Browser tabs"),de=document.createElement("button"),de.type="button",de.className="ab-btn",de.setAttribute("aria-label","Open full agent-browser dashboard on port 4848"),de.addEventListener("click",()=>{if(He){C.toast({kind:"info",message:"The :4848 dashboard binds to host localhost and is unavailable on phone."});return}_e("POST","/api/dashboard/start",{}).then(async(l)=>{if(!l.running){await C.toast({kind:"error",message:l.error||"Could not start :4848 dashboard"});return}await C.openUrl(l.url)}).catch((l)=>{C.toast({kind:"error",message:l instanceof Error?l.message:String(l)})})}),e.append(o,i,Ge,de),nt=document.createElement("div"),nt.className="ab-new-bar",nt.hidden=!0;let u=document.createElement("div");u.className="ab-new-fields";let _=document.createElement("label");_.className="ab-inline-field";let c=document.createElement("span");c.className="ab-inline-label",c.textContent="Name",xe=document.createElement("input"),xe.className="ab-inline-input ab-inline-input-mono",xe.placeholder="default",xe.value="default",xe.setAttribute("aria-label","New session name"),_.append(c,xe);let h=document.createElement("label");h.className="ab-inline-field ab-inline-field-url";let S=document.createElement("span");S.className="ab-inline-label",S.textContent="URL",ce=document.createElement("input"),ce.className="ab-inline-input ab-inline-input-mono",ce.placeholder="https://example.com",ce.value="https://example.com",ce.setAttribute("aria-label","Initial URL"),h.append(S,ce),Pe=document.createElement("button"),Pe.type="button",Pe.className="ab-btn",Pe.dataset.tone="active",Pe.textContent="Launch",je=document.createElement("button"),je.type="button",je.className="ab-btn ab-btn-ghost",je.textContent="Cancel",je.addEventListener("click",()=>{if(se)return;Te=!1,fe=null,I(),ue.focus()}),Xe=document.createElement("div"),Xe.className="ab-inline-err",Xe.setAttribute("role","alert"),Xe.hidden=!0;let N=()=>{if(se)return;let l=xe.value.trim()||wo(T.sessions.map((w)=>w.session)),O=ce.value.trim()||"https://example.com";se=!0,fe=null,I(),_e("POST","/api/session/create",{session:l,url:O}).then((w)=>{T=w,Te=!1,fe=null}).catch((w)=>{let me=w instanceof Error?w.message:String(w);fe=me,C.toast({kind:"error",message:me})}).finally(()=>{se=!1,I()})};Pe.addEventListener("click",N);for(let l of[xe,ce])l.addEventListener("input",()=>{if(fe)fe=null,I()}),l.addEventListener("keydown",(O)=>{if(O.key==="Enter"&&!O.isComposing)O.preventDefault(),N();else if(O.key==="Escape"&&!se)O.preventDefault(),Te=!1,fe=null,I(),ue.focus()});u.append(_,h,Pe,je),nt.append(u,Xe);let M=document.createElement("div");M.className="ab-row ab-row-nav";let U=document.createElement("div");U.className="ab-group",we=document.createElement("button"),we.type="button",we.className="ab-btn ab-btn-ghost ab-icon-btn",we.setAttribute("aria-label","Back"),we.title="Back",we.appendChild(k("arrowLeft",14)),we.addEventListener("click",()=>void Je("back")),Le=document.createElement("button"),Le.type="button",Le.className="ab-btn ab-btn-ghost ab-icon-btn",Le.setAttribute("aria-label","Forward"),Le.title="Forward",Le.appendChild(k("arrowRight",14)),Le.addEventListener("click",()=>void Je("forward")),ve=document.createElement("button"),ve.type="button",ve.className="ab-btn ab-btn-ghost ab-icon-btn",ve.setAttribute("aria-label","Reload page"),ve.title="Reload page",ve.appendChild(k("reload",14)),ve.addEventListener("click",()=>void Je("reload")),U.append(we,Le,ve),Dt=document.createElement("div"),Dt.className="ab-omnibox";let z=k("globe",13,"ab-svg-icon ab-url-icon");B=document.createElement("input"),B.type="text",B.className="ab-url-input",B.placeholder="Enter URL to open in agent-browser…",B.setAttribute("aria-label","Page URL"),B.setAttribute("spellcheck","false"),B.setAttribute("autocomplete","off"),B.addEventListener("focus",()=>{ct=!0,B.select()}),B.addEventListener("blur",()=>{ct=!1,I()}),B.addEventListener("keydown",(l)=>{if(l.key==="Enter"&&!l.isComposing){l.preventDefault();let O=B.value.trim();if(!O)return;ct=!1,B.blur(),Je("navigate",{url:O})}else if(l.key==="Escape")ct=!1,B.blur()});let x=document.createElement("div");x.className="ab-pill-group",he=document.createElement("button"),he.type="button",he.className="ab-pill",he.setAttribute("aria-label","Toggle live command activity feed"),he.title="Toggle live command activity",Gt=document.createElement("span"),Gt.textContent="0",he.append(k("activity",12),Gt),he.addEventListener("click",()=>{Z=Z==="activity"?"none":"activity",I()}),Ee=document.createElement("button"),Ee.type="button",Ee.className="ab-pill",Ee.setAttribute("aria-label","Toggle console and page errors drawer"),Ee.title="Toggle console and page errors",dt=document.createElement("span"),dt.style.display="inline-flex",dt.appendChild(k("warning",12)),Ht=document.createElement("span"),Ht.textContent="0",Ee.append(dt,Ht),Ee.addEventListener("click",()=>{Z=Z==="console"?"none":"console",I()}),x.append(he,Ee),lt=document.createElement("div"),lt.className="ab-omnibox-progress",lt.hidden=!0,Dt.append(z,B,x,lt);let W=document.createElement("div");W.className="ab-group",ye=document.createElement("button"),ye.type="button",ye.className="ab-btn",ye.setAttribute("aria-label","Pick element on page and attach @eN ref to chat"),ye.title="Pick element and attach @eN ref to chat";let R=document.createElement("span");R.className="ab-btn-text-optional",R.textContent="Pick @ref",ye.append(k("crosshair",13),R),ye.addEventListener("click",()=>{let l=T.mode==="pick"?"viewport":"pick";pt(l)}),Ae=document.createElement("button"),Ae.type="button",Ae.className="ab-btn",Ae.setAttribute("aria-label","Toggle Chrome DevTools inspector");let K=document.createElement("span");K.className="ab-btn-text-optional",K.textContent="DevTools",Ae.append(k("code",13),K),Ae.addEventListener("click",()=>{let l=T.mode==="devtools"?"viewport":"devtools";pt(l)}),W.append(ye,Ae);let j=document.createElement("span");j.className="ab-sep",j.setAttribute("aria-hidden","true"),De=document.createElement("select"),De.className="ab-select",De.setAttribute("aria-label","Viewport size preset");for(let[l,O]of[["fit","Fit panel"],["mobile","Mobile 390×844"],["tablet","Tablet 768×1024"],["desktop","Desktop 1280×800"]]){let w=document.createElement("option");w.value=l,w.textContent=O,De.appendChild(w)}De.addEventListener("change",()=>{let l=De.value;_e("POST","/api/viewport",{preset:l,viewerScale:qn(),colorScheme:Xt}).then((O)=>{T=O,I()}).catch((O)=>{C.toast({kind:"error",message:O instanceof Error?O.message:String(O)})})}),ke=document.createElement("button"),ke.type="button",ke.className="ab-btn ab-btn-ghost",ke.title="Render native <select> popups in-page (base-select)",ke.setAttribute("aria-label","Toggle in-page native select rendering");let Y=document.createElement("span");Y.className="ab-btn-text-optional",Y.textContent="Selects",ke.append(k("listBox",13),Y),ke.addEventListener("click",()=>{_e("POST","/api/viewport",{selectCompatibility:!T.selectCompatibility}).then((l)=>{T=l,I()}).catch((l)=>{C.toast({kind:"error",message:l instanceof Error?l.message:String(l)})})}),We=document.createElement("button"),We.type="button",We.className="ab-btn ab-btn-ghost ab-icon-btn ab-soft-kb",We.setAttribute("aria-label","Open touch keyboard"),We.appendChild(k("keyboard",14)),Re=document.createElement("textarea"),Re.className="ab-hidden-kb",Re.setAttribute("aria-hidden","true"),Re.tabIndex=-1;let G="";We.addEventListener("click",()=>{G="",Re.value="",Re.focus()}),Re.addEventListener("input",()=>{let l=Re.value;if(l.endsWith(`
`)){let Ie=l.slice(0,-1),ee=Qn(G,Ie),f=G.length-ee,E=Ie.slice(ee);G="",Re.value="",_e("POST","/api/type",{backspaces:f,text:E,enter:!0});return}let O=Qn(G,l),w=G.length-O,me=l.slice(O);G=l,_e("POST","/api/type",{backspaces:w,text:me,enter:!1})}),M.append(U,Dt,W,j,De,ke,We,Re),Oe=document.createElement("div"),Oe.className="ab-hint",Oe.hidden=!0,Ve=document.createElement("div"),Ve.className="ab-drawer",Ve.hidden=!0,Go.append(e,nt,M,Oe,Ve),document.addEventListener("keydown",(l)=>{if((l.metaKey||l.ctrlKey)&&l.key.toLowerCase()==="l"){l.preventDefault(),B.focus(),B.select();return}if(l.key==="Escape"&&!l.defaultPrevented){if(Z!=="none"){let O=Z==="activity"?he:Ee;Z="none",I(),O.focus()}else if(T.mode==="pick")pt("viewport");else if(Te&&!se)Te=!1,fe=null,I(),ue.focus()}}),new ResizeObserver(()=>{let l=Math.max(48,Math.min(440,Math.ceil(Go.getBoundingClientRect().height)));if(Math.abs(l-Yn)>=2)Yn=l,C.setHeight(l).catch(()=>{})}).observe(Go)}function Qn(e,o){let r=Math.min(e.length,o.length),s=0;while(s<r&&e[s]===o[s])s+=1;return s}async function Je(e,o={}){let r=e==="navigate"?o.url:void 0,s=!1;if(r||e==="reload"||e==="back"||e==="forward"){if(r)$o=r;$e=!0,I()}try{T=await _e("POST","/api/nav",{op:e,...o})}catch(i){s=!0,await C.toast({kind:"error",message:i instanceof Error?i.message:String(i)})}finally{if($e=!1,$o=null,I(),s&&r)B.value=r}}async function pt(e){try{T=await _e("POST","/api/mode",{mode:e,colorScheme:Xt}),I()}catch(o){await C.toast({kind:"error",message:o instanceof Error?o.message:String(o)})}}function wr(e){let o=[`### agent-browser Command (\`${e.session}\`)`,`- **Action**: \`${e.action}\``,`- **Params**: \`${JSON.stringify(e.params)}\``,`- **Status**: **${e.status.toUpperCase()}**${e.durationMs!==null?` (${e.durationMs}ms)`:""}`,...e.dataPreview?[`- **Result**: \`${e.dataPreview}\``]:[]].join(`
`),r=Vt();C.attach({providerId:"agent-browser",id:`act-${e.id}`,title:`${e.action} (${e.status})`,url:r?.url||"http://localhost:4848",text:o}).then(()=>C.toast({kind:"success",message:`Attached ${e.action} to composer`})).catch((s)=>{C.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}function Lr(e){let o=Vt(),r=Lo(e),s=[`### Browser ${e.kind==="page_error"?"Uncaught Exception":`Console ${e.level.toUpperCase()}`} (\`${e.session}\`)`,`- **Page**: ${o?.url||"about:blank"}`,...e.line!==null?[`- **Line**: ${e.line}${e.column!==null?`:${e.column}`:""}`]:[],"```text",r,"```"].join(`
`);C.attach({providerId:"agent-browser",id:`con-${e.seq}`,title:`[${e.level.toUpperCase()}] ${e.text.slice(0,48)}`,url:o?.url||"http://localhost:4848",text:s}).then(()=>C.toast({kind:"success",message:"Attached console event to composer"})).catch((i)=>{C.toast({kind:"error",message:i instanceof Error?i.message:String(i)})})}function I(){if(!Xo)return;let e=Vt(),o=Boolean(e);if(le.innerHTML="",T.sessions.length===0){let c=document.createElement("option");c.value="",c.textContent="No session",le.appendChild(c),le.disabled=!0,le.title="No active agent-browser session"}else{le.disabled=!1;for(let c of T.sessions){let h=document.createElement("option");h.value=c.session;let S=c.session.startsWith("oc-")?"chat":"panel";h.textContent=`${c.session} · ${S} (${c.engine})`,h.selected=c.session===e?.session,le.appendChild(h)}le.title=e?`${e.session} (${e.session.startsWith("oc-")?"openchamber_web chat session":"panel/CLI session"})`:"Active agent-browser session"}if(ge.disabled=!o,ge.setAttribute("aria-pressed",T.sessionPinned?"true":"false"),ge.title=T.sessionPinned?"Pinned: browser.open will not switch away from this session":"Pin current session (prevent auto-follow on browser.open)",be.disabled=!o,be.title=e?`Copy: agent-browser --session ${e.session}`:"No active session to copy",ue.disabled=se,ue.dataset.tone=!o||Te?"active":"",nt.hidden=!Te,xe.disabled=se,ce.disabled=se,Pe.disabled=se,Pe.textContent=se?"Launching…":"Launch",je.disabled=se,fe)Xe.hidden=!1,Xe.replaceChildren(k("error",13),document.createTextNode(fe));else Xe.hidden=!0;if(Ge.innerHTML="",Ge.hidden=!o,e){let c=e.tabs.length>0?e.tabs:[{tabId:"t1",title:e.title||"Tab 1",url:e.url,type:"page",active:!0}];for(let S of c){let N=document.createElement("div");N.className="ab-tab-item",N.dataset.active=S.active?"true":"false";let M=document.createElement("button");M.type="button",M.className="ab-tab",M.setAttribute("role","tab"),M.setAttribute("aria-selected",S.active?"true":"false"),M.dataset.active=S.active?"true":"false",M.title=`${S.title||S.url||S.tabId}`,M.addEventListener("click",()=>{if(!S.active)Je("tab_switch",{tabId:S.tabId})});let U=document.createElement("span");if(U.className="ab-tab-label",U.textContent=S.title||S.url||S.tabId,M.appendChild(U),N.appendChild(M),c.length>1){let z=document.createElement("button");z.type="button",z.className="ab-tab-close",z.setAttribute("aria-label",`Close ${S.title||S.tabId}`),z.title=`Close ${S.title||S.tabId}`,z.appendChild(k("close",11)),z.addEventListener("click",()=>{Je("tab_close",{tabId:S.tabId})}),N.appendChild(z)}Ge.appendChild(N)}let h=document.createElement("button");h.type="button",h.className="ab-btn ab-btn-ghost ab-icon-btn",h.setAttribute("aria-label","New tab"),h.title="Open new tab",h.appendChild(k("plus",14)),h.addEventListener("click",()=>void Je("tab_new",{url:"about:blank"})),Ge.appendChild(h)}if(de.hidden=He,de.replaceChildren(),T.dashboardRunning){let c=document.createElement("span");c.className="ab-live-dot",c.setAttribute("aria-hidden","true");let h=document.createElement("span");h.textContent=":4848",de.append(c,h),de.title="Standalone agent-browser dashboard is running on :4848"}else{let c=document.createElement("span");c.textContent=":4848",de.append(c,k("externalLink",12)),de.title="Start and open standalone agent-browser dashboard (:4848)"}if(de.dataset.tone=T.dashboardRunning?"active":"",we.disabled=!o||$e,Le.disabled=!o||$e,ve.disabled=!o||$e,ve.classList.toggle("ab-spinning",$e),lt.hidden=!$e,B.disabled=$e||se,B.placeholder=o?"Enter URL or path…":"Enter URL to launch a browser session…",!ct)B.value=$o??e?.url??"";let r=e?.commandCount??T.recentActivity.length;Gt.textContent=String(r),he.setAttribute("aria-expanded",Z==="activity"?"true":"false");let s=e?.errorCount??0,i=e?.warningCount??0,u=s+i;dt.replaceChildren(k(s>0?"error":"warning",12)),Ht.textContent=String(u),Ee.dataset.tone=s>0?"error":i>0?"warn":"",Ee.setAttribute("aria-expanded",Z==="console"?"true":"false"),ye.disabled=!o,ye.setAttribute("aria-pressed",T.mode==="pick"?"true":"false");let _=Boolean(e?.canInspectDevTools);if(Ae.hidden=He&&T.mode!=="devtools",Ae.disabled=!_,Ae.title=_?"Inspect live tab with bundled Chrome DevTools":"Chrome DevTools requires an active local Chrome session",Ae.setAttribute("aria-pressed",T.mode==="devtools"?"true":"false"),De.value=T.viewportPreset,De.disabled=!o,ke.disabled=!o,ke.setAttribute("aria-pressed",T.selectCompatibility?"true":"false"),T.mode==="pick"){Oe.hidden=!1,Oe.replaceChildren();let c=document.createElement("span");c.className="ab-hint-lead";let h=document.createElement("span");if(h.textContent=He?"Pick mode — tap any element to attach its @eN ref to chat.":"Pick mode — hover any element to preview its @eN ref, then click to attach it to chat.",c.append(k("crosshair",14),h),!He){let N=document.createElement("kbd");N.className="ab-kbd",N.textContent="Esc",c.appendChild(N)}let S=document.createElement("button");S.type="button",S.className="ab-btn",S.textContent=He?"Cancel":"Cancel (Esc)",S.addEventListener("click",()=>void pt("viewport")),Oe.append(c,S)}else if(He&&T.mode==="devtools"){Oe.hidden=!1,Oe.replaceChildren();let c=document.createElement("span");c.className="ab-hint-lead";let h=document.createElement("span");h.textContent="Chrome DevTools is sized for desktop — switch back to page view for phone.",c.append(k("code",14),h);let S=document.createElement("button");S.type="button",S.className="ab-btn",S.textContent="Back to Page",S.addEventListener("click",()=>void pt("viewport")),Oe.append(c,S)}else Oe.hidden=!0;if(Z==="none")Ve.hidden=!0;else{Ve.hidden=!1,Ve.replaceChildren();let c=document.createElement("div");c.className="ab-drawer-head";let h=document.createElement("div");h.className="ab-drawer-title";let S=document.createElement("div");S.className="ab-drawer-controls";let N=document.createElement("div");if(N.className="ab-drawer-list",Z==="activity"){let U=[...T.recentActivity].reverse().slice(0,25),z=document.createElement("span");if(z.className="ab-drawer-count",z.textContent=`${U.length}`,h.append(k("activity",13),document.createTextNode("Command Activity"),z),U.length===0){let x=document.createElement("div");x.className="ab-log-empty",x.textContent="No agent-browser commands recorded yet in this session.",N.appendChild(x)}else for(let x of U){let W=document.createElement("div");W.className="ab-log-row";let R=document.createElement("span");R.className="ab-log-badge",R.dataset.status=x.status,R.textContent=x.status==="running"?"RUN":x.durationMs!==null?`${x.durationMs}ms`:x.status.toUpperCase();let K=document.createElement("span");K.className="ab-log-main";let j=Kn(x.params.selector??x.params.url??x.params.key);if(K.textContent=x.action,j){let q=document.createElement("span");q.className="ab-log-target",q.textContent=j,K.appendChild(q)}K.title=JSON.stringify(x.params);let Y=document.createElement("span");Y.className="ab-log-time",Y.textContent=Po(x.finishedAt??x.startedAt);let G=document.createElement("button");G.type="button",G.className="ab-btn ab-btn-ghost ab-row-attach",G.append(k("attach",11),document.createTextNode("Attach")),G.addEventListener("click",()=>wr(x)),W.append(R,K,Y,G),N.appendChild(W)}}else{let U=[...T.recentConsole].reverse(),x=(Ke?U.filter((R)=>R.level==="error"||R.kind==="page_error"):U).slice(0,25),W=document.createElement("span");if(W.className="ab-drawer-count",W.textContent=Ke?`${x.length} of ${U.length}`:`${U.length}`,h.append(k(s>0?"error":"warning",13),document.createTextNode("Console & Errors"),W),U.length>0&&s>0&&s<U.length){let R=document.createElement("button");R.type="button",R.className="ab-btn ab-btn-ghost ab-row-attach",R.setAttribute("aria-pressed",Ke?"true":"false"),R.textContent=Ke?"Show all":"Errors only",R.addEventListener("click",()=>{Ke=!Ke,I()}),S.appendChild(R)}if(x.length===0){let R=document.createElement("div");R.className="ab-log-empty",R.textContent=Ke?"No console errors in this session.":"No console messages or page errors recorded.",N.appendChild(R)}else for(let R of x){let K=document.createElement("div");K.className="ab-log-row";let j=document.createElement("span");j.className="ab-log-badge",j.dataset.status=R.level==="error"||R.kind==="page_error"?"error":R.level==="warn"?"warn":"neutral",j.textContent=R.kind==="page_error"?"ERR":R.level.toUpperCase();let Y=Lo(R),G=document.createElement("span");G.className="ab-log-main",G.textContent=Y,G.title=Y;let q=document.createElement("span");q.className="ab-log-time",q.textContent=Po(R.timestamp);let l=document.createElement("button");l.type="button",l.className="ab-btn ab-btn-ghost ab-row-attach",l.append(k("attach",11),document.createTextNode("Attach")),l.addEventListener("click",()=>Lr(R)),K.append(j,G,q,l),N.appendChild(K)}}let M=document.createElement("button");M.type="button",M.className="ab-btn ab-btn-ghost ab-icon-btn ab-row-attach",M.setAttribute("aria-label","Close drawer"),M.title="Close (Esc)",M.appendChild(k("close",12)),M.addEventListener("click",()=>{let U=Z==="activity"?he:Ee;Z="none",I(),U.focus()}),S.appendChild(M),c.append(h,S),Ve.append(c,N)}}C.onReady((e)=>{if(Oo(e,document.documentElement),Xt=e.theme.mode,He=e.device?.formFactor==="phone",!Xo)Xo=!0,Ur(),_e("GET","/api/state").then((o)=>{T=o,I(),Ho()}).catch(()=>{I()}),matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change",()=>{$t=0,Ho()});else $t=0,Ho(),I()});C.onServiceEvent((e)=>{if(e.topic==="state"&&e.data&&typeof e.data==="object"){T=e.data,I();return}if(e.topic==="activity"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===(T.activeSession??T.sessions[0]?.session)){let r=T.recentActivity.findIndex((i)=>i.id===o.id),s=r>=0?T.recentActivity.map((i,u)=>u===r?o:i):[...T.recentActivity.slice(-39),o];if(T={...T,recentActivity:s},Z==="activity")I()}return}if(e.topic==="console"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===(T.activeSession??T.sessions[0]?.session)){if(T={...T,recentConsole:[...T.recentConsole.slice(-39),o]},Z==="console")I()}return}if(e.topic==="element-picked"&&e.data&&typeof e.data==="object"){let o=e.data,r=o.ref?`${o.ref} <${o.tag}>${o.accessibleName?` "${o.accessibleName.slice(0,24)}"`:""}`:`<${o.tag}> ${o.selector.slice(0,28)}`;C.attach({providerId:"agent-browser",id:`pick-${Date.now()}`,title:r,url:o.url||"http://localhost:4848",text:Nr(o)}).then(()=>C.toast({kind:"success",message:`Attached ${r} to chat composer`})).catch((s)=>{C.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}});})();
