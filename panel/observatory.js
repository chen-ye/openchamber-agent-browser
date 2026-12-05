(()=>{var x="openchamber.sdk",C=1;var eo=`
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
`;function to(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let t=new WeakMap;e.addEventListener("scroll",(s)=>{let n=s.target===e?o:s.target;if(!(n instanceof Element))return;if(!n.hasAttribute("data-oc-scrolling"))n.setAttribute("data-oc-scrolling","");let i=t.get(n);if(i!==void 0)clearTimeout(i);t.set(n,setTimeout(()=>{t.delete(n),n.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Nr=`(${to.toString()})(document);`;var oo=128,no=65536;var Ot=128;var Rt=65536;var ro=8000,so=192000,ao=120000;var hn=(e)=>{let o=[],t=0,s=0;return{push:(n)=>{o.push(n),s+=n.length;while(s-t>e&&o.length>1){let i=o.shift();s-=i?.length??0,t=0}},pull:(n)=>{let i=0;while(i<n.length&&o.length>0){let c=o[0],l=Math.min(n.length-i,c.length-t);if(n.set(c.subarray(t,t+l),i),i+=l,t+=l,t>=c.length)o.shift(),s-=c.length,t=0}n.fill(0,i)},clear:()=>{o.length=0,t=0,s=0},get size(){return s-t}}};var On=/^[a-z][a-z0-9-]{0,39}$/;var bn=(e)=>Object(e)===e&&!Array.isArray(e),io=(e,o)=>Object.keys(e).every((t)=>o.includes(t)),gn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,An=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Rn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let t of e){if(!bn(t)||!On.test(t.id)||!gn(t.label))return!1;if(t.disabled!==void 0&&t.disabled!==!0&&t.disabled!==!1)return!1;if(o.has(t.id))return!1;if(o.add(t.id),t.kind==="button"){if(!io(t,["kind","id","label","disabled"]))return!1;continue}if(t.kind!=="select"||!io(t,["kind","id","label","value","options","disabled"]))return!1;if(!An(t.value)||!Array.isArray(t.options)||t.options.length<1||t.options.length>16)return!1;let s=new Set;for(let n of t.options){if(!bn(n)||!io(n,["value","label"])||!An(n.value)||!gn(n.label)||s.has(n.value))return!1;s.add(n.value)}if(!s.has(t.value))return!1}return!0};var yn=["{id}","{segment}","{segments+}"];var bs=new Set(yn);var xn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ys=new Set(xn);var yt=20000000,xt=256;var co=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Cn=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let t=0;t<e.bytes.byteLength;t+=1)if(e.bytes[t]!==o.bytes[t])return!1;return!0};var vn=/^[A-Za-z0-9_-]{1,80}$/;var kn=["left","right","top","bottom"];var In=(e,o=0,t={remaining:16000})=>{if(--t.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let n of s)if(!In(n,o+1,t))return!1;return!0},lo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(lo);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(lo)}return String(e)===e||Number.isFinite(e)},po=(e)=>{try{if(String(e.id)!==e.id||!vn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!kn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!In(e.data)||!lo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Nn=/^[0-9a-f]{7,64}$/i,Mn=(e)=>Nn.test(e),uo=255,Un=(e,o,t)=>({openSurface:(s,n)=>e({channel:x,v:C,type:"open-surface",id:o(),payload:n===void 0?{surfaceId:s}:{surfaceId:s,options:n}}),openCommit:(s)=>Mn(s)?e({channel:x,v:C,type:"open-commit",id:o(),payload:{sha:s}}):t("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let n=s.trim();if(!n||n.length>uo)return t(`Base must contain 1 to ${uo} characters.`);return e({channel:x,v:C,type:"open-walkthrough",id:o(),payload:{base:n}})}});var _o=2000;var wn=["file","directory","other","missing"],mo=(e)=>Boolean(e&&"sessionId"in e),So=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ct=500,vt=32000,Pn=16000,Dn=128,Hn=200,kt=2000,Gn=16000,Vn=80,$n=200,Xn=16000;var Bn=2000;var To=20000,It=1024,Nt=2000000;var Mt=64000,Ut=8000,fo=4000;var ho=960000;var Fn=999,Wn=1e4,ot=500,Kn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],zn=["stopped","starting","ready","failed"],$r=new Set(Kn),jn=(e)=>$r.has(e),Zn=(e)=>e&&jn(e)?e:"HOST_REJECTED",We=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(We);if(Object(e)===e)return Object.values(e).every(We);return!1},Jn=(e)=>We(e)&&JSON.stringify(e).length<=Xn,Ln=(e)=>e?.trim().slice(0,$n)??"",Pe=(e)=>{let o=e.id.trim().slice(0,Dn),t=e.title.trim().slice(0,Hn),s=e.url.trim().slice(0,kt),n=e.text?.trim().slice(0,Gn),i=e.author?.trim().slice(0,Vn),c=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:o,title:t||o,url:s,kind:c};if(n)l.text=n;if(i)l.author=i;if(c==="pull"){let E=Ln(e.branches?.head),_=Ln(e.branches?.base);if(E&&_)l.branches={head:E,base:_}}if(Jn(e.data))l.data=e.data;return l},bo=(e)=>{let o=Pe(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},go=(e)=>{let o={text:e.text.trim().slice(0,Pn)};if(e.send)o.send=!0;return o},Ao=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Fn,Math.max(0,Math.round(e)))},Oo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Wn,Math.max(0,Math.ceil(e)))};var Ke=(e)=>e.length>0&&e.length<=It&&!e.includes("\x00")&&!e.includes("\\");var Lt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Bn)return!1;return!e.split("/").some((t)=>t==="."||t==="..")},Xr=new Set(zn),Ro=(e)=>Boolean(e&&"status"in e&&Xr.has(String(e.status))&&!("body"in e)),wt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),yo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),xo=(e)=>Boolean(e&&"written"in e&&e.written===!0),Co=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Br=new Set(wn),vo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Br.has(String(e.kind))&&Number.isFinite(e.size)),ko=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Fr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Wr=(e)=>Object(e)===e?e:null,Eo=(e)=>String(e)===e&&e.length>0,Kr=(e)=>{if(!Eo(e.id))return null;if(e.ok===!0){let o={channel:x,v:C,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&Eo(e.error))return{channel:x,v:C,type:"result",id:e.id,ok:!1,error:e.error,code:Zn(Eo(e.code)?e.code:void 0)};return null},Io=(e)=>{let o=Wr(e);if(!o||o.channel!==x||o.v!==C)return null;if(o.type==="result")return Kr(o);if(!Fr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var qn=(e,o,t,s)=>{let n={channel:x,v:C},i=(l)=>l!==void 0&&(!l.trim()||l.length>1024),c=()=>t("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(l)=>{if(i(l.sessionId))return t("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(l.sessionId!==void 0&&!s())return c();return e({...n,type:"session-link",id:o(),payload:{...Pe(l),sessionId:l.sessionId}})},sessionUnlink:({url:l,sessionId:E})=>{if(i(E))return t("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return c();let _=l.trim().slice(0,kt);if(!_)return t("BAD_PATH","A link URL is required.");return e({...n,type:"session-unlink",id:o(),payload:{url:_,sessionId:E}})}}};var Yn=(e)=>{if(!e||Object(e)!==e)return!1;let o=e;if(o.kind==="image"){let t=String(o.mime),s=String(o.dataUrl),n=o.background===null?null:String(o.background);return t===o.mime&&t.length>0&&s===o.dataUrl&&s.startsWith("data:")&&(n===null||n===o.background)}if(o.kind==="symbol"){let t=String(o.symbol),s=o.color===null?null:String(o.color);return t===o.symbol&&t.length>0&&(s===null||s===o.color)}return!1};var Qn=(e,o,t,s)=>{let n={channel:x,v:C},i=async(c)=>{if(c.kind!=="projects")t(c.projectId);let l=await e({...n,type:"workspace-read",id:o(),payload:c});if(!l||!("kind"in l)||!("state"in l)||l.kind!==c.kind)return s("Host did not return workspace data.");return l};return{listProjects:async()=>{let c=await i({kind:"projects"});if(c.kind!=="projects")return s("Expected projects.");return c},getProjectIcon:async(c)=>{t(c);let l=await e({...n,type:"project-icon",id:o(),payload:{projectId:c}});if(!Yn(l))return s("Host did not return a project icon.");return l},listWorktrees:async(c)=>{let l=await i({kind:"worktrees",projectId:c});if(l.kind!=="worktrees")return s("Expected worktrees.");return l},listSessions:async(c)=>{let l=await i({kind:"sessions",projectId:c});if(l.kind!=="sessions")return s("Expected sessions.");return l}}};var er=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),zr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class h extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var tr=()=>Promise.reject(new h("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Pt=()=>Promise.reject(new h("BAD_PATH",`File path must be 1 to ${It} characters without NUL or backslash.`)),Dt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new h("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},A=(e)=>(e.value+=1,`oc-${e.value}`),No=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new h("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let t=e.acceptSource??((r)=>r===o.parent),s=e.requestTimeoutMs??To,n=new Set,i=new Set,c=new Set,l=new Set,E=new Set,_=new Set,f=new Set,k=new Set,y=new Set,g=new Set,b=new Set,O=new Set,v=[],Y=null,U=null,I=new Set,w=new Set,F=null,Z=null,J=!1,Q=new Map,ae=new Map,ee=new Map,H=!1,p={value:0},u=null,ie=null,Oe=!1,Re=!1,ft=null,se=null,ht=(r)=>{if(!r)return null;return{sessionId:r.id,phase:r.busy?"started":"completed"}},ne=(r)=>{o.parent.postMessage(r,"*")},tt=()=>{if(H||o.parent===o||O.size===0||u?.features?.lateGenerateResults!==!0)return;ne({channel:x,v:C,type:"generate-late-listen"})},L=(r,a)=>{for(let T of r)try{T(a)}catch(S){console.error(S)}},we=(r)=>{if(!(r instanceof MessageEvent))return;if(!t(r.source))return;let a=Io(r.data);if(!a)return;if(a.type==="workspace"){let S=ae.get(a.payload.subscriptionId);if(S)L([S],a.payload.snapshot);return}if(a.type==="shells"){let S=ee.get(a.payload.subscriptionId);if(S)L([S],a.payload.snapshot);return}if(a.type==="microphone-audio"){se?.queue.push(a.payload.samples);return}if(a.type==="microphone-ended"){let S=se;if(!S)return;se=null,S.release(),L(S.endedListeners,a.payload.reason);return}if(a.type==="ready"){if(u=a.payload,ie=ht(a.payload.session),L(n,a.payload),L(i,a.payload.directory),L(c,a.payload.session),ie)L(l,ie);if(L(E,a.payload.connection),L(_,a.payload.settings),L(f,a.payload.item),a.payload.block)L(k,a.payload.block);tt();return}if(a.type==="service-event"){L(y,a.payload);return}if(a.type==="generate-late"){if(O.size===0)v.push(a.payload);else L(O,a.payload);return}if(a.type==="directory"){if(u)u={...u,directory:a.payload.directory};L(i,a.payload.directory);return}if(a.type==="session"){if(u)u={...u,session:a.payload.session};if(!a.payload.session)ie=null;else if(ie?.sessionId!==a.payload.session.id)ie=ht(a.payload.session);L(c,a.payload.session);return}if(a.type==="session-lifecycle"){ie=a.payload,L(l,a.payload);return}if(a.type==="connection"){if(u)u={...u,connection:a.payload.connection};L(E,a.payload.connection);return}if(a.type==="settings"){if(u)u={...u,settings:a.payload.settings};L(_,a.payload.settings);return}if(a.type==="item"){if(u)u={...u,item:a.payload.item};L(f,a.payload.item);let S=r.ports[0];S?.postMessage(null),S?.close();return}if(a.type==="status-control-event"){L(g,a.payload);return}if(a.type==="popover-closed"){L(b,a.payload);return}if(a.type==="action"){let S=(D)=>{if(!H)ne({channel:x,v:C,type:"action-result",id:a.id,payload:D})},P=U;if(!P){S({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>P(a.payload)).then(()=>S({ok:!0}),(D)=>{let X=(D instanceof Error?D.message:String(D)).trim();S({ok:!1,error:(X||"Action failed.").slice(0,ot)})});return}if(a.type==="file-open"){let S=a.payload;if(Z&&Cn(Z,S))return;Z=S,L(I,a.payload);return}if(a.type==="file-saved"){L(w,a.payload.version);return}if(a.type==="file-snapshot"){let S=(X)=>{if(!H)ne({channel:x,v:C,type:"file-snapshot-result",id:a.id,payload:X})},P=(X)=>S({error:(X.trim()||"Could not read the edited file.").slice(0,ot)}),D=F;if(!D){P("This extension does not edit files.");return}Promise.resolve().then(()=>D(a.payload.purpose)).then((X)=>{if(co(X)>yt){P(`The file is over ${yt} ${"bytes"in X?"bytes":"characters"}.`);return}if(X.version.length>xt){P(`The snapshot version is over ${xt} characters.`);return}S({snapshot:"bytes"in X?{bytes:X.bytes,version:X.version}:{content:X.content,version:X.version}})},(X)=>P(X instanceof Error?X.message:String(X)));return}if(a.type==="resolve"){let S=(D)=>{ne({channel:x,v:C,type:"resolve-result",id:a.id,payload:D})},P=Y;if(!P){S({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>P(a.payload)).then((D)=>S({item:D?Pe(D):null}),(D)=>{let X=(D instanceof Error?D.message:String(D)).trim();S({error:(X||"Command failed.").slice(0,ot)})});return}let T=Q.get(a.id);if(!T)return;if(clearTimeout(T.timer),Q.delete(a.id),a.ok){T.resolve(a.payload);return}T.reject(new h(a.code,a.error))};o.addEventListener("message",we),ne({channel:x,v:C,type:"hello"});let q=(r,a=s)=>{if(H||o.parent===o)return Promise.reject(new h("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((T,S)=>{let P=setTimeout(()=>{Q.delete(r.id),S(new h("HOST_TIMEOUT","Host did not answer in time."))},a);Q.set(r.id,{resolve:T,reject:S,timer:P}),ne(r)})},G=(r)=>q(r).then(()=>{return}),V={channel:x,v:C},Be=(r)=>{if(!H&&o.parent!==o)ne(r)},m=()=>Be({...V,type:"file-save"}),re=()=>{if(!H&&o.parent!==o)ne({...V,type:"microphone-close",id:A(p)})},kr=async()=>{if(se)throw new h("HOST_REJECTED","The microphone is already open in this frame.");if(u?.features?.microphone!==!0)throw new h("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let r=globalThis.AudioContext;if(typeof r!=="function")throw new h("UNSUPPORTED","This frame has no Web Audio.");let a=new r;if(a.sampleRate<ro||a.sampleRate>so)throw a.close().catch(()=>{return}),new h("UNSUPPORTED",`Audio at ${a.sampleRate} Hz is not supported.`);let T=a.state==="suspended"?a.resume().catch(()=>{return}):void 0,S=hn(Math.round(a.sampleRate/4)),P=a.createScriptProcessor(1024,1,1);P.onaudioprocess=(me)=>S.pull(me.outputBuffer.getChannelData(0));let D=a.createMediaStreamDestination();P.connect(D);let X=new Set,Fe={queue:S,endedListeners:X,release:()=>{P.onaudioprocess=null,P.disconnect(),S.clear();for(let me of D.stream.getTracks())me.stop();a.close().catch(()=>{return})}};se=Fe;try{let me=await q({...V,type:"microphone-open",id:A(p),payload:{sampleRate:a.sampleRate}},ao);if(!me||!("opened"in me)||me.opened!==!0)throw new h("HOST_REJECTED","Host did not open the microphone.");if(await T,se!==Fe)throw new h("DISCONNECTED","The microphone closed while it was opening.")}catch(me){if(se===Fe)se=null;throw Fe.release(),re(),me}return{stream:D.stream,close:()=>{if(se!==Fe)return;se=null,Fe.release(),re()},onEnded:(me)=>(X.add(me),()=>{X.delete(me)})}},un=(r)=>{if(!er(r)||!zr(r))return;r.preventDefault(),m()},En=(r)=>{if(!er(r)||r.key!=="Escape"||u?.surface!=="popover"||!u.popover)return;r.preventDefault(),Tn(u.popover.id,"escape").catch(()=>{return})},bt=()=>{let r=u?.surface==="popover"?u.popover:void 0;if(!r)return;let a=Oe||Re;if(ft===a)return;ft=a,fn(r.id,a).catch(()=>{return})},gt=()=>{if(u?.surface!=="popover"||Oe)return;Oe=!0,bt()},_n=(r)=>{if(u?.surface!=="popover"||r.relatedTarget!==null||!Oe)return;Oe=!1,bt()},mn=()=>{if(u?.surface!=="popover"||Re)return;Re=!0,bt()},Sn=()=>{if(u?.surface!=="popover"||!Re)return;Re=!1,bt()},be=(r,a=1024)=>{if(!r.trim()||r.length>a)throw new h("HOST_REJECTED",`Identity must contain 1 to ${a} characters.`)},Qt=async(r,a)=>{if(r.kind!=="projects")be(r.projectId);let T=A(p);ae.set(T,a);try{await G({...V,type:"workspace-subscribe",id:A(p),payload:{subscriptionId:T,query:r}})}catch(S){if(ae.delete(T),!H)ne({...V,type:"workspace-unsubscribe",id:A(p),payload:{subscriptionId:T}});throw S}return()=>{if(!ae.delete(T)||H)return;ne({...V,type:"workspace-unsubscribe",id:A(p),payload:{subscriptionId:T}})}},Ir=async(r,a)=>{if(r.kind==="session")be(r.sessionId);if(r.kind==="project")be(r.projectId);let T=A(p);ee.set(T,a);try{await G({...V,type:"shells-subscribe",id:A(p),payload:{subscriptionId:T,scope:r}})}catch(S){if(ee.delete(T),!H)ne({...V,type:"shells-unsubscribe",id:A(p),payload:{subscriptionId:T}});throw S}return()=>{if(!ee.delete(T)||H)return;ne({...V,type:"shells-unsubscribe",id:A(p),payload:{subscriptionId:T}})}},At=async(r)=>{if("key"in r&&(r.key.length===0||r.key.length>oo))throw new h("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!We(r.value))throw new h("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>no)throw new h("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&u?.features?.deviceStorage!==!0)throw new h("UNSUPPORTED","This host does not support device storage.");let a=await q({...V,type:"storage",id:A(p),payload:r});if(!a||!("storage"in a)||a.op!==r.op)throw new h("HOST_REJECTED","Host did not return storage data.");return a},Tn=(r,a)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===r)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):G({...V,type:"popover-close",id:A(p),payload:a?{id:r,reason:a}:{id:r}}),fn=(r,a)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===r)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):G({...V,type:"popover-anchor",id:A(p),payload:{id:r,active:a}});return o.addEventListener("keydown",En,!0),o.addEventListener("pointerover",gt),o.addEventListener("pointermove",gt),o.addEventListener("pointerout",_n),o.addEventListener("focus",mn),o.addEventListener("blur",Sn),{onAction:(r)=>(U=r,()=>{if(U===r)U=null}),...Qn(q,()=>A(p),be,(r)=>Promise.reject(new h("HOST_REJECTED",r))),onProjects:(r)=>Qt({kind:"projects"},(a)=>{if(a.kind==="projects")r(a)}),onWorktrees:(r,a)=>Qt({kind:"worktrees",projectId:r},(T)=>{if(T.kind==="worktrees")a(T)}),onSessions:(r,a)=>Qt({kind:"sessions",projectId:r},(T)=>{if(T.kind==="sessions")a(T)}),onRunningShells:(r,a)=>Ir(r,a),readShellOutput:async(r,a)=>{be(r,Ot);let T=a?.cursor;if(T!==void 0&&(!Number.isInteger(T)||T<0))throw new h("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let S=a?.tailBytes;if(S!==void 0&&(!Number.isInteger(S)||S<1||S>Rt))throw new h("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Rt}.`);let D=await q({...V,type:"shell-output",id:A(p),payload:{shellId:r,cursor:T,tailBytes:S}});if(!D||typeof D.output!=="string"||!Number.isFinite(D.cursor))throw new h("HOST_REJECTED","Host did not return shell output.");return D},stopShell:async(r)=>{if(be(r,Ot),(await q({...V,type:"shell-stop",id:A(p),payload:{shellId:r}}))?.stopped!==!0)throw new h("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(r,a)=>{be(r),await G({...V,type:"open-session",id:A(p),payload:{sessionId:r,messageId:a?.messageId}})},storage:{get:async(r,a)=>{let T=Dt(a),S={op:"get",key:r};if(T)S.scope=T;let P=await At(S);return P.op==="get"&&P.found?P.value:void 0},set:async(r,a,T)=>{let S=Dt(T),P={op:"set",key:r,value:a};if(S)P.scope=S;await At(P)},delete:async(r,a)=>{let T=Dt(a),S={op:"delete",key:r};if(T)S.scope=T;await At(S)},keys:async(r)=>{let a=Dt(r),T={op:"keys"};if(a)T.scope=a;let S=await At(T);if(S.op!=="keys")throw new h("HOST_REJECTED","Expected storage keys.");return S.keys}},onReady:(r)=>{if(n.add(r),u)r(u);return()=>{n.delete(r)}},onDirectory:(r)=>{if(i.add(r),u)r(u.directory);return()=>{i.delete(r)}},onSession:(r)=>{if(c.add(r),u)r(u.session);return()=>{c.delete(r)}},onSessionLifecycle:(r)=>{if(l.add(r),ie)r(ie);return()=>{l.delete(r)}},onConnection:(r)=>{if(E.add(r),u)r(u.connection);return()=>{E.delete(r)}},onSettings:(r)=>{if(_.add(r),u)r(u.settings);return()=>{_.delete(r)}},onItem:(r)=>{if(f.add(r),u)r(u.item);return()=>{f.delete(r)}},onBlock:(r)=>{if(k.add(r),u?.block)r(u.block);return()=>{k.delete(r)}},onServiceEvent:(r)=>(y.add(r),()=>{y.delete(r)}),onStatusControl:(r)=>(g.add(r),()=>{g.delete(r)}),onPopoverClosed:(r)=>(b.add(r),()=>{b.delete(r)}),setStatusControls:(r)=>{if(u?.features?.statusControls!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support status controls."));if(!Rn(r))return Promise.reject(new h("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return G({...V,type:"status-controls",id:A(p),payload:{controls:r}})},openPopover:(r)=>{if(u?.features?.popovers!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support popovers."));if(!po(r))return Promise.reject(new h("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return G({...V,type:"popover-open",id:A(p),payload:r})},closePopover:Tn,setPopoverAnchorActive:fn,onResolve:(r)=>(Y=r,()=>{if(Y===r)Y=null}),toast:(r)=>{let a=r.message.trim();if(!a||a.length>Ct)return Promise.reject(new h("HOST_REJECTED",`Toast message must contain 1 to ${Ct} characters.`));if(r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>vt))return Promise.reject(new h("HOST_REJECTED",`Toast copy text must contain 1 to ${vt} characters.`));return G({channel:x,v:C,type:"toast",id:A(p),payload:{...r,message:a}})},openUrl:(r)=>G({channel:x,v:C,type:"open-url",id:A(p),payload:{url:r}}),...Un(G,()=>A(p),(r)=>Promise.reject(new h("HOST_REJECTED",r))),answerBlock:(r)=>G({channel:x,v:C,type:"block-answer",id:A(p),payload:{text:r.trim().slice(0,_o)}}),writeClipboard:(r)=>G({channel:x,v:C,type:"clipboard-write",id:A(p),payload:{text:r}}),compose:(r)=>G({channel:x,v:C,type:"compose",id:A(p),payload:r}),attach:(r)=>G({channel:x,v:C,type:"attach",id:A(p),payload:Pe(r)}),startSession:async(r)=>{if(r.projectId!==void 0)be(r.projectId);let a=r.worktree;if(a&&a!==!0)if(a.kind==="existing")be(a.directory);else{if(a.name!==void 0)be(a.name,200);if(a.baseBranch!==void 0)be(a.baseBranch,200)}let T=await q({channel:x,v:C,type:"start-session",id:A(p),payload:bo(r)},e.requestTimeoutMs??180000);if(!mo(T))throw new h("HOST_REJECTED","Host did not return a session.");return T},prompt:(r)=>q({channel:x,v:C,type:"prompt",id:A(p),payload:go(r)}).then((a)=>{if(!So(a))throw new h("HOST_REJECTED","Host did not return a prompt result.");return a}),...qn(G,()=>A(p),(r,a)=>Promise.reject(new h(r,a)),()=>u?.features?.sessionLinks===!0),close:()=>G({channel:x,v:C,type:"close",id:A(p)}),oauthStart:()=>G({channel:x,v:C,type:"oauth-start",id:A(p)}),oauthDisconnect:()=>G({channel:x,v:C,type:"oauth-disconnect",id:A(p)}),request:(r)=>(Lt(r.path)?q({channel:x,v:C,type:"request",id:A(p),payload:r}):tr()).then((a)=>{if(!wt(a))throw new h("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:(r)=>(Lt(r.path)?q({channel:x,v:C,type:"service-request",id:A(p),payload:r}):tr()).then((a)=>{if(!wt(a))throw new h("HOST_REJECTED","Host service request result was empty.");return a}),serviceStatus:()=>q({channel:x,v:C,type:"service-status",id:A(p)}).then((r)=>{if(!Ro(r))throw new h("HOST_REJECTED","Host did not return service status.");return r}),readFile:(r)=>(Ke(r)?q({channel:x,v:C,type:"file-read",id:A(p),payload:{path:r}}):Pt()).then((a)=>{if(!yo(a))throw new h("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(r,a)=>{if(!Ke(r))return Pt();if(a.length>Nt)return Promise.reject(new h("FILE_TOO_LARGE",`Content is over ${Nt} characters.`));return q({channel:x,v:C,type:"file-write",id:A(p),payload:{path:r,content:a}}).then((T)=>{if(!xo(T))throw new h("HOST_REJECTED","Host did not confirm the write.");return T})},listDir:(r)=>(Ke(r)?q({channel:x,v:C,type:"file-list",id:A(p),payload:{path:r}}):Pt()).then((a)=>{if(!Co(a))throw new h("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(r)=>(Ke(r)?q({channel:x,v:C,type:"file-stat",id:A(p),payload:{path:r}}):Pt()).then((a)=>{if(!vo(a))throw new h("HOST_REJECTED","Host did not return file status.");return a}),generate:(r)=>{let a=r.prompt.trim(),T=r.system?.trim();if(a.length===0||a.length>Mt)return Promise.reject(new h("HOST_REJECTED",`Prompt must be 1 to ${Mt} characters.`));if(T!==void 0&&(T.length===0||T.length>Ut))return Promise.reject(new h("HOST_REJECTED",`System prompt must be 1 to ${Ut} characters.`));let S=r.maxOutputTokens===void 0?void 0:Math.min(fo,Math.max(1,Math.floor(r.maxOutputTokens)));if(S!==void 0&&!Number.isFinite(S))return Promise.reject(new h("HOST_REJECTED","maxOutputTokens must be a number."));let P={prompt:a};if(T!==void 0)P.system=T;if(S!==void 0)P.maxOutputTokens=S;return q({channel:x,v:C,type:"generate",id:A(p),payload:P},e.requestTimeoutMs??ho).then((D)=>{if(!ko(D))throw new h("HOST_REJECTED","Host did not return generated text.");return D})},onLateGenerateResult:(r)=>{O.add(r);for(let a of v.splice(0))L([r],a);return tt(),()=>{O.delete(r)}},openMicrophone:kr,setBadge:(r)=>G({channel:x,v:C,type:"badge",id:A(p),payload:{count:Ao(r)}}),setHeight:(r)=>G({channel:x,v:C,type:"resize",id:A(p),payload:{height:Oo(r)}}),onFileOpen:(r)=>{if(I.add(r),!J)J=!0,o.addEventListener("keydown",un,!0);if(Z)r(Z);return()=>{I.delete(r)}},onFileSnapshot:(r)=>(F=r,()=>{if(F===r)F=null}),onFileSaved:(r)=>(w.add(r),()=>{w.delete(r)}),reportFileChange:(r)=>Be({...V,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:m,reportFileUnsupported:()=>Be({...V,type:"file-unsupported"}),dispose:()=>{for(let r of ae.keys())ne({...V,type:"workspace-unsubscribe",id:A(p),payload:{subscriptionId:r}});ae.clear();for(let r of ee.keys())ne({...V,type:"shells-unsubscribe",id:A(p),payload:{subscriptionId:r}});if(ee.clear(),se)re(),se.release(),se=null;if(H=!0,Y=null,U=null,F=null,I.clear(),w.clear(),J)o.removeEventListener("keydown",un,!0);o.removeEventListener("message",we),o.removeEventListener("keydown",En,!0),o.removeEventListener("pointerover",gt),o.removeEventListener("pointermove",gt),o.removeEventListener("pointerout",_n),o.removeEventListener("focus",mn),o.removeEventListener("blur",Sn);for(let r of Q.values())clearTimeout(r.timer),r.reject(new h("HOST_UNAVAILABLE","Host client was disposed."));Q.clear(),n.clear(),i.clear(),c.clear(),l.clear(),E.clear(),_.clear(),f.clear(),k.clear(),y.clear(),g.clear(),b.clear(),O.clear(),v.length=0}}};var or=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ea=new Set(or);var nr=["none","agent","user"];var oa=new Set(nr);var jr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Zr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],rr=(e,o)=>{o.style.colorScheme=e.mode;for(let[t,s]of jr)o.style.setProperty(t,e.tokens[s]);for(let[t,s,n]of Zr){let i=e.tokens[n]??"";o.style.setProperty(t,i),o.style.setProperty(s,i)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Mo=(e,o)=>{if(rr(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var Jr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},B=(e,o)=>`var(--${e}, var(--oc-${Jr[e]}, ${o}))`,xe=B("surface-background","transparent"),Gt=B("surface-elevated","transparent"),ze=B("surface-elevated-foreground","inherit"),Ee=B("surface-foreground","inherit"),W=B("surface-muted-foreground","gray"),qr=B("surface-muted","transparent"),De=B("interactive-border","currentColor"),de=B("interactive-hover","transparent"),He=B("interactive-active","transparent"),Uo=B("interactive-selection","transparent"),Lo=B("interactive-selection-foreground","inherit"),ye=B("primary","currentColor"),wo=B("primary-text","inherit"),Po=B("error-text","inherit"),Yr=B("font-sans","inherit"),Do=B("font-mono","monospace"),cr=B("radius","9px"),Ho=`calc(${cr} - 2px)`,sr=`calc(${cr} - 4px)`,K=(e,o,t="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${t})`,ar=`background-image: linear-gradient(${de}, ${de});`,Go=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,Vo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",ir="box-shadow: var(--oc-sdk-lit);",$o=`inset 0 0.5px 0 0 ${K(Ee,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Qr=`
:root {
  --oc-sdk-edge: ${K(Ee,16)};
  --oc-sdk-field-bg: ${Gt};
  --oc-sdk-raised-bg: ${xe};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${K(Ee,14)};
  --oc-sdk-field-bg: ${K(xe,50,Gt)};
  --oc-sdk-raised-bg: ${Gt};
  --oc-sdk-field-lift: ${$o};
  --oc-sdk-raised-lift: ${$o};
  --oc-sdk-lit: ${$o};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ht=(e)=>{let o=B(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${B(`${e}-text`,"inherit")}; }`},d=(e)=>`calc(${e}rem / 14)`,es=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${d(8)}; height: ${d(32)}; padding: 0 ${d(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${d(6)}; height: ${d(28)}; padding: 0 ${d(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${d(4)}; height: ${d(24)}; padding: 0 ${d(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${d(14)}; height: ${d(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${d(32)}; padding: 0 ${d(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${d(8)} ${d(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${d(34)}; padding-right: ${d(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${d(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${d(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${d(24)}; height: ${d(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${d(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${d(28)}; padding: 0 ${d(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${d(2)}; min-width: ${d(160)}; max-width: calc(100vw - ${d(16)}); max-height: min(${d(320)}, calc(100vh - ${d(16)})); overflow: auto; padding: ${d(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${d(2)} ${d(2)} ${d(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${d(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${d(8)}; width: 100%; padding: ${d(6)} ${d(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${d(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${d(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${d(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${d(14)}; height: ${d(14)}; margin-top: ${d(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${d(36)}; height: ${d(20)}; --oc-sdk-thumb-travel: ${d(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${d(2)}; left: ${d(2)}; width: ${d(16)}; height: ${d(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${d(2)}; padding: ${d(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${d(6)}; height: ${d(28)}; padding: 0 ${d(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${d(1)} ${d(6)}; font-size: ${d(11)}; font-weight: 500; line-height: ${d(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${d(8)}; width: 100%; padding: ${d(6)} ${d(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${d(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${d(16)} ${d(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${d(4)}; padding: ${d(40)} ${d(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${d(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${d(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${d(16)}; height: ${d(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${d(12)}; height: ${d(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${d(12)}; padding: ${d(8)} ${d(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${d(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${d(8)}; width: 100%; margin: ${d(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${d(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${d(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${d(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${d(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${d(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${d(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${d(36)}; height: ${d(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${d(44)}; }
  .oc-sdk-check { min-height: ${d(36)}; padding: ${d(8)} 0; }
}
`,Vt=`${Qr}
.oc-sdk { color: ${Ee}; font-family: ${Yr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${ar} }
.oc-sdk-mono { font-family: ${Do}; }
.oc-sdk-muted { color: ${W}; }
${Ht("success")}${Ht("warning")}${Ht("error")}${Ht("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ye}; --oc-sdk-tone-text: ${wo}; }

.oc-sdk-btn { border-radius: ${Ho}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${sr}; }
.oc-sdk-btn[data-variant="default"] { color: ${wo}; background: ${K(ye,10,xe)}; border-color: ${K(ye,12)}; ${ir} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${K(ye,16,xe)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${K(ye,22,xe)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${qr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${He}, ${He}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${ze}; ${Vo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${He}, ${He}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${de}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${He}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${B("status-error","red")}; color: ${Po}; background: ${K("var(--oc-sdk-tone)",7,xe)}; border-color: ${K("var(--oc-sdk-tone)",12)}; ${ir} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${K("var(--oc-sdk-tone)",9,xe)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${K("var(--oc-sdk-tone)",11,xe)}; box-shadow: none; }

.oc-sdk-field-note { color: ${W}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Po}; }
.oc-sdk-input { border-radius: ${Ho}; background: var(--oc-sdk-field-bg); color: ${ze}; ${Go("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${W}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Go(K(Ee,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Go(B("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Do}; }

.oc-sdk-search-icon { color: ${W}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ye}; }
.oc-sdk-search-clear { border-radius: ${sr}; color: ${W}; }
.oc-sdk-search-clear:hover { background: ${de}; color: ${Ee}; }

.oc-sdk-trigger { border-radius: ${Ho}; background: var(--oc-sdk-raised-bg); color: ${ze}; ${Vo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${He}, ${He}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${W}; }
.oc-sdk-trigger-chevron { color: ${W}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${ze}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Gt}; background-clip: padding-box; color: ${ze}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${de}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Uo}; color: ${Lo}; }
.oc-sdk-option-check { color: ${Ee}; }
.oc-sdk-option[data-destructive="true"] { color: ${Po}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${K(B("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${W}; }
.oc-sdk-popup-empty { color: ${W}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${De}; border-radius: 4px; color: ${Ee}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${K(Ee,60,De)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${De}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${xe}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ye}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${ar} }
.oc-sdk-check-desc { color: ${W}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${K(Ee,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${W}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Ee}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Lo}; background: ${Uo}; border-color: ${De}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${ze}; background: var(--oc-sdk-raised-bg); ${Vo} }
.oc-sdk-tab-count { color: ${W}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${K(Ee,6)}; color: ${W}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${K("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${de}; }
.oc-sdk-row[aria-selected="true"] { background: ${Uo}; color: ${Lo}; }
.oc-sdk-row-lead { font-family: ${Do}; color: ${W}; }
.oc-sdk-row-sub { color: ${W}; }
.oc-sdk-row-meta { color: ${W}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${W}; }

.oc-sdk-empty-body { color: ${W}; }

.oc-sdk-spinner { color: ${W}; }
.oc-sdk-spinner-ring { border-color: ${De}; border-top-color: ${ye}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${K("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${W}; }

.oc-sdk-separator { color: ${W}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${K(De,40)}; }

.oc-sdk-progress-label { color: ${W}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${K(Ee,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ye}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${B("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${B("success-text","inherit")}; }

.oc-sdk-text a { color: ${wo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${K(De,60)}; }
`,z=`
${eo}
${es}
${Vt}`;var lr="oc-sdk-ui-style",Ge=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},j=(e)=>{let o=document.getElementById(lr);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}to(document);let t=document.createElement("style");t.id=lr,t.textContent=e,document.head.appendChild(t)},R=(e,o)=>{let t=document.createElement(e);if(o)t.className=o;return t},Se=(e)=>{let o=R("button",e);return o.type="button",o},te=(e,o)=>{let t=o??"";if(e.textContent!==t)e.textContent=t},ge=(e,o,t)=>{if(t===void 0||t===null||t==="")e.removeAttribute(o);else if(e.getAttribute(o)!==t)e.setAttribute(o,t)},dr=(e,o)=>{let t=(s)=>{if(s.target instanceof Node&&e.contains(s.target))return;o()};return document.addEventListener("pointerdown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0)}};var ts=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ce=(e,o)=>{j(z);let t=o,s=Se("oc-sdk oc-sdk-btn"),n=ts(),i=document.createElement("span");s.append(i),e.append(s);let c=()=>{if(s.dataset.variant=t.variant??"default",s.dataset.size=t.size??"default",s.disabled=Boolean(t.disabled)||Boolean(t.loading),s.dataset.loading=t.loading?"true":"false",s.setAttribute("aria-busy",t.loading?"true":"false"),t.loading&&n.parentNode!==s)s.prepend(n);else if(!t.loading&&n.parentNode===s)n.remove();te(i,t.label)},l=()=>{if(t.disabled||t.loading)return;t.onClick()};return s.addEventListener("click",l),c(),{update:(E)=>{t={...t,...E},c()},dispose:()=>{s.removeEventListener("click",l),s.remove()}}};var Xo=(e,o)=>{j(z);let t=o,s=R("label","oc-sdk oc-sdk-field"),n=R("span","oc-sdk-field-label"),i=t.multiline?R("textarea","oc-sdk-input"):R("input","oc-sdk-input"),c=R("span","oc-sdk-field-note");s.append(n,i,c),e.append(s);let l=()=>{if(te(n,t.label),n.hidden=!t.label,i instanceof HTMLInputElement)i.type=t.password?"password":"text";else i.rows=t.rows??3;if(i.value!==t.value)i.value=t.value;i.disabled=Boolean(t.disabled),ge(i,"placeholder",t.placeholder),i.dataset.mono=t.mono?"true":"false";let _=Boolean(t.error);s.dataset.invalid=_?"true":"false",i.setAttribute("aria-invalid",_?"true":"false");let f=t.error??t.helper??"";te(c,f),c.hidden=f===""},E=()=>{t.onChange(i.value)};return i.addEventListener("input",E),l(),{update:(_)=>{t={...t,..._},l()},dispose:()=>{i.removeEventListener("input",E),s.remove()}}};var pr="http://www.w3.org/2000/svg",os={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},Ce=(e,o,t)=>{let s=document.createElementNS(pr,"svg");if(s.setAttribute("viewBox","0 0 24 24"),s.setAttribute("width",String(o)),s.setAttribute("height",String(o)),s.style.width=d(o),s.style.height=d(o),s.setAttribute("aria-hidden","true"),s.setAttribute("fill","currentColor"),t)s.setAttribute("class",t);let n=document.createElementNS(pr,"path");return n.setAttribute("d",os[e]),s.append(n),s};var je=(e,o)=>{j(z);let t=o,s=R("div","oc-sdk oc-sdk-search"),n=R("input","oc-sdk-input");n.type="text",n.spellcheck=!1,n.autocomplete="off",n.setAttribute("role","searchbox");let i=Se("oc-sdk-search-clear");i.append(Ce("close",14)),i.tabIndex=-1,s.append(Ce("search",16,"oc-sdk-search-icon"),n,i),e.append(s);let c=()=>{let f=t.placeholder??"Search";if(ge(n,"placeholder",f),n.setAttribute("aria-label",t.label??f),i.setAttribute("aria-label","Clear search"),n.value!==t.value)n.value=t.value;s.dataset.active=t.value.trim()===""?"false":"true"},l=()=>{if(t.value!=="")t.onChange("");n.focus()},E=()=>{t.onChange(n.value)},_=(f)=>{if(f.key==="Escape"&&n.value!=="")f.preventDefault(),l()};if(n.addEventListener("input",E),n.addEventListener("keydown",_),i.addEventListener("click",l),c(),t.autofocus)n.focus();return{update:(f)=>{t={...t,...f},c()},dispose:()=>{n.removeEventListener("input",E),n.removeEventListener("keydown",_),i.removeEventListener("click",l),s.remove()}}};var ke=(e,o="vertical")=>{let[t,s]=o==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];if(e.key===t||e.ctrlKey&&e.key.toLowerCase()==="n")return"next";if(e.key===s||e.ctrlKey&&e.key.toLowerCase()==="p")return"previous";if(e.key==="Home")return"first";if(e.key==="End")return"last";return null},Ve=(e,o,t)=>{let s=e.filter((E)=>!E.disabled);if(s.length===0)return null;let n=s[0],i=s[s.length-1];if(t==="first"||!n||!i)return n?.id??null;if(t==="last")return i.id;let c=s.findIndex((E)=>E.id===o);if(c===-1)return t==="next"?n.id:i.id;return s[Math.min(s.length-1,Math.max(0,c+(t==="next"?1:-1)))]?.id??null};var ur=(e,o)=>`${e}-${o??""}`,Bo=(e,o,t,s)=>{let n=Se("oc-sdk-option");if(n.id=ur(e,t.id),n.setAttribute("role",o),n.tabIndex=-1,n.disabled=Boolean(t.disabled),o==="option")n.setAttribute("aria-selected",t.selected?"true":"false");n.dataset.destructive=t.destructive?"true":"false";let i=R("span","oc-sdk-option-label");if(i.textContent=t.label,n.append(i),t.hint){let c=R("span","oc-sdk-option-hint");c.textContent=t.hint,n.append(c)}if(o==="option"){n.dataset.mark="check";let c=R("span","oc-sdk-option-check");c.append(Ce("check",14)),n.append(c)}return n.addEventListener("pointerenter",s.hover),n.addEventListener("click",s.pick),n},Fo=(e,o,t,s)=>{let n=ur(t,s);for(let i of Array.from(e.children))if(i instanceof HTMLElement&&i.classList.contains("oc-sdk-option"))i.dataset.active=i.id===n?"true":"false";ge(o,"aria-activedescendant",s?n:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var ns=(e,o)=>{let t=o.getBoundingClientRect();e.style.minWidth=`${Math.round(t.width)}px`,e.style.left=`${Math.round(t.left)}px`,e.style.top=`${Math.round(t.bottom+4)}px`;let s=e.offsetHeight,n=window.innerHeight-t.bottom-8;if(s>n&&t.top-8>n)e.style.top=`${Math.max(8,Math.round(t.top-4-s))}px`;let i=t.left+e.offsetWidth-window.innerWidth+8;if(i>0)e.style.left=`${Math.max(8,Math.round(t.left-i))}px`},Wo=(e,o,t,s)=>{e.append(t),ns(t,o);let n=dr(e,s),i=()=>{s()},c=(l)=>{if(l.target instanceof Node&&t.contains(l.target))return;s()};return window.addEventListener("resize",i),window.addEventListener("scroll",c,!0),()=>{n(),window.removeEventListener("resize",i),window.removeEventListener("scroll",c,!0),t.remove()}};var Er=(e,o)=>{let t=o.trim().toLowerCase();if(!t)return[...e];return e.filter((s)=>s.label.toLowerCase().includes(t)||s.id.toLowerCase().includes(t))},rs=0,Ze=(e,o)=>{j(z);let t=o,s=`oc-sdk-select-${rs+=1}`,n=R("div","oc-sdk oc-sdk-select"),i=R("span","oc-sdk-field-label");i.id=`${s}-label`;let c=Se("oc-sdk-trigger");c.setAttribute("aria-haspopup","listbox"),c.setAttribute("aria-labelledby",i.id);let l=R("span","oc-sdk-trigger-value");c.append(l,Ce("chevron",14,"oc-sdk-trigger-chevron")),n.append(i,c),e.append(n);let E="",_=null,f=null,k=R("div","oc-sdk oc-sdk-popup"),y=R("div","oc-sdk-popup-search"),g=R("input","oc-sdk-input");g.type="text",g.autocomplete="off",y.append(g);let b=R("div");b.setAttribute("role","listbox"),b.tabIndex=-1,k.append(b);let O=()=>Er(t.options,t.searchable?E:""),v=()=>t.searchable?g:b,Y=(p)=>{_=p,Fo(b,v(),s,p)},U=()=>{Ge(b);let p=O();if(p.length===0){let u=R("div","oc-sdk-popup-empty");u.textContent="No matches",b.append(u)}for(let u of p)b.append(Bo(s,"option",{...u,selected:u.id===t.value},{hover:()=>Y(u.id),pick:()=>F(u.id)}));Y(p.some((u)=>u.id===_)?_:p[0]?.id??null)},I=()=>{let p=f;f=null,p?.(),E="",g.value="",c.setAttribute("aria-expanded","false")},w=()=>{if(f||t.disabled)return;if(_=t.value,g.placeholder=t.searchPlaceholder??"Search",t.searchable)k.prepend(y);else y.remove();U(),f=Wo(n,c,k,I),c.setAttribute("aria-expanded","true"),v().focus()},F=(p)=>{if(I(),c.focus(),p!==t.value)t.onChange(p)},Z=()=>{if(f)I();else w()},J=(p)=>{if(!f&&ke(p))p.preventDefault(),w()},Q=(p)=>{let u=ke(p);if(u)p.preventDefault(),Y(Ve(O(),_,u));else if(p.key==="Enter"){if(p.preventDefault(),_)F(_)}else if(p.key==="Escape")p.preventDefault(),I(),c.focus();else if(t.searchable&&p.target!==g&&p.key.length===1&&!p.ctrlKey&&!p.metaKey)g.focus()},ae=()=>{E=g.value,U()},ee=(p)=>{if(f&&!(p.relatedTarget instanceof Node&&n.contains(p.relatedTarget)))I()},H=()=>{te(i,t.label),i.hidden=!t.label;let p=t.options.find((u)=>u.id===t.value);if(te(l,p?.label??t.placeholder??"Select"),l.dataset.empty=p?"false":"true",c.disabled=Boolean(t.disabled),f)U()};return c.addEventListener("click",Z),c.addEventListener("keydown",J),k.addEventListener("keydown",Q),g.addEventListener("input",ae),n.addEventListener("focusout",ee),H(),{update:(p)=>{t={...t,...p},H()},dispose:()=>{I(),c.removeEventListener("click",Z),c.removeEventListener("keydown",J),k.removeEventListener("keydown",Q),g.removeEventListener("input",ae),n.removeEventListener("focusout",ee),n.remove()}}};var Ko=(e,o)=>{j(z);let t=o,s=R("div","oc-sdk oc-sdk-tabs");s.setAttribute("role","tablist"),e.append(s);let n=()=>{Ge(s),s.dataset.track=t.trackBackground?"true":"false";for(let c of t.items){let l=Se("oc-sdk-tab");l.setAttribute("role","tab");let E=c.id===t.activeId;l.setAttribute("aria-selected",E?"true":"false"),l.tabIndex=E?0:-1,l.dataset.id=c.id;let _=R("span");if(_.textContent=c.label,l.append(_),c.count!==void 0){let f=R("span","oc-sdk-tab-count");f.textContent=String(c.count),l.append(f)}l.addEventListener("click",()=>{if(c.id!==t.activeId)t.onChange(c.id)}),s.append(l)}},i=(c)=>{let l=ke(c,"horizontal");if(!l)return;let E=Ve(t.items,t.activeId,l);if(E&&E!==t.activeId){c.preventDefault(),t.onChange(E);let _=s.querySelector(`[data-id="${CSS.escape(E)}"]`);if(_ instanceof HTMLElement)_.focus()}};return s.addEventListener("keydown",i),n(),{update:(c)=>{t={...t,...c},n()},dispose:()=>{s.removeEventListener("keydown",i),s.remove()}}};var zo=(e,o)=>{ge(e,"data-tone",o&&o!=="neutral"?o:null)},jo=(e,o)=>{j(z);let t=o,s=R("span","oc-sdk oc-sdk-badge");e.append(s);let n=()=>{te(s,t.label),zo(s,t.tone)};return n(),{update:(i)=>{t={...t,...i},n()},dispose:()=>{s.remove()}}};var nt=(e,o)=>{j(z);let t=o,s=R("div","oc-sdk oc-sdk-empty"),n=R("h2","oc-sdk-empty-title"),i=R("p","oc-sdk-empty-body"),c=R("div","oc-sdk-empty-action");s.append(n,i,c),e.append(s);let l=null,E=()=>{if(te(n,t.title),te(i,t.body),i.hidden=!t.body,c.hidden=!t.action,!t.action){l?.dispose(),l=null;return}let _={label:t.action.label,onClick:t.action.onClick};if(l)l.update(_);else l=ce(c,{..._,variant:"outline",size:"sm"})};return E(),{update:(_)=>{t={...t,..._},E()},dispose:()=>{l?.dispose(),l=null,s.remove()}}};function _r(e,o=""){if(typeof e==="string")return e;if(typeof e==="number"||typeof e==="boolean"||typeof e==="bigint")return String(e);if(e===null||e===void 0)return o;return JSON.stringify(e)}function mr(e){let o=new Set(e);if(!o.has("default"))return"default";let t=2;while(o.has(`session-${t}`))t+=1;return`session-${t}`}var ss={pin:["M18 3V5H17V11L19 14V16H13V23H11V16H5V14L7 11V5H6V3H18ZM9 5V11.6056L7.4037 14H16.5963L15 11.6056V5H9Z"],terminal:["M10.9999 12L3.92886 19.0711L2.51465 17.6569L8.1715 12L2.51465 6.34317L3.92886 4.92896L10.9999 12ZM10.9999 19H20.9999V21H10.9999V19Z"],check:["M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z"],plusSquare:["M4 3H20C20.5523 3 21 3.44772 21 4V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3ZM5 5V19H19V5H5ZM11 11V7H13V11H17V13H13V17H11V13H7V11H11Z"],plus:["M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z"],close:["M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z"],arrowLeft:["M7.82843 10.9999H20V12.9999H7.82843L13.1924 18.3638L11.7782 19.778L4 11.9999L11.7782 4.22168L13.1924 5.63589L7.82843 10.9999Z"],arrowRight:["M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"],reload:["M5.46257 4.43262C7.21556 2.91688 9.5007 2 12 2C17.5228 2 22 6.47715 22 12C22 14.1361 21.3302 16.1158 20.1892 17.7406L17 12H20C20 7.58172 16.4183 4 12 4C9.84982 4 7.89777 4.84827 6.46023 6.22842L5.46257 4.43262ZM18.5374 19.5674C16.7844 21.0831 14.4993 22 12 22C6.47715 22 2 17.5228 2 12C2 9.86386 2.66979 7.88416 3.8108 6.25944L7 12H4C4 16.4183 7.58172 20 12 20C14.1502 20 16.1022 19.1517 17.5398 17.7716L18.5374 19.5674Z"],activity:["M9 7.53861L15 21.5386L18.6594 13H23V11H17.3406L15 16.4614L9 2.46143L5.3406 11H1V13H6.6594L9 7.53861Z"],error:["M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM12 10.5858L14.8284 7.75736L16.2426 9.17157L13.4142 12L16.2426 14.8284L14.8284 16.2426L12 13.4142L9.17157 16.2426L7.75736 14.8284L10.5858 12L7.75736 9.17157L9.17157 7.75736L12 10.5858Z"],warning:["M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM4.20568 19.0002H19.7941L11.9999 5.50017L4.20568 19.0002ZM10.9999 16.0002H12.9999V18.0002H10.9999V16.0002ZM10.9999 9.00017H12.9999V14.0002H10.9999V9.00017Z"],crosshair:["M11 5.07089C7.93431 5.5094 5.5094 7.93431 5.07089 11H7V13H5.07089C5.5094 16.0657 7.93431 18.4906 11 18.9291V17H13V18.9291C16.0657 18.4906 18.4906 16.0657 18.9291 13H17V11H18.9291C18.4906 7.93431 16.0657 5.5094 13 5.07089V7H11V5.07089ZM3.05493 11C3.51608 6.82838 6.82838 3.51608 11 3.05493V1H13V3.05493C17.1716 3.51608 20.4839 6.82838 20.9451 11H23V13H20.9451C20.4839 17.1716 17.1716 20.4839 13 20.9451V23H11V20.9451C6.82838 20.4839 3.51608 17.1716 3.05493 13H1V11H3.05493ZM14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z"],code:["M24 12L18.3431 17.6569L16.9289 16.2426L21.1716 12L16.9289 7.75736L18.3431 6.34315L24 12ZM2.82843 12L7.07107 16.2426L5.65685 17.6569L0 12L5.65685 6.34315L7.07107 7.75736L2.82843 12ZM9.78845 21H7.66009L14.2116 3H16.3399L9.78845 21Z"],listBox:["M20 22H4C3.44772 22 3 21.5523 3 21V3C3 2.44772 3.44772 2 4 2H20C20.5523 2 21 2.44772 21 3V21C21 21.5523 20.5523 22 20 22ZM19 20V4H5V20H19ZM8 7H16V9H8V7ZM8 11H16V13H8V11ZM8 15H13V17H8V15Z"],dashboard:["M14 21C13.4477 21 13 20.5523 13 20V12C13 11.4477 13.4477 11 14 11H20C20.5523 11 21 11.4477 21 12V20C21 20.5523 20.5523 21 20 21H14ZM4 13C3.44772 13 3 12.5523 3 12V4C3 3.44772 3.44772 3 4 3H10C10.5523 3 11 3.44772 11 4V12C11 12.5523 10.5523 13 10 13H4ZM9 11V5H5V11H9ZM4 21C3.44772 21 3 20.5523 3 20V16C3 15.4477 3.44772 15 4 15H10C10.5523 15 11 15.4477 11 16V20C11 20.5523 10.5523 21 10 21H4ZM5 19H9V17H5V19ZM15 19H19V13H15V19ZM13 4C13 3.44772 13.4477 3 14 3H20C20.5523 3 21 3.44772 21 4V8C21 8.55228 20.5523 9 20 9H14C13.4477 9 13 8.55228 13 8V4ZM15 5V7H19V5H15Z"],keyboard:["M3 17H21V19H3V17ZM3 11H6V14H3V11ZM8 11H11V14H8V11ZM3 5H6V8H3V5ZM13 5H16V8H13V5ZM18 5H21V8H18V5ZM13 11H16V14H13V11ZM18 11H21V14H18V11ZM8 5H11V8H8V5Z"],attach:["M14.8287 7.75737L9.1718 13.4142C8.78127 13.8047 8.78127 14.4379 9.1718 14.8284C9.56232 15.219 10.1955 15.219 10.586 14.8284L16.2429 9.17158C17.4144 8.00001 17.4144 6.10052 16.2429 4.92894C15.0713 3.75737 13.1718 3.75737 12.0002 4.92894L6.34337 10.5858C4.39075 12.5384 4.39075 15.7042 6.34337 17.6569C8.29599 19.6095 11.4618 19.6095 13.4144 17.6569L19.0713 12L20.4855 13.4142L14.8287 19.0711C12.095 21.8047 7.66283 21.8047 4.92916 19.0711C2.19549 16.3374 2.19549 11.9053 4.92916 9.17158L10.586 3.51473C12.5386 1.56211 15.7045 1.56211 17.6571 3.51473C19.6097 5.46735 19.6097 8.63317 17.6571 10.5858L12.0002 16.2427C10.8287 17.4142 8.92916 17.4142 7.75759 16.2427C6.58601 15.0711 6.58601 13.1716 7.75759 12L13.4144 6.34316L14.8287 7.75737Z"],copy:["M6.9998 6V3C6.9998 2.44772 7.44752 2 7.9998 2H19.9998C20.5521 2 20.9998 2.44772 20.9998 3V17C20.9998 17.5523 20.5521 18 19.9998 18H16.9998V20.9991C16.9998 21.5519 16.5499 22 15.993 22H4.00666C3.45059 22 3 21.5554 3 20.9991L3.0026 7.00087C3.0027 6.44811 3.45264 6 4.00942 6H6.9998ZM5.00242 8L5.00019 20H14.9998V8H5.00242ZM8.9998 6H16.9998V16H18.9998V4H8.9998V6Z"],globe:["M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM9.71002 19.6674C8.74743 17.6259 8.15732 15.3742 8.02731 13H4.06189C4.458 16.1765 6.71639 18.7747 9.71002 19.6674ZM10.0307 13C10.1811 15.4388 10.8778 17.7297 12 19.752C13.1222 17.7297 13.8189 15.4388 13.9693 13H10.0307ZM19.9381 13H15.9727C15.8427 15.3742 15.2526 17.6259 14.29 19.6674C17.2836 18.7747 19.542 16.1765 19.9381 13ZM4.06189 11H8.02731C8.15732 8.62577 8.74743 6.37407 9.71002 4.33256C6.71639 5.22533 4.458 7.8235 4.06189 11ZM10.0307 11H13.9693C13.8189 8.56122 13.1222 6.27025 12 4.24799C10.8778 6.27025 10.1811 8.56122 10.0307 11ZM14.29 4.33256C15.2526 6.37407 15.8427 8.62577 15.9727 11H19.9381C19.542 7.8235 17.2836 5.22533 14.29 4.33256Z"],chevronDown:["M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"],filter:["M10 18H14V16H10V18ZM3 6V8H21V6H3ZM6 13H18V11H6V13Z"]};function Te(e,o=14,t="ab-svg-icon"){let s=document.createElementNS("http://www.w3.org/2000/svg","svg");if(s.setAttribute("viewBox","0 0 24 24"),s.setAttribute("width",String(o)),s.setAttribute("height",String(o)),s.setAttribute("fill","currentColor"),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false"),t)s.setAttribute("class",t);for(let n of ss[e]){let i=document.createElementNS("http://www.w3.org/2000/svg","path");i.setAttribute("d",n),s.appendChild(i)}return s}var fr=`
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
`;function Zo(e){let o=e.text.trim(),t=[];for(let s of e.argsPreview){let n=s.trim();if(!n)continue;let i=n;if(n.startsWith("{")&&n.endsWith("}"))try{let c=JSON.parse(n);if(typeof c.type==="string"){if(c.type==="string"&&typeof c.value==="string")i=c.value.trim();else if(typeof c.value==="number"||typeof c.value==="boolean")i=String(c.value);else if(c.type==="undefined")i="undefined";else if(typeof c.description==="string"&&c.description.trim())i=c.description.trim();else if(c.value!==void 0)i=JSON.stringify(c.value,null,2)}}catch{}if(!i)continue;if(i===o||o.includes(i))continue;if(!t.includes(i))t.push(i)}return t.length>0?`${e.text}
${t.join(`
`)}`:e.text}function rt(e){let o=e.trim();if(o.startsWith("{")&&o.endsWith("}")||o.startsWith("[")&&o.endsWith("]"))try{let t=JSON.parse(o);return{formatted:JSON.stringify(t,null,2),isJson:!0}}catch{return{formatted:e,isJson:!1}}return{formatted:e,isJson:!1}}function hr(e){try{let o=new URL(e),t=`${o.pathname||"/"}${o.search}${o.hash}`;return{origin:o.host,path:t}}catch{return{origin:"",path:e}}}function Jo(e){try{return new Date(e).toLocaleTimeString(void 0,{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}function st(e,o,t="ab-redacted-tag"){if(!o.includes("[REDACTED]")){e.textContent=o;return}e.textContent="";let n=o.split("[REDACTED]");for(let i=0;i<n.length;i+=1){if(n[i])e.appendChild(document.createTextNode(n[i]));if(i<n.length-1){let c=document.createElement("span");c.className=t,c.textContent="[REDACTED]",e.appendChild(c)}}}var Sr=new WeakMap,Tr="";function qo(e,o,t,s){let n=Sr.get(e);if(n)clearTimeout(n);if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),e.getBoundingClientRect(),e.setAttribute(t?"data-copied":"data-failed","true"),o){let i=t?"Copied":"Copy failed";if(i===Tr)i+=" ";Tr=i,o.textContent="",requestAnimationFrame(()=>{o.textContent=i})}Sr.set(e,setTimeout(()=>{if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),o)o.textContent="";s?.()},1800))}var as=`
${Vt}
${fr}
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
`,M=No(),is=document.querySelector("#root"),Rr=document.createElement("style");Rr.textContent=as;document.head.appendChild(Rr);var St=null,le="activity",zt="",Je="all",jt="",$e="all",Yo="",Zt="",Qo="",pt="({ title: document.title, url: location.href })",$t=!1,pe=null,_e=null,N={state:{sessions:[],activeSession:null,sessionPinned:!1,mode:"viewport",viewportPreset:"fit",customViewport:{width:1280,height:800},viewerScale:1,selectCompatibility:!1,harRecording:!1,lastHarPath:null,dashboardUrl:"http://localhost:4848",dashboardRunning:!1,controller:"none",viewGeneration:1,recentActivity:[],recentConsole:[]},activity:[],consoleEvents:[]},Ne=[],he=null,oe=null,en=!1,Jt,tn,fe,yr,on,qe,at,nn,rn,Xt,Ye,it,sn,an,Bt,Qe,qt,xr,Ie,ve,ut,Et,ct,Cr,Me,Ft,lt,_t,mt,dt,br,et,vr;async function Ue(e,o,t){let s=await M.serviceRequest({method:e,path:o,...t!==void 0?{body:JSON.stringify(t)}:{}}),n=s.body?JSON.parse(s.body):{};if(s.status>=400)throw Error(n.message||`Request ${o} failed (${s.status})`);return n}function ue(){return St??N.state.activeSession??N.state.sessions[0]?.session??null}function cn(e,o,t){M.writeClipboard(e).then(()=>(qo(o,qe,!0),M.toast({kind:"success",message:t}))).catch((s)=>{qo(o,qe,!1),M.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}function Xe(){let e=oe?oe.cookies.length+Object.keys(oe.localStorage).length+Object.keys(oe.sessionStorage).length:0;on.update({activeId:le,items:[{id:"activity",label:"Activity",count:N.activity.length},{id:"console",label:"Console",count:N.consoleEvents.length},{id:"network",label:"Network",...Ne.length?{count:Ne.length}:{}},{id:"storage",label:"Storage",...e?{count:e}:{}}]})}async function Wt(){try{let e=ue(),o=e?`?session=${encodeURIComponent(e)}`:"";if(N=await Ue("GET",`/api/observatory${o}`),!St&&N.state.activeSession)St=N.state.activeSession;if(le==="network")await Kt();else if(le==="storage")await ln();pn()}catch(e){await M.toast({kind:"error",message:e instanceof Error?e.message:String(e)})}}async function Kt(e=!1){let o=ue();if(!o){Ne=[],he=null,_e=null,Ae(),Xe();return}try{let t=new URLSearchParams({session:o});if(Zt)t.set("type",Zt);if(e)t.set("clear","1");if(Ne=(await Ue("GET",`/api/network?${t.toString()}`)).requests,e)he=null,_e=null;Ae(),Xe()}catch(t){M.toast({kind:"error",message:t instanceof Error?t.message:String(t)})}}async function gr(e){let o=ue();if(!o)return;_e=e,Ae();try{let t=new URLSearchParams({session:o,requestId:e}),s=await Ue("GET",`/api/network/detail?${t.toString()}`);if(_e===e)_e=null,he=s.detail,Ae()}catch(t){if(_e===e)_e=null,Ae();M.toast({kind:"error",message:t instanceof Error?t.message:String(t)})}}async function ln(){let e=ue();if(!e){oe=null,Yt(),Xe();return}try{oe=(await Ue("GET",`/api/storage?session=${encodeURIComponent(e)}`)).storage,Yt(),Xe()}catch(o){M.toast({kind:"error",message:o instanceof Error?o.message:String(o)})}}function Ar(){if($t||!ue())return;if(!pt.trim())return;$t=!0,qt.update({label:"Evaluating…",loading:!0,disabled:!0}),Ue("POST","/api/eval",{session:ue(),expression:pt}).then((e)=>{let o=rt(e.output);pe={ok:e.ok,text:o.formatted},Le()}).catch((e)=>{let o=e instanceof Error?e.message:String(e);pe={ok:!1,text:o},Le(),M.toast({kind:"error",message:o})}).finally(()=>{$t=!1,qt.update({label:"Evaluate JS",loading:!1,disabled:!ue()})})}function cs(){qe=document.createElement("span"),qe.className="ab-sr-only",qe.setAttribute("role","status");let e=document.createElement("header");e.className="obs-header";let o=document.createElement("div");o.className="obs-title-stack";let t=document.createElement("div");t.className="obs-title-group";let s=document.createElement("h1");s.className="obs-title",s.textContent="Agent Browser Observatory";let n=document.createElement("span");tn=jo(n,{label:"Idle",tone:"neutral"}),t.append(s,n),fe=document.createElement("div"),fe.className="obs-session-context",fe.hidden=!0,o.append(t,fe);let i=document.createElement("div");i.className="obs-controls";let c=document.createElement("div");Jt=Ze(c,{value:"",options:[{id:"",label:"No active session"}],placeholder:"Select session",onChange:(m)=>{St=m||null,he=null,_e=null,Jt.update({value:m}),Wt()}});let l=document.createElement("span"),E=!1,_=ce(l,{label:"New Session",variant:"outline",size:"sm",onClick:()=>{if(E)return;let m=mr(N.state.sessions.map((re)=>re.session));E=!0,_.update({label:"Launching…",loading:!0,disabled:!0}),Ue("POST","/api/session/create",{session:m,url:"https://example.com"}).then((re)=>(St=re.activeSession??m,Wt())).catch((re)=>{M.toast({kind:"error",message:re instanceof Error?re.message:String(re)})}).finally(()=>{E=!1,_.update({label:"New Session",loading:!1,disabled:!1})})}}),f=document.createElement("span");ce(f,{label:"Refresh",variant:"outline",size:"sm",onClick:()=>void Wt()});let k=document.createElement("span");yr=ce(k,{label:":4848 Dashboard",variant:"outline",size:"sm",onClick:()=>{Ue("POST","/api/dashboard/start",{}).then(async(m)=>{if(m.running)await M.openUrl(m.url);else await M.toast({kind:"error",message:m.error||"Failed to launch :4848 dashboard"})}).catch((m)=>{M.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),i.append(c,l,f,k),e.append(o,i);let y=document.createElement("div");y.className="obs-tabs-row",on=Ko(y,{items:[{id:"activity",label:"Activity",count:0},{id:"console",label:"Console",count:0},{id:"network",label:"Network"},{id:"storage",label:"Storage"}],activeId:le,trackBackground:!0,onChange:(m)=>{if(le=m,on.update({activeId:le}),Or(),le==="network")Kt();if(le==="storage")ln()}}),at=document.createElement("section"),at.className="obs-pane";let g=document.createElement("div");g.className="obs-toolbar";let b=document.createElement("div");b.className="obs-search-wrap",nn=je(b,{value:zt,placeholder:"Filter commands, @eN refs, URLs, or payloads…",onChange:(m)=>{zt=m,nn.update({value:m}),Tt()}});let O=document.createElement("div");rn=Ze(O,{value:Je,options:[{id:"all",label:"All statuses"},{id:"ok",label:"Succeeded"},{id:"error",label:"Failed"},{id:"running",label:"Running"}],onChange:(m)=>{Je=m,rn.update({value:m}),Tt()}}),Xt=document.createElement("span"),Xt.className="obs-count-label",g.append(b,O,Xt),Ye=document.createElement("div"),Ye.className="obs-feed",at.append(g,Ye),it=document.createElement("section"),it.className="obs-pane";let v=document.createElement("div");v.className="obs-repl-box";let Y=document.createElement("div");Y.className="obs-repl-head";let U=document.createElement("h2");U.className="obs-section-title",U.append(Te("terminal",14),document.createTextNode("Live JavaScript REPL"));let I=document.createElement("span");I.className="obs-muted";let w=document.createElement("kbd");w.className="ab-kbd",w.textContent="⌘↵",I.append(w,document.createTextNode(" to evaluate in active tab")),Y.append(U,I);let F=document.createElement("div"),Z=Xo(F,{value:pt,placeholder:"Enter JavaScript expression…",multiline:!0,rows:2,mono:!0,onChange:(m)=>{pt=m,Z.update({value:m})}});F.querySelector("textarea")?.setAttribute("aria-label","JavaScript expression to evaluate in active tab"),F.addEventListener("keydown",(m)=>{if((m.metaKey||m.ctrlKey)&&m.key==="Enter")m.preventDefault(),Ar()});let J=document.createElement("div");J.className="obs-controls";let Q=document.createElement("span");qt=ce(Q,{label:"Evaluate JS",variant:"default",size:"sm",onClick:()=>Ar()});let ae=document.createElement("span");xr=ce(ae,{label:"Attach Result",variant:"outline",size:"sm",disabled:!0,onClick:()=>{if(!pe)return;M.attach({providerId:"agent-browser",id:`repl-${Date.now()}`,title:`JS Eval (${ue()??"browser"})`,url:"http://localhost:4848",text:`### Browser JS Evaluation (\`${ue()??"default"}\`)
\`\`\`js
${pt}
\`\`\`
**Result**:
\`\`\`json
${pe.text}
\`\`\``}).then(()=>M.toast({kind:"success",message:"Attached REPL output to chat"})).catch((m)=>{M.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),Ie=document.createElement("button"),Ie.type="button",Ie.className="obs-action-btn obs-action-btn-ghost",Ie.textContent="Clear",Ie.hidden=!0,Ie.addEventListener("click",()=>{pe=null,Le()}),J.append(Q,ae,Ie),ve=document.createElement("div"),ve.style.display="flex",ve.style.flexDirection="column",ve.style.gap="0.35rem",ve.hidden=!0;let ee=document.createElement("div");ee.className="obs-repl-out-head",ut=document.createElement("span"),ut.className="obs-pill";let H=document.createElement("button");H.type="button",H.className="obs-action-btn obs-action-btn-ghost",H.append(Te("copy",12),document.createTextNode("Copy")),H.addEventListener("click",()=>{if(!pe)return;cn(pe.text,H,"Copied REPL output")}),ee.append(ut,H),Et=document.createElement("pre"),Et.className="obs-pre",ve.append(ee,Et),v.append(Y,F,J,ve);let p=document.createElement("div");p.className="obs-toolbar";let u=document.createElement("div");u.className="obs-search-wrap",sn=je(u,{value:jt,placeholder:"Filter console output and page exceptions…",onChange:(m)=>{jt=m,sn.update({value:m}),Le()}});let ie=document.createElement("div");an=Ze(ie,{value:$e,options:[{id:"all",label:"All levels"},{id:"error",label:"Errors & exceptions"},{id:"warn",label:"Warnings"},{id:"log",label:"Logs & info"}],onChange:(m)=>{$e=m,an.update({value:m}),Le()}}),Bt=document.createElement("span"),Bt.className="obs-count-label",p.append(u,ie,Bt),Qe=document.createElement("div"),Qe.className="obs-feed",it.append(v,p,Qe),ct=document.createElement("section"),ct.className="obs-pane";let Oe=document.createElement("div");Oe.className="obs-toolbar";let Re=document.createElement("div");Re.className="obs-search-wrap";let ft=je(Re,{value:Yo,placeholder:"Filter request URL or method…",onChange:(m)=>{Yo=m,ft.update({value:m}),Ae()}}),se=document.createElement("div"),ht=Ze(se,{value:Zt,options:[{id:"",label:"All types"},{id:"xhr,fetch",label:"XHR / Fetch"},{id:"document",label:"Document"},{id:"script,stylesheet",label:"JS / CSS"}],onChange:(m)=>{Zt=m,ht.update({value:m}),Kt()}}),ne=document.createElement("span");ce(ne,{label:"Clear",variant:"outline",size:"sm",onClick:()=>void Kt(!0)});let tt=document.createElement("span");Cr=ce(tt,{label:"Start HAR Capture",variant:"outline",size:"sm",onClick:()=>{Ue("POST","/api/har/toggle",{session:ue()}).then((m)=>{if(N={...N,state:m},Ae(),!m.harRecording&&m.lastHarPath)M.toast({kind:"success",message:`Saved HAR to ${m.lastHarPath}`})}).catch((m)=>{M.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),Ft=document.createElement("span"),Ft.className="obs-count-label",Oe.append(Re,se,ne,tt,Ft),Me=document.createElement("div"),Me.className="obs-har-banner",Me.hidden=!0,lt=document.createElement("div"),lt.className="obs-split";let L=document.createElement("div");L.className="obs-table-region",L.tabIndex=0,L.setAttribute("role","region"),L.setAttribute("aria-labelledby","obs-net-caption");let we=document.createElement("table");we.className="obs-table",we.innerHTML=`
    <caption id="obs-net-caption">Captured browser network requests</caption>
    <thead>
      <tr>
        <th scope="col" class="obs-col-url">Request</th>
        <th scope="col" class="obs-col-method">Method</th>
        <th scope="col" class="obs-col-status">Status</th>
        <th scope="col" class="obs-col-type">Type</th>
      </tr>
    </thead>
  `,_t=document.createElement("tbody"),we.appendChild(_t),L.appendChild(we),mt=document.createElement("div"),lt.append(L,mt),ct.append(Oe,Me,lt),dt=document.createElement("section"),dt.className="obs-pane";let q=document.createElement("div");q.className="obs-toolbar";let G=document.createElement("div");G.className="obs-search-wrap",br=je(G,{value:Qo,placeholder:"Filter cookies, localStorage, or sessionStorage keys…",onChange:(m)=>{Qo=m,br.update({value:m}),Yt()}});let V=document.createElement("span");ce(V,{label:"Reload Storage",variant:"outline",size:"sm",onClick:()=>void ln()});let Be=document.createElement("span");vr=ce(Be,{label:"Attach Summary",variant:"outline",size:"sm",disabled:!0,onClick:()=>{if(!oe)return;let m=[`### Browser Storage Summary (\`${oe.session}\`)`,`- **Cookies**: ${oe.cookies.length} (${oe.cookies.map((re)=>re.name).join(", ")||"none"})`,`- **localStorage keys**: ${Object.keys(oe.localStorage).join(", ")||"none"}`,`- **sessionStorage keys**: ${Object.keys(oe.sessionStorage).join(", ")||"none"}`].join(`
`);M.attach({providerId:"agent-browser",id:`stor-${Date.now()}`,title:`Storage (${oe.session})`,url:"http://localhost:4848",text:m}).then(()=>M.toast({kind:"success",message:"Attached storage summary to chat"})).catch((re)=>{M.toast({kind:"error",message:re instanceof Error?re.message:String(re)})})}}),q.append(G,V,Be),et=document.createElement("div"),et.className="obs-feed",dt.append(q,et),is.append(qe,e,y,at,it,ct,dt),document.addEventListener("keydown",(m)=>{if(m.key==="Escape"&&le==="network"&&he)he=null,_e=null,Ae()}),Or()}function Or(){at.hidden=le!=="activity",it.hidden=le!=="console",ct.hidden=le!=="network",dt.hidden=le!=="storage"}function pn(){if(!en)return;let e=ue(),o=N.state.sessions.find((t)=>t.session===e)??null;if(N.state.sessions.length===0)Jt.update({value:"",options:[{id:"",label:"No active session"}],disabled:!0}),tn.update({label:"No sessions running",tone:"neutral"}),fe.hidden=!0;else if(Jt.update({value:e??N.state.sessions[0].session,options:N.state.sessions.map((t)=>({id:t.session,label:t.session,hint:`${t.engine} · ${t.viewportWidth}×${t.viewportHeight}`})),disabled:!1}),tn.update({label:o?`${o.connected?"Live":"Idle"} · ${o.viewportWidth}×${o.viewportHeight}`:"Ready",tone:o?.connected?"success":"neutral"}),o&&(o.url||o.title)){fe.hidden=!1,fe.replaceChildren(),fe.appendChild(Te("globe",13));let t=document.createElement("span");if(t.className="obs-session-url",t.textContent=o.title?`${o.title} — ${o.url||"about:blank"}`:o.url,t.title=o.url||o.title,fe.appendChild(t),o.errorCount>0){let s=document.createElement("span");s.className="obs-pill",s.dataset.tone="error",s.textContent=`${o.errorCount} err`,fe.appendChild(s)}if(o.warningCount>0){let s=document.createElement("span");s.className="obs-pill",s.dataset.tone="warn",s.textContent=`${o.warningCount} warn`,fe.appendChild(s)}}else fe.hidden=!0;yr.update({label:N.state.dashboardRunning?":4848 (Live)":":4848 Dashboard",variant:N.state.dashboardRunning?"default":"outline"}),qt.update({disabled:$t||!e}),Xe(),Tt(),Le(),Ae(),Yt()}function Tt(){Ye.replaceChildren();let e=zt.trim().toLowerCase(),o=N.activity.length,t=[...N.activity].reverse().filter((n)=>{if(Je!=="all"&&n.status!==Je)return!1;if(!e)return!0;return n.action.toLowerCase().includes(e)||JSON.stringify(n.params).toLowerCase().includes(e)||(n.dataPreview?.toLowerCase().includes(e)??!1)}),s=Boolean(e)||Je!=="all";if(Xt.textContent=s?`${t.length} of ${o}`:`${o} command${o===1?"":"s"}`,t.length===0){nt(Ye,{title:N.state.sessions.length===0?"No browser sessions active":s?"No commands match your filter":"No commands recorded yet",body:s?"Clear the search or status filter to view all recorded commands.":"Every agent-browser CLI or provider command streams here in real time with its @eN selector, duration, and return payload.",...s?{action:{label:"Clear filters",onClick:()=>{zt="",Je="all",nn.update({value:""}),rn.update({value:"all"}),Tt()}}}:{}});return}for(let n of t.slice(0,120)){let i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let l=document.createElement("div");l.className="obs-card-meta";let E=document.createElement("span");E.className="obs-pill",E.dataset.tone=n.status==="error"?"error":n.status==="ok"?"ok":"info",E.textContent=n.status==="running"?"RUN":n.status.toUpperCase();let _=document.createElement("strong");_.className="obs-mono",_.textContent=n.action;let f=_r(n.params.selector??n.params.url??n.params.key);if(l.append(E,_),f){let U=document.createElement("span");U.className="obs-target-preview",U.textContent=f,U.title=f,l.appendChild(U)}let k=document.createElement("div");k.className="obs-card-actions";let y=document.createElement("span");y.className="obs-muted obs-mono obs-tabular",y.textContent=n.durationMs!==null?`${n.durationMs}ms`:"running…";let g=document.createElement("span");g.className="obs-muted obs-mono obs-tabular",g.textContent=Jo(n.finishedAt??n.startedAt);let b=document.createElement("button");b.type="button",b.className="obs-action-btn",b.append(Te("attach",12),document.createTextNode("Attach to Chat")),b.addEventListener("click",()=>{let U=[`### agent-browser Command (\`${n.session}\`)`,`- **Action**: \`${n.action}\``,`- **Params**: \`${JSON.stringify(n.params)}\``,`- **Status**: **${n.status.toUpperCase()}**${n.durationMs!==null?` (${n.durationMs}ms)`:""}`,...n.dataPreview?[`- **Payload**:
\`\`\`json
${n.dataPreview}
\`\`\``]:[]].join(`
`);M.attach({providerId:"agent-browser",id:`obs-act-${n.id}`,title:`${n.action} (${n.status})`,url:"http://localhost:4848",text:U}).then(()=>M.toast({kind:"success",message:`Attached ${n.action} to chat`})).catch((I)=>{M.toast({kind:"error",message:I instanceof Error?I.message:String(I)})})}),k.append(y,g,b),c.append(l,k),i.appendChild(c);let O=Object.keys(n.params).filter((U)=>U!=="action"&&U!=="id"),v=O.length>0,Y=Boolean(n.dataPreview);if(v||Y){let U=document.createElement("details");if(U.className="obs-details",n.status==="error")U.open=!0;let I=document.createElement("summary"),w=[];if(v)w.push(`Params (${O.slice(0,3).join(", ")}${O.length>3?"…":""})`);if(Y)w.push(n.status==="error"?"Error detail":"Result");I.append(document.createTextNode(w.join(" · ")),Te("chevronDown",13)),U.appendChild(I);let F=document.createElement("div");if(F.className="obs-details-body",F.style.display="flex",F.style.flexDirection="column",F.style.gap="0.4rem",v){let Z=Object.fromEntries(O.map((Q)=>[Q,n.params[Q]])),J=document.createElement("pre");J.className="obs-pre",J.textContent=JSON.stringify(Z,null,2),F.appendChild(J)}if(n.dataPreview){let Z=document.createElement("pre");if(Z.className="obs-pre",n.status==="error")Z.dataset.tone="error";Z.textContent=rt(n.dataPreview).formatted,F.appendChild(Z)}U.appendChild(F),i.appendChild(U)}Ye.appendChild(i)}}function Le(){if(xr.update({disabled:!pe}),Ie.hidden=!pe,pe)ve.hidden=!1,ut.dataset.tone=pe.ok?"ok":"error",ut.textContent=pe.ok?"RESULT":"ERROR",Et.dataset.tone=pe.ok?"":"error",Et.textContent=pe.text;else ve.hidden=!0;Qe.replaceChildren();let e=jt.trim().toLowerCase(),o=N.consoleEvents.length,t=[...N.consoleEvents].reverse().filter((n)=>{if($e==="error"&&n.level!=="error"&&n.kind!=="page_error")return!1;if($e==="warn"&&n.level!=="warn")return!1;if($e==="log"&&n.level!=="log"&&n.level!=="info"&&n.level!=="debug")return!1;if(!e)return!0;return Zo(n).toLowerCase().includes(e)}),s=Boolean(e)||$e!=="all";if(Bt.textContent=s?`${t.length} of ${o}`:`${o} event${o===1?"":"s"}`,t.length===0){nt(Qe,{title:s?"No matching console entries":"Console is clean",body:s?"Clear the search query or level filter to view all captured console entries.":"Console messages and uncaught page exceptions stream here automatically.",...s?{action:{label:"Clear filters",onClick:()=>{jt="",$e="all",sn.update({value:""}),an.update({value:"all"}),Le()}}}:{}});return}for(let n of t.slice(0,120)){let i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let l=document.createElement("div");l.className="obs-card-meta";let E=document.createElement("span");E.className="obs-pill",E.dataset.tone=n.kind==="page_error"||n.level==="error"?"error":n.level==="warn"?"warn":n.level==="info"?"info":"",E.textContent=n.kind==="page_error"?"EXCEPTION":n.level.toUpperCase();let _=document.createElement("span");_.className="obs-muted obs-mono obs-tabular";let f=[];if(n.line!==null)f.push(`line ${n.line}${n.column!==null?`:${n.column}`:""}`);let k=Jo(n.timestamp);if(k)f.push(k);_.textContent=f.join(" · "),l.append(E,_);let y=Zo(n),g=document.createElement("button");g.type="button",g.className="obs-action-btn",g.append(Te("attach",12),document.createTextNode("Attach to Chat")),g.addEventListener("click",()=>{M.attach({providerId:"agent-browser",id:`obs-con-${n.seq}`,title:`[${n.level.toUpperCase()}] ${n.text.slice(0,44)}`,url:"http://localhost:4848",text:`### Browser Console (${n.session})
\`\`\`text
${y}
\`\`\``}).then(()=>M.toast({kind:"success",message:"Attached console entry to chat"})).catch((O)=>{M.toast({kind:"error",message:O instanceof Error?O.message:String(O)})})}),c.append(l,g);let b=document.createElement("pre");if(b.className="obs-pre",n.kind==="page_error"||n.level==="error")b.dataset.tone="error-subtle";b.textContent=y,i.append(c,b),Qe.appendChild(i)}}function dn(e){if(Object.keys(e).length===0){let s=document.createElement("div");return s.className="obs-muted",s.textContent="None",s}let t=document.createElement("dl");t.className="obs-kv-grid";for(let[s,n]of Object.entries(e)){let i=document.createElement("dt");i.className="obs-kv-key",i.textContent=s;let c=document.createElement("dd");c.className="obs-kv-val",st(c,n),t.append(i,c)}return t}function Ae(){let e=Boolean(ue());if(Cr.update({label:N.state.harRecording?"Stop HAR Capture":"Start HAR Capture",variant:N.state.harRecording?"destructive":"outline",disabled:!e}),N.state.harRecording){Me.hidden=!1,Me.replaceChildren();let n=document.createElement("span");n.style.display="inline-flex",n.style.alignItems="center",n.style.gap="0.45rem";let i=document.createElement("span");i.className="obs-har-dot",i.setAttribute("aria-hidden","true"),n.append(i,document.createTextNode("Recording HAR capture — click Stop HAR Capture to save the archive.")),Me.appendChild(n)}else Me.hidden=!0;_t.replaceChildren();let o=Yo.trim().toLowerCase(),t=[...Ne].reverse().filter((n)=>{if(!o)return!0;return n.url.toLowerCase().includes(o)||n.method.toLowerCase().includes(o)||n.resourceType.toLowerCase().includes(o)});if(Ft.textContent=o?`${t.length} of ${Ne.length}`:`${Ne.length} request${Ne.length===1?"":"s"}`,t.length===0){let n=document.createElement("tr");n.style.cursor="default";let i=document.createElement("td");i.colSpan=4,i.className="obs-muted",i.style.padding="1.25rem 0.75rem",i.style.textAlign="center",i.textContent=o?"No network requests match your filter.":"No network requests recorded yet. Navigate or trigger page activity to inspect traffic.",n.appendChild(i),_t.appendChild(n)}else for(let n of t.slice(0,150)){let i=(_e??he?.requestId)===n.requestId,c=document.createElement("tr");c.tabIndex=0,c.dataset.selected=i?"true":"false",c.setAttribute("aria-selected",i?"true":"false"),c.addEventListener("click",()=>void gr(n.requestId)),c.addEventListener("keydown",(v)=>{if(v.key==="Enter"||v.key===" ")v.preventDefault(),gr(n.requestId)});let l=document.createElement("th");l.scope="row",l.className="obs-mono",l.title=n.url;let{origin:E,path:_}=hr(n.url),f=document.createElement("div");f.className="obs-url-cell";let k=document.createElement("span");if(k.className="obs-url-path",st(k,_),f.appendChild(k),E){let v=document.createElement("span");v.className="obs-url-origin",v.textContent=E,f.appendChild(v)}l.appendChild(f);let y=document.createElement("td");y.dataset.col="Method",y.className="obs-mono",y.textContent=n.method;let g=document.createElement("td");g.dataset.col="Status";let b=document.createElement("span");b.className="obs-pill",b.dataset.tone=n.status===null?"":n.status>=400?"error":n.status>=200&&n.status<300?"ok":"warn",b.textContent=n.status===null?"pending":String(n.status),g.appendChild(b);let O=document.createElement("td");O.dataset.col="Type",O.className="obs-muted",O.textContent=n.resourceType,c.append(l,y,g,O),_t.appendChild(c)}mt.replaceChildren();let s=Boolean(he||_e);if(lt.dataset.hasDetail=s?"true":"false",_e&&!he){let n=document.createElement("article");n.className="obs-card";let i=document.createElement("div");i.className="obs-muted",i.textContent="Loading request details…",n.appendChild(i),mt.appendChild(n);return}if(he){let n=he,i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let l=document.createElement("div");l.className="obs-card-meta";let E=document.createElement("strong");E.className="obs-mono",E.textContent=n.method;let _=document.createElement("span");if(_.className="obs-pill",_.dataset.tone=n.status===null?"":n.status>=400?"error":n.status>=200&&n.status<300?"ok":"warn",_.textContent=n.status===null?"pending":String(n.status),l.append(E,_),n.mimeType||n.resourceType){let I=document.createElement("span");I.className="obs-muted obs-mono",I.textContent=n.mimeType||n.resourceType,l.appendChild(I)}let f=document.createElement("div");f.className="obs-card-actions";let k=document.createElement("button");k.type="button",k.className="obs-action-btn",k.append(Te("attach",12),document.createTextNode("Attach Request to Chat")),k.addEventListener("click",()=>{let I=[`### Network Request (\`${n.method} ${n.status??"pending"}\`)`,`- **URL**: ${n.url}`,`- **Headers**: \`${JSON.stringify(n.headers)}\``,...n.postData?[`- **Request Body**:
\`\`\`
${n.postData.slice(0,2000)}
\`\`\``]:[],...n.responseBody?[`- **Response Body**:
\`\`\`
${n.responseBody.slice(0,3000)}
\`\`\``]:[]].join(`
`);M.attach({providerId:"agent-browser",id:`net-${n.requestId}`,title:`${n.method} ${n.status??""} ${n.url.slice(0,36)}`,url:n.url.startsWith("http")?n.url:"http://localhost:4848",text:I}).then(()=>M.toast({kind:"success",message:"Attached network request to chat"})).catch((w)=>{M.toast({kind:"error",message:w instanceof Error?w.message:String(w)})})});let y=document.createElement("button");y.type="button",y.className="obs-action-btn obs-action-btn-ghost obs-action-btn-icon",y.setAttribute("aria-label","Close request inspector"),y.title="Close (Esc)",y.appendChild(Te("close",14)),y.addEventListener("click",()=>{he=null,_e=null,Ae()}),f.append(k,y),c.append(l,f);let g=document.createElement("div");g.className="obs-detail-url-bar";let b=document.createElement("div");b.className="obs-detail-url-text",st(b,n.url);let O=document.createElement("button");O.type="button",O.className="obs-action-btn obs-action-btn-ghost obs-action-btn-icon",O.setAttribute("aria-label","Copy request URL"),O.title="Copy redacted URL",O.appendChild(Te("copy",13)),O.addEventListener("click",()=>{cn(n.url,O,"Copied request URL")}),g.append(b,O),i.append(c,g);let v=(I,w,F,Z={})=>{let J=document.createElement("details");J.className="obs-details",J.open=F;let Q=document.createElement("summary"),ae=document.createElement("span");ae.textContent=I;let ee=document.createElement("span");if(ee.className="obs-details-summary-actions",Z.copyPayload){let p=Z.copyPayload,u=document.createElement("button");u.type="button",u.className="obs-action-btn obs-action-btn-ghost",u.style.minBlockSize="22px",u.style.padding="0 0.42rem",u.style.fontSize="0.71rem",u.append(Te("copy",11),document.createTextNode("Copy")),u.addEventListener("click",(ie)=>{ie.preventDefault(),ie.stopPropagation(),cn(p,u,`Copied ${I}`)}),ee.appendChild(u)}ee.appendChild(Te("chevronDown",13)),Q.append(ae,ee),J.appendChild(Q);let H=document.createElement("div");return H.className=Z.flush?"obs-details-body-flush":"obs-details-body",H.appendChild(w),J.appendChild(H),J};if(n.responseBody){let I=rt(n.responseBody),w=document.createElement("pre");w.className="obs-pre",w.textContent=I.formatted,i.appendChild(v(I.isJson?"Response Body (JSON)":"Response Body",w,!0,{copyPayload:I.formatted,flush:!0}))}if(n.postData){let I=rt(n.postData),w=document.createElement("pre");w.className="obs-pre",w.textContent=I.formatted,i.appendChild(v(I.isJson?"Request Body (JSON)":"Request Body",w,!0,{copyPayload:I.formatted,flush:!0}))}let Y=Object.keys(n.headers).length;i.appendChild(v(`Request Headers (${Y})`,dn(n.headers),!n.responseBody));let U=Object.keys(n.responseHeaders).length;i.appendChild(v(`Response Headers (${U})`,dn(n.responseHeaders),!n.responseBody)),mt.appendChild(i)}}function Yt(){if(vr.update({disabled:!oe}),et.replaceChildren(),!oe){nt(et,{title:"No storage loaded",body:"Select an active session to inspect credential-redacted cookies, localStorage, and sessionStorage."});return}let e=Qo.trim().toLowerCase(),o=oe.cookies.filter((E)=>!e||E.name.toLowerCase().includes(e)||E.domain.toLowerCase().includes(e)||E.value.toLowerCase().includes(e)),t=document.createElement("article");t.className="obs-card";let s=document.createElement("div");s.className="obs-card-head";let n=document.createElement("h2");n.className="obs-section-title";let i=document.createElement("span");i.className="obs-pill",i.textContent=String(o.length),n.append(document.createTextNode("Cookies"),i);let c=document.createElement("span");if(c.className="obs-muted",c.textContent="Sensitive & HttpOnly values are redacted",s.append(n,c),t.appendChild(s),o.length===0){let E=document.createElement("div");E.className="obs-muted",E.textContent=e?"No cookies match your filter.":"No cookies set on the current origin.",t.appendChild(E)}else{let E=document.createElement("div");for(let _ of o){let f=document.createElement("div");f.className="obs-cookie-row";let k=document.createElement("div"),y=document.createElement("div");y.className="obs-mono",y.style.fontWeight="600",y.textContent=_.name;let g=document.createElement("div");g.className="obs-muted obs-mono",g.textContent=`${_.domain}${_.path}`,k.append(y,g);let b=document.createElement("div");b.className="obs-mono",st(b,_.value);let O=document.createElement("div");if(O.className="obs-cookie-flags",_.httpOnly){let v=document.createElement("span");v.className="obs-pill",v.textContent="HttpOnly",O.appendChild(v)}if(_.secure){let v=document.createElement("span");v.className="obs-pill",v.dataset.tone="ok",v.textContent="Secure",O.appendChild(v)}if(_.sameSite){let v=document.createElement("span");v.className="obs-pill",v.textContent=`SameSite=${_.sameSite}`,O.appendChild(v)}f.append(k,b,O),E.appendChild(f)}t.appendChild(E)}let l=(E,_)=>{let f=Object.entries(_).filter(([b,O])=>!e||b.toLowerCase().includes(e)||O.toLowerCase().includes(e)),k=document.createElement("article");k.className="obs-card";let y=document.createElement("h2");y.className="obs-section-title";let g=document.createElement("span");if(g.className="obs-pill",g.textContent=String(f.length),y.append(document.createTextNode(E),g),k.appendChild(y),f.length===0){let b=document.createElement("div");b.className="obs-muted",b.textContent=e?`No ${E} entries match your filter.`:"Empty",k.appendChild(b)}else k.appendChild(dn(Object.fromEntries(f)));return k};et.append(t,l("localStorage",oe.localStorage),l("sessionStorage",oe.sessionStorage))}M.onReady((e)=>{if(Mo(e,document.documentElement),!en)en=!0,cs(),Wt();else pn()});M.onServiceEvent((e)=>{if(e.topic==="state"&&e.data&&typeof e.data==="object"){N={...N,state:e.data},pn();return}if(e.topic==="activity"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===ue()){let t=N.activity.findIndex((n)=>n.id===o.id),s=t>=0?N.activity.map((n,i)=>i===t?o:n):[...N.activity,o];if(N={...N,activity:s},le==="activity")Tt();Xe()}return}if(e.topic==="console"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===ue()){if(N={...N,consoleEvents:[...N.consoleEvents,o]},le==="console")Le();Xe()}}});})();
