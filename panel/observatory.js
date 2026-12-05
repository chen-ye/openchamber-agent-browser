(()=>{var x="openchamber.sdk",v=1;var eo=`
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
`;function to(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let t=new WeakMap;e.addEventListener("scroll",(s)=>{let n=s.target===e?o:s.target;if(!(n instanceof Element))return;if(!n.hasAttribute("data-oc-scrolling"))n.setAttribute("data-oc-scrolling","");let i=t.get(n);if(i!==void 0)clearTimeout(i);t.set(n,setTimeout(()=>{t.delete(n),n.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Nr=`(${to.toString()})(document);`;var oo=128,no=65536;var Ot=128;var Rt=65536;var ro=8000,so=192000,ao=120000;var hn=(e)=>{let o=[],t=0,s=0;return{push:(n)=>{o.push(n),s+=n.length;while(s-t>e&&o.length>1){let i=o.shift();s-=i?.length??0,t=0}},pull:(n)=>{let i=0;while(i<n.length&&o.length>0){let c=o[0],l=Math.min(n.length-i,c.length-t);if(n.set(c.subarray(t,t+l),i),i+=l,t+=l,t>=c.length)o.shift(),s-=c.length,t=0}n.fill(0,i)},clear:()=>{o.length=0,t=0,s=0},get size(){return s-t}}};var On=/^[a-z][a-z0-9-]{0,39}$/;var bn=(e)=>Object(e)===e&&!Array.isArray(e),io=(e,o)=>Object.keys(e).every((t)=>o.includes(t)),gn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,An=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Rn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let t of e){if(!bn(t)||!On.test(t.id)||!gn(t.label))return!1;if(t.disabled!==void 0&&t.disabled!==!0&&t.disabled!==!1)return!1;if(o.has(t.id))return!1;if(o.add(t.id),t.kind==="button"){if(!io(t,["kind","id","label","disabled"]))return!1;continue}if(t.kind!=="select"||!io(t,["kind","id","label","value","options","disabled"]))return!1;if(!An(t.value)||!Array.isArray(t.options)||t.options.length<1||t.options.length>16)return!1;let s=new Set;for(let n of t.options){if(!bn(n)||!io(n,["value","label"])||!An(n.value)||!gn(n.label)||s.has(n.value))return!1;s.add(n.value)}if(!s.has(t.value))return!1}return!0};var yn=["{id}","{segment}","{segments+}"];var bs=new Set(yn);var xn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ys=new Set(xn);var yt=20000000,xt=256;var co=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,vn=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let t=0;t<e.bytes.byteLength;t+=1)if(e.bytes[t]!==o.bytes[t])return!1;return!0};var kn=/^[A-Za-z0-9_-]{1,80}$/;var Cn=["left","right","top","bottom"];var In=(e,o=0,t={remaining:16000})=>{if(--t.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let n of s)if(!In(n,o+1,t))return!1;return!0},lo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(lo);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(lo)}return String(e)===e||Number.isFinite(e)},po=(e)=>{try{if(String(e.id)!==e.id||!kn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Cn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!In(e.data)||!lo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Nn=/^[0-9a-f]{7,64}$/i,Mn=(e)=>Nn.test(e),uo=255,Un=(e,o,t)=>({openSurface:(s,n)=>e({channel:x,v,type:"open-surface",id:o(),payload:n===void 0?{surfaceId:s}:{surfaceId:s,options:n}}),openCommit:(s)=>Mn(s)?e({channel:x,v,type:"open-commit",id:o(),payload:{sha:s}}):t("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let n=s.trim();if(!n||n.length>uo)return t(`Base must contain 1 to ${uo} characters.`);return e({channel:x,v,type:"open-walkthrough",id:o(),payload:{base:n}})}});var _o=2000;var Ln=["file","directory","other","missing"],mo=(e)=>Boolean(e&&"sessionId"in e),So=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var vt=500,kt=32000,Pn=16000,Dn=128,Gn=200,Ct=2000,Hn=16000,$n=80,Xn=200,Vn=16000;var Bn=2000;var To=20000,It=1024,Nt=2000000;var Mt=64000,Ut=8000,fo=4000;var ho=960000;var Fn=999,Wn=1e4,ot=500,Kn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],zn=["stopped","starting","ready","failed"],Xr=new Set(Kn),jn=(e)=>Xr.has(e),Jn=(e)=>e&&jn(e)?e:"HOST_REJECTED",We=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(We);if(Object(e)===e)return Object.values(e).every(We);return!1},qn=(e)=>We(e)&&JSON.stringify(e).length<=Vn,wn=(e)=>e?.trim().slice(0,Xn)??"",Pe=(e)=>{let o=e.id.trim().slice(0,Dn),t=e.title.trim().slice(0,Gn),s=e.url.trim().slice(0,Ct),n=e.text?.trim().slice(0,Hn),i=e.author?.trim().slice(0,$n),c=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:o,title:t||o,url:s,kind:c};if(n)l.text=n;if(i)l.author=i;if(c==="pull"){let E=wn(e.branches?.head),_=wn(e.branches?.base);if(E&&_)l.branches={head:E,base:_}}if(qn(e.data))l.data=e.data;return l},bo=(e)=>{let o=Pe(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},go=(e)=>{let o={text:e.text.trim().slice(0,Pn)};if(e.send)o.send=!0;return o},Ao=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Fn,Math.max(0,Math.round(e)))},Oo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Wn,Math.max(0,Math.ceil(e)))};var Ke=(e)=>e.length>0&&e.length<=It&&!e.includes("\x00")&&!e.includes("\\");var wt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Bn)return!1;return!e.split("/").some((t)=>t==="."||t==="..")},Vr=new Set(zn),Ro=(e)=>Boolean(e&&"status"in e&&Vr.has(String(e.status))&&!("body"in e)),Lt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),yo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),xo=(e)=>Boolean(e&&"written"in e&&e.written===!0),vo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Br=new Set(Ln),ko=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Br.has(String(e.kind))&&Number.isFinite(e.size)),Co=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Fr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Wr=(e)=>Object(e)===e?e:null,Eo=(e)=>String(e)===e&&e.length>0,Kr=(e)=>{if(!Eo(e.id))return null;if(e.ok===!0){let o={channel:x,v,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&Eo(e.error))return{channel:x,v,type:"result",id:e.id,ok:!1,error:e.error,code:Jn(Eo(e.code)?e.code:void 0)};return null},Io=(e)=>{let o=Wr(e);if(!o||o.channel!==x||o.v!==v)return null;if(o.type==="result")return Kr(o);if(!Fr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Yn=(e,o,t,s)=>{let n={channel:x,v},i=(l)=>l!==void 0&&(!l.trim()||l.length>1024),c=()=>t("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(l)=>{if(i(l.sessionId))return t("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(l.sessionId!==void 0&&!s())return c();return e({...n,type:"session-link",id:o(),payload:{...Pe(l),sessionId:l.sessionId}})},sessionUnlink:({url:l,sessionId:E})=>{if(i(E))return t("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return c();let _=l.trim().slice(0,Ct);if(!_)return t("BAD_PATH","A link URL is required.");return e({...n,type:"session-unlink",id:o(),payload:{url:_,sessionId:E}})}}};var Qn=(e)=>{if(!e||Object(e)!==e)return!1;let o=e;if(o.kind==="image"){let t=String(o.mime),s=String(o.dataUrl),n=o.background===null?null:String(o.background);return t===o.mime&&t.length>0&&s===o.dataUrl&&s.startsWith("data:")&&(n===null||n===o.background)}if(o.kind==="symbol"){let t=String(o.symbol),s=o.color===null?null:String(o.color);return t===o.symbol&&t.length>0&&(s===null||s===o.color)}return!1};var Zn=(e,o,t,s)=>{let n={channel:x,v},i=async(c)=>{if(c.kind!=="projects")t(c.projectId);let l=await e({...n,type:"workspace-read",id:o(),payload:c});if(!l||!("kind"in l)||!("state"in l)||l.kind!==c.kind)return s("Host did not return workspace data.");return l};return{listProjects:async()=>{let c=await i({kind:"projects"});if(c.kind!=="projects")return s("Expected projects.");return c},getProjectIcon:async(c)=>{t(c);let l=await e({...n,type:"project-icon",id:o(),payload:{projectId:c}});if(!Qn(l))return s("Host did not return a project icon.");return l},listWorktrees:async(c)=>{let l=await i({kind:"worktrees",projectId:c});if(l.kind!=="worktrees")return s("Expected worktrees.");return l},listSessions:async(c)=>{let l=await i({kind:"sessions",projectId:c});if(l.kind!=="sessions")return s("Expected sessions.");return l}}};var er=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),zr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class h extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var tr=()=>Promise.reject(new h("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Pt=()=>Promise.reject(new h("BAD_PATH",`File path must be 1 to ${It} characters without NUL or backslash.`)),Dt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new h("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},A=(e)=>(e.value+=1,`oc-${e.value}`),No=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new h("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let t=e.acceptSource??((r)=>r===o.parent),s=e.requestTimeoutMs??To,n=new Set,i=new Set,c=new Set,l=new Set,E=new Set,_=new Set,f=new Set,C=new Set,y=new Set,g=new Set,b=new Set,O=new Set,k=[],Q=null,U=null,I=new Set,L=new Set,F=null,J=null,q=!1,Z=new Map,ae=new Map,ee=new Map,G=!1,p={value:0},u=null,ie=null,Oe=!1,Re=!1,ft=null,se=null,ht=(r)=>{if(!r)return null;return{sessionId:r.id,phase:r.busy?"started":"completed"}},ne=(r)=>{o.parent.postMessage(r,"*")},tt=()=>{if(G||o.parent===o||O.size===0||u?.features?.lateGenerateResults!==!0)return;ne({channel:x,v,type:"generate-late-listen"})},w=(r,a)=>{for(let T of r)try{T(a)}catch(S){console.error(S)}},Le=(r)=>{if(!(r instanceof MessageEvent))return;if(!t(r.source))return;let a=Io(r.data);if(!a)return;if(a.type==="workspace"){let S=ae.get(a.payload.subscriptionId);if(S)w([S],a.payload.snapshot);return}if(a.type==="shells"){let S=ee.get(a.payload.subscriptionId);if(S)w([S],a.payload.snapshot);return}if(a.type==="microphone-audio"){se?.queue.push(a.payload.samples);return}if(a.type==="microphone-ended"){let S=se;if(!S)return;se=null,S.release(),w(S.endedListeners,a.payload.reason);return}if(a.type==="ready"){if(u=a.payload,ie=ht(a.payload.session),w(n,a.payload),w(i,a.payload.directory),w(c,a.payload.session),ie)w(l,ie);if(w(E,a.payload.connection),w(_,a.payload.settings),w(f,a.payload.item),a.payload.block)w(C,a.payload.block);tt();return}if(a.type==="service-event"){w(y,a.payload);return}if(a.type==="generate-late"){if(O.size===0)k.push(a.payload);else w(O,a.payload);return}if(a.type==="directory"){if(u)u={...u,directory:a.payload.directory};w(i,a.payload.directory);return}if(a.type==="session"){if(u)u={...u,session:a.payload.session};if(!a.payload.session)ie=null;else if(ie?.sessionId!==a.payload.session.id)ie=ht(a.payload.session);w(c,a.payload.session);return}if(a.type==="session-lifecycle"){ie=a.payload,w(l,a.payload);return}if(a.type==="connection"){if(u)u={...u,connection:a.payload.connection};w(E,a.payload.connection);return}if(a.type==="settings"){if(u)u={...u,settings:a.payload.settings};w(_,a.payload.settings);return}if(a.type==="item"){if(u)u={...u,item:a.payload.item};w(f,a.payload.item);let S=r.ports[0];S?.postMessage(null),S?.close();return}if(a.type==="status-control-event"){w(g,a.payload);return}if(a.type==="popover-closed"){w(b,a.payload);return}if(a.type==="action"){let S=(D)=>{if(!G)ne({channel:x,v,type:"action-result",id:a.id,payload:D})},P=U;if(!P){S({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>P(a.payload)).then(()=>S({ok:!0}),(D)=>{let V=(D instanceof Error?D.message:String(D)).trim();S({ok:!1,error:(V||"Action failed.").slice(0,ot)})});return}if(a.type==="file-open"){let S=a.payload;if(J&&vn(J,S))return;J=S,w(I,a.payload);return}if(a.type==="file-saved"){w(L,a.payload.version);return}if(a.type==="file-snapshot"){let S=(V)=>{if(!G)ne({channel:x,v,type:"file-snapshot-result",id:a.id,payload:V})},P=(V)=>S({error:(V.trim()||"Could not read the edited file.").slice(0,ot)}),D=F;if(!D){P("This extension does not edit files.");return}Promise.resolve().then(()=>D(a.payload.purpose)).then((V)=>{if(co(V)>yt){P(`The file is over ${yt} ${"bytes"in V?"bytes":"characters"}.`);return}if(V.version.length>xt){P(`The snapshot version is over ${xt} characters.`);return}S({snapshot:"bytes"in V?{bytes:V.bytes,version:V.version}:{content:V.content,version:V.version}})},(V)=>P(V instanceof Error?V.message:String(V)));return}if(a.type==="resolve"){let S=(D)=>{ne({channel:x,v,type:"resolve-result",id:a.id,payload:D})},P=Q;if(!P){S({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>P(a.payload)).then((D)=>S({item:D?Pe(D):null}),(D)=>{let V=(D instanceof Error?D.message:String(D)).trim();S({error:(V||"Command failed.").slice(0,ot)})});return}let T=Z.get(a.id);if(!T)return;if(clearTimeout(T.timer),Z.delete(a.id),a.ok){T.resolve(a.payload);return}T.reject(new h(a.code,a.error))};o.addEventListener("message",Le),ne({channel:x,v,type:"hello"});let Y=(r,a=s)=>{if(G||o.parent===o)return Promise.reject(new h("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((T,S)=>{let P=setTimeout(()=>{Z.delete(r.id),S(new h("HOST_TIMEOUT","Host did not answer in time."))},a);Z.set(r.id,{resolve:T,reject:S,timer:P}),ne(r)})},H=(r)=>Y(r).then(()=>{return}),X={channel:x,v},Be=(r)=>{if(!G&&o.parent!==o)ne(r)},m=()=>Be({...X,type:"file-save"}),re=()=>{if(!G&&o.parent!==o)ne({...X,type:"microphone-close",id:A(p)})},Cr=async()=>{if(se)throw new h("HOST_REJECTED","The microphone is already open in this frame.");if(u?.features?.microphone!==!0)throw new h("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let r=globalThis.AudioContext;if(typeof r!=="function")throw new h("UNSUPPORTED","This frame has no Web Audio.");let a=new r;if(a.sampleRate<ro||a.sampleRate>so)throw a.close().catch(()=>{return}),new h("UNSUPPORTED",`Audio at ${a.sampleRate} Hz is not supported.`);let T=a.state==="suspended"?a.resume().catch(()=>{return}):void 0,S=hn(Math.round(a.sampleRate/4)),P=a.createScriptProcessor(1024,1,1);P.onaudioprocess=(me)=>S.pull(me.outputBuffer.getChannelData(0));let D=a.createMediaStreamDestination();P.connect(D);let V=new Set,Fe={queue:S,endedListeners:V,release:()=>{P.onaudioprocess=null,P.disconnect(),S.clear();for(let me of D.stream.getTracks())me.stop();a.close().catch(()=>{return})}};se=Fe;try{let me=await Y({...X,type:"microphone-open",id:A(p),payload:{sampleRate:a.sampleRate}},ao);if(!me||!("opened"in me)||me.opened!==!0)throw new h("HOST_REJECTED","Host did not open the microphone.");if(await T,se!==Fe)throw new h("DISCONNECTED","The microphone closed while it was opening.")}catch(me){if(se===Fe)se=null;throw Fe.release(),re(),me}return{stream:D.stream,close:()=>{if(se!==Fe)return;se=null,Fe.release(),re()},onEnded:(me)=>(V.add(me),()=>{V.delete(me)})}},un=(r)=>{if(!er(r)||!zr(r))return;r.preventDefault(),m()},En=(r)=>{if(!er(r)||r.key!=="Escape"||u?.surface!=="popover"||!u.popover)return;r.preventDefault(),Tn(u.popover.id,"escape").catch(()=>{return})},bt=()=>{let r=u?.surface==="popover"?u.popover:void 0;if(!r)return;let a=Oe||Re;if(ft===a)return;ft=a,fn(r.id,a).catch(()=>{return})},gt=()=>{if(u?.surface!=="popover"||Oe)return;Oe=!0,bt()},_n=(r)=>{if(u?.surface!=="popover"||r.relatedTarget!==null||!Oe)return;Oe=!1,bt()},mn=()=>{if(u?.surface!=="popover"||Re)return;Re=!0,bt()},Sn=()=>{if(u?.surface!=="popover"||!Re)return;Re=!1,bt()},be=(r,a=1024)=>{if(!r.trim()||r.length>a)throw new h("HOST_REJECTED",`Identity must contain 1 to ${a} characters.`)},Zt=async(r,a)=>{if(r.kind!=="projects")be(r.projectId);let T=A(p);ae.set(T,a);try{await H({...X,type:"workspace-subscribe",id:A(p),payload:{subscriptionId:T,query:r}})}catch(S){if(ae.delete(T),!G)ne({...X,type:"workspace-unsubscribe",id:A(p),payload:{subscriptionId:T}});throw S}return()=>{if(!ae.delete(T)||G)return;ne({...X,type:"workspace-unsubscribe",id:A(p),payload:{subscriptionId:T}})}},Ir=async(r,a)=>{if(r.kind==="session")be(r.sessionId);if(r.kind==="project")be(r.projectId);let T=A(p);ee.set(T,a);try{await H({...X,type:"shells-subscribe",id:A(p),payload:{subscriptionId:T,scope:r}})}catch(S){if(ee.delete(T),!G)ne({...X,type:"shells-unsubscribe",id:A(p),payload:{subscriptionId:T}});throw S}return()=>{if(!ee.delete(T)||G)return;ne({...X,type:"shells-unsubscribe",id:A(p),payload:{subscriptionId:T}})}},At=async(r)=>{if("key"in r&&(r.key.length===0||r.key.length>oo))throw new h("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!We(r.value))throw new h("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>no)throw new h("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&u?.features?.deviceStorage!==!0)throw new h("UNSUPPORTED","This host does not support device storage.");let a=await Y({...X,type:"storage",id:A(p),payload:r});if(!a||!("storage"in a)||a.op!==r.op)throw new h("HOST_REJECTED","Host did not return storage data.");return a},Tn=(r,a)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===r)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):H({...X,type:"popover-close",id:A(p),payload:a?{id:r,reason:a}:{id:r}}),fn=(r,a)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===r)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):H({...X,type:"popover-anchor",id:A(p),payload:{id:r,active:a}});return o.addEventListener("keydown",En,!0),o.addEventListener("pointerover",gt),o.addEventListener("pointermove",gt),o.addEventListener("pointerout",_n),o.addEventListener("focus",mn),o.addEventListener("blur",Sn),{onAction:(r)=>(U=r,()=>{if(U===r)U=null}),...Zn(Y,()=>A(p),be,(r)=>Promise.reject(new h("HOST_REJECTED",r))),onProjects:(r)=>Zt({kind:"projects"},(a)=>{if(a.kind==="projects")r(a)}),onWorktrees:(r,a)=>Zt({kind:"worktrees",projectId:r},(T)=>{if(T.kind==="worktrees")a(T)}),onSessions:(r,a)=>Zt({kind:"sessions",projectId:r},(T)=>{if(T.kind==="sessions")a(T)}),onRunningShells:(r,a)=>Ir(r,a),readShellOutput:async(r,a)=>{be(r,Ot);let T=a?.cursor;if(T!==void 0&&(!Number.isInteger(T)||T<0))throw new h("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let S=a?.tailBytes;if(S!==void 0&&(!Number.isInteger(S)||S<1||S>Rt))throw new h("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Rt}.`);let D=await Y({...X,type:"shell-output",id:A(p),payload:{shellId:r,cursor:T,tailBytes:S}});if(!D||typeof D.output!=="string"||!Number.isFinite(D.cursor))throw new h("HOST_REJECTED","Host did not return shell output.");return D},stopShell:async(r)=>{if(be(r,Ot),(await Y({...X,type:"shell-stop",id:A(p),payload:{shellId:r}}))?.stopped!==!0)throw new h("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(r,a)=>{be(r),await H({...X,type:"open-session",id:A(p),payload:{sessionId:r,messageId:a?.messageId}})},storage:{get:async(r,a)=>{let T=Dt(a),S={op:"get",key:r};if(T)S.scope=T;let P=await At(S);return P.op==="get"&&P.found?P.value:void 0},set:async(r,a,T)=>{let S=Dt(T),P={op:"set",key:r,value:a};if(S)P.scope=S;await At(P)},delete:async(r,a)=>{let T=Dt(a),S={op:"delete",key:r};if(T)S.scope=T;await At(S)},keys:async(r)=>{let a=Dt(r),T={op:"keys"};if(a)T.scope=a;let S=await At(T);if(S.op!=="keys")throw new h("HOST_REJECTED","Expected storage keys.");return S.keys}},onReady:(r)=>{if(n.add(r),u)r(u);return()=>{n.delete(r)}},onDirectory:(r)=>{if(i.add(r),u)r(u.directory);return()=>{i.delete(r)}},onSession:(r)=>{if(c.add(r),u)r(u.session);return()=>{c.delete(r)}},onSessionLifecycle:(r)=>{if(l.add(r),ie)r(ie);return()=>{l.delete(r)}},onConnection:(r)=>{if(E.add(r),u)r(u.connection);return()=>{E.delete(r)}},onSettings:(r)=>{if(_.add(r),u)r(u.settings);return()=>{_.delete(r)}},onItem:(r)=>{if(f.add(r),u)r(u.item);return()=>{f.delete(r)}},onBlock:(r)=>{if(C.add(r),u?.block)r(u.block);return()=>{C.delete(r)}},onServiceEvent:(r)=>(y.add(r),()=>{y.delete(r)}),onStatusControl:(r)=>(g.add(r),()=>{g.delete(r)}),onPopoverClosed:(r)=>(b.add(r),()=>{b.delete(r)}),setStatusControls:(r)=>{if(u?.features?.statusControls!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support status controls."));if(!Rn(r))return Promise.reject(new h("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return H({...X,type:"status-controls",id:A(p),payload:{controls:r}})},openPopover:(r)=>{if(u?.features?.popovers!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support popovers."));if(!po(r))return Promise.reject(new h("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return H({...X,type:"popover-open",id:A(p),payload:r})},closePopover:Tn,setPopoverAnchorActive:fn,onResolve:(r)=>(Q=r,()=>{if(Q===r)Q=null}),toast:(r)=>{let a=r.message.trim();if(!a||a.length>vt)return Promise.reject(new h("HOST_REJECTED",`Toast message must contain 1 to ${vt} characters.`));if(r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>kt))return Promise.reject(new h("HOST_REJECTED",`Toast copy text must contain 1 to ${kt} characters.`));return H({channel:x,v,type:"toast",id:A(p),payload:{...r,message:a}})},openUrl:(r)=>H({channel:x,v,type:"open-url",id:A(p),payload:{url:r}}),...Un(H,()=>A(p),(r)=>Promise.reject(new h("HOST_REJECTED",r))),answerBlock:(r)=>H({channel:x,v,type:"block-answer",id:A(p),payload:{text:r.trim().slice(0,_o)}}),writeClipboard:(r)=>H({channel:x,v,type:"clipboard-write",id:A(p),payload:{text:r}}),compose:(r)=>H({channel:x,v,type:"compose",id:A(p),payload:r}),attach:(r)=>H({channel:x,v,type:"attach",id:A(p),payload:Pe(r)}),startSession:async(r)=>{if(r.projectId!==void 0)be(r.projectId);let a=r.worktree;if(a&&a!==!0)if(a.kind==="existing")be(a.directory);else{if(a.name!==void 0)be(a.name,200);if(a.baseBranch!==void 0)be(a.baseBranch,200)}let T=await Y({channel:x,v,type:"start-session",id:A(p),payload:bo(r)},e.requestTimeoutMs??180000);if(!mo(T))throw new h("HOST_REJECTED","Host did not return a session.");return T},prompt:(r)=>Y({channel:x,v,type:"prompt",id:A(p),payload:go(r)}).then((a)=>{if(!So(a))throw new h("HOST_REJECTED","Host did not return a prompt result.");return a}),...Yn(H,()=>A(p),(r,a)=>Promise.reject(new h(r,a)),()=>u?.features?.sessionLinks===!0),close:()=>H({channel:x,v,type:"close",id:A(p)}),oauthStart:()=>H({channel:x,v,type:"oauth-start",id:A(p)}),oauthDisconnect:()=>H({channel:x,v,type:"oauth-disconnect",id:A(p)}),request:(r)=>(wt(r.path)?Y({channel:x,v,type:"request",id:A(p),payload:r}):tr()).then((a)=>{if(!Lt(a))throw new h("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:(r)=>(wt(r.path)?Y({channel:x,v,type:"service-request",id:A(p),payload:r}):tr()).then((a)=>{if(!Lt(a))throw new h("HOST_REJECTED","Host service request result was empty.");return a}),serviceStatus:()=>Y({channel:x,v,type:"service-status",id:A(p)}).then((r)=>{if(!Ro(r))throw new h("HOST_REJECTED","Host did not return service status.");return r}),readFile:(r)=>(Ke(r)?Y({channel:x,v,type:"file-read",id:A(p),payload:{path:r}}):Pt()).then((a)=>{if(!yo(a))throw new h("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(r,a)=>{if(!Ke(r))return Pt();if(a.length>Nt)return Promise.reject(new h("FILE_TOO_LARGE",`Content is over ${Nt} characters.`));return Y({channel:x,v,type:"file-write",id:A(p),payload:{path:r,content:a}}).then((T)=>{if(!xo(T))throw new h("HOST_REJECTED","Host did not confirm the write.");return T})},listDir:(r)=>(Ke(r)?Y({channel:x,v,type:"file-list",id:A(p),payload:{path:r}}):Pt()).then((a)=>{if(!vo(a))throw new h("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(r)=>(Ke(r)?Y({channel:x,v,type:"file-stat",id:A(p),payload:{path:r}}):Pt()).then((a)=>{if(!ko(a))throw new h("HOST_REJECTED","Host did not return file status.");return a}),generate:(r)=>{let a=r.prompt.trim(),T=r.system?.trim();if(a.length===0||a.length>Mt)return Promise.reject(new h("HOST_REJECTED",`Prompt must be 1 to ${Mt} characters.`));if(T!==void 0&&(T.length===0||T.length>Ut))return Promise.reject(new h("HOST_REJECTED",`System prompt must be 1 to ${Ut} characters.`));let S=r.maxOutputTokens===void 0?void 0:Math.min(fo,Math.max(1,Math.floor(r.maxOutputTokens)));if(S!==void 0&&!Number.isFinite(S))return Promise.reject(new h("HOST_REJECTED","maxOutputTokens must be a number."));let P={prompt:a};if(T!==void 0)P.system=T;if(S!==void 0)P.maxOutputTokens=S;return Y({channel:x,v,type:"generate",id:A(p),payload:P},e.requestTimeoutMs??ho).then((D)=>{if(!Co(D))throw new h("HOST_REJECTED","Host did not return generated text.");return D})},onLateGenerateResult:(r)=>{O.add(r);for(let a of k.splice(0))w([r],a);return tt(),()=>{O.delete(r)}},openMicrophone:Cr,setBadge:(r)=>H({channel:x,v,type:"badge",id:A(p),payload:{count:Ao(r)}}),setHeight:(r)=>H({channel:x,v,type:"resize",id:A(p),payload:{height:Oo(r)}}),onFileOpen:(r)=>{if(I.add(r),!q)q=!0,o.addEventListener("keydown",un,!0);if(J)r(J);return()=>{I.delete(r)}},onFileSnapshot:(r)=>(F=r,()=>{if(F===r)F=null}),onFileSaved:(r)=>(L.add(r),()=>{L.delete(r)}),reportFileChange:(r)=>Be({...X,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:m,reportFileUnsupported:()=>Be({...X,type:"file-unsupported"}),dispose:()=>{for(let r of ae.keys())ne({...X,type:"workspace-unsubscribe",id:A(p),payload:{subscriptionId:r}});ae.clear();for(let r of ee.keys())ne({...X,type:"shells-unsubscribe",id:A(p),payload:{subscriptionId:r}});if(ee.clear(),se)re(),se.release(),se=null;if(G=!0,Q=null,U=null,F=null,I.clear(),L.clear(),q)o.removeEventListener("keydown",un,!0);o.removeEventListener("message",Le),o.removeEventListener("keydown",En,!0),o.removeEventListener("pointerover",gt),o.removeEventListener("pointermove",gt),o.removeEventListener("pointerout",_n),o.removeEventListener("focus",mn),o.removeEventListener("blur",Sn);for(let r of Z.values())clearTimeout(r.timer),r.reject(new h("HOST_UNAVAILABLE","Host client was disposed."));Z.clear(),n.clear(),i.clear(),c.clear(),l.clear(),E.clear(),_.clear(),f.clear(),C.clear(),y.clear(),g.clear(),b.clear(),O.clear(),k.length=0}}};var or=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ea=new Set(or);var nr=["none","agent","user"];var oa=new Set(nr);var jr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Jr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],rr=(e,o)=>{o.style.colorScheme=e.mode;for(let[t,s]of jr)o.style.setProperty(t,e.tokens[s]);for(let[t,s,n]of Jr){let i=e.tokens[n]??"";o.style.setProperty(t,i),o.style.setProperty(s,i)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Mo=(e,o)=>{if(rr(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var qr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},B=(e,o)=>`var(--${e}, var(--oc-${qr[e]}, ${o}))`,xe=B("surface-background","transparent"),Ht=B("surface-elevated","transparent"),ze=B("surface-elevated-foreground","inherit"),Ee=B("surface-foreground","inherit"),W=B("surface-muted-foreground","gray"),Yr=B("surface-muted","transparent"),De=B("interactive-border","currentColor"),de=B("interactive-hover","transparent"),Ge=B("interactive-active","transparent"),Uo=B("interactive-selection","transparent"),wo=B("interactive-selection-foreground","inherit"),ye=B("primary","currentColor"),Lo=B("primary-text","inherit"),Po=B("error-text","inherit"),Qr=B("font-sans","inherit"),Do=B("font-mono","monospace"),cr=B("radius","9px"),Go=`calc(${cr} - 2px)`,sr=`calc(${cr} - 4px)`,K=(e,o,t="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${t})`,ar=`background-image: linear-gradient(${de}, ${de});`,Ho=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,$o="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",ir="box-shadow: var(--oc-sdk-lit);",Xo=`inset 0 0.5px 0 0 ${K(Ee,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Zr=`
:root {
  --oc-sdk-edge: ${K(Ee,16)};
  --oc-sdk-field-bg: ${Ht};
  --oc-sdk-raised-bg: ${xe};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${K(Ee,14)};
  --oc-sdk-field-bg: ${K(xe,50,Ht)};
  --oc-sdk-raised-bg: ${Ht};
  --oc-sdk-field-lift: ${Xo};
  --oc-sdk-raised-lift: ${Xo};
  --oc-sdk-lit: ${Xo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Gt=(e)=>{let o=B(`status-${e}`,"currentColor");return`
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
`,$t=`${Zr}
.oc-sdk { color: ${Ee}; font-family: ${Qr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${ar} }
.oc-sdk-mono { font-family: ${Do}; }
.oc-sdk-muted { color: ${W}; }
${Gt("success")}${Gt("warning")}${Gt("error")}${Gt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ye}; --oc-sdk-tone-text: ${Lo}; }

.oc-sdk-btn { border-radius: ${Go}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${sr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Lo}; background: ${K(ye,10,xe)}; border-color: ${K(ye,12)}; ${ir} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${K(ye,16,xe)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${K(ye,22,xe)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Yr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ge}, ${Ge}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${ze}; ${$o} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ge}, ${Ge}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${de}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ge}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${B("status-error","red")}; color: ${Po}; background: ${K("var(--oc-sdk-tone)",7,xe)}; border-color: ${K("var(--oc-sdk-tone)",12)}; ${ir} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${K("var(--oc-sdk-tone)",9,xe)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${K("var(--oc-sdk-tone)",11,xe)}; box-shadow: none; }

.oc-sdk-field-note { color: ${W}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Po}; }
.oc-sdk-input { border-radius: ${Go}; background: var(--oc-sdk-field-bg); color: ${ze}; ${Ho("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${W}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Ho(K(Ee,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Ho(B("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Do}; }

.oc-sdk-search-icon { color: ${W}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ye}; }
.oc-sdk-search-clear { border-radius: ${sr}; color: ${W}; }
.oc-sdk-search-clear:hover { background: ${de}; color: ${Ee}; }

.oc-sdk-trigger { border-radius: ${Go}; background: var(--oc-sdk-raised-bg); color: ${ze}; ${$o} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ge}, ${Ge}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${W}; }
.oc-sdk-trigger-chevron { color: ${W}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${ze}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Ht}; background-clip: padding-box; color: ${ze}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${de}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Uo}; color: ${wo}; }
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
.oc-sdk-tab[aria-selected="true"] { color: ${wo}; background: ${Uo}; border-color: ${De}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${ze}; background: var(--oc-sdk-raised-bg); ${$o} }
.oc-sdk-tab-count { color: ${W}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${K(Ee,6)}; color: ${W}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${K("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${de}; }
.oc-sdk-row[aria-selected="true"] { background: ${Uo}; color: ${wo}; }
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

.oc-sdk-text a { color: ${Lo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${K(De,60)}; }
`,z=`
${eo}
${es}
${$t}`;var lr="oc-sdk-ui-style",He=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},j=(e)=>{let o=document.getElementById(lr);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}to(document);let t=document.createElement("style");t.id=lr,t.textContent=e,document.head.appendChild(t)},R=(e,o)=>{let t=document.createElement(e);if(o)t.className=o;return t},Se=(e)=>{let o=R("button",e);return o.type="button",o},te=(e,o)=>{let t=o??"";if(e.textContent!==t)e.textContent=t},ge=(e,o,t)=>{if(t===void 0||t===null||t==="")e.removeAttribute(o);else if(e.getAttribute(o)!==t)e.setAttribute(o,t)},dr=(e,o)=>{let t=(s)=>{if(s.target instanceof Node&&e.contains(s.target))return;o()};return document.addEventListener("pointerdown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0)}};var ts=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ce=(e,o)=>{j(z);let t=o,s=Se("oc-sdk oc-sdk-btn"),n=ts(),i=document.createElement("span");s.append(i),e.append(s);let c=()=>{if(s.dataset.variant=t.variant??"default",s.dataset.size=t.size??"default",s.disabled=Boolean(t.disabled)||Boolean(t.loading),s.dataset.loading=t.loading?"true":"false",s.setAttribute("aria-busy",t.loading?"true":"false"),t.loading&&n.parentNode!==s)s.prepend(n);else if(!t.loading&&n.parentNode===s)n.remove();te(i,t.label)},l=()=>{if(t.disabled||t.loading)return;t.onClick()};return s.addEventListener("click",l),c(),{update:(E)=>{t={...t,...E},c()},dispose:()=>{s.removeEventListener("click",l),s.remove()}}};var Vo=(e,o)=>{j(z);let t=o,s=R("label","oc-sdk oc-sdk-field"),n=R("span","oc-sdk-field-label"),i=t.multiline?R("textarea","oc-sdk-input"):R("input","oc-sdk-input"),c=R("span","oc-sdk-field-note");s.append(n,i,c),e.append(s);let l=()=>{if(te(n,t.label),n.hidden=!t.label,i instanceof HTMLInputElement)i.type=t.password?"password":"text";else i.rows=t.rows??3;if(i.value!==t.value)i.value=t.value;i.disabled=Boolean(t.disabled),ge(i,"placeholder",t.placeholder),i.dataset.mono=t.mono?"true":"false";let _=Boolean(t.error);s.dataset.invalid=_?"true":"false",i.setAttribute("aria-invalid",_?"true":"false");let f=t.error??t.helper??"";te(c,f),c.hidden=f===""},E=()=>{t.onChange(i.value)};return i.addEventListener("input",E),l(),{update:(_)=>{t={...t,..._},l()},dispose:()=>{i.removeEventListener("input",E),s.remove()}}};var pr="http://www.w3.org/2000/svg",os={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},ve=(e,o,t)=>{let s=document.createElementNS(pr,"svg");if(s.setAttribute("viewBox","0 0 24 24"),s.setAttribute("width",String(o)),s.setAttribute("height",String(o)),s.style.width=d(o),s.style.height=d(o),s.setAttribute("aria-hidden","true"),s.setAttribute("fill","currentColor"),t)s.setAttribute("class",t);let n=document.createElementNS(pr,"path");return n.setAttribute("d",os[e]),s.append(n),s};var je=(e,o)=>{j(z);let t=o,s=R("div","oc-sdk oc-sdk-search"),n=R("input","oc-sdk-input");n.type="text",n.spellcheck=!1,n.autocomplete="off",n.setAttribute("role","searchbox");let i=Se("oc-sdk-search-clear");i.append(ve("close",14)),i.tabIndex=-1,s.append(ve("search",16,"oc-sdk-search-icon"),n,i),e.append(s);let c=()=>{let f=t.placeholder??"Search";if(ge(n,"placeholder",f),n.setAttribute("aria-label",t.label??f),i.setAttribute("aria-label","Clear search"),n.value!==t.value)n.value=t.value;s.dataset.active=t.value.trim()===""?"false":"true"},l=()=>{if(t.value!=="")t.onChange("");n.focus()},E=()=>{t.onChange(n.value)},_=(f)=>{if(f.key==="Escape"&&n.value!=="")f.preventDefault(),l()};if(n.addEventListener("input",E),n.addEventListener("keydown",_),i.addEventListener("click",l),c(),t.autofocus)n.focus();return{update:(f)=>{t={...t,...f},c()},dispose:()=>{n.removeEventListener("input",E),n.removeEventListener("keydown",_),i.removeEventListener("click",l),s.remove()}}};var Ce=(e,o="vertical")=>{let[t,s]=o==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];if(e.key===t||e.ctrlKey&&e.key.toLowerCase()==="n")return"next";if(e.key===s||e.ctrlKey&&e.key.toLowerCase()==="p")return"previous";if(e.key==="Home")return"first";if(e.key==="End")return"last";return null},$e=(e,o,t)=>{let s=e.filter((E)=>!E.disabled);if(s.length===0)return null;let n=s[0],i=s[s.length-1];if(t==="first"||!n||!i)return n?.id??null;if(t==="last")return i.id;let c=s.findIndex((E)=>E.id===o);if(c===-1)return t==="next"?n.id:i.id;return s[Math.min(s.length-1,Math.max(0,c+(t==="next"?1:-1)))]?.id??null};var ur=(e,o)=>`${e}-${o??""}`,Bo=(e,o,t,s)=>{let n=Se("oc-sdk-option");if(n.id=ur(e,t.id),n.setAttribute("role",o),n.tabIndex=-1,n.disabled=Boolean(t.disabled),o==="option")n.setAttribute("aria-selected",t.selected?"true":"false");n.dataset.destructive=t.destructive?"true":"false";let i=R("span","oc-sdk-option-label");if(i.textContent=t.label,n.append(i),t.hint){let c=R("span","oc-sdk-option-hint");c.textContent=t.hint,n.append(c)}if(o==="option"){n.dataset.mark="check";let c=R("span","oc-sdk-option-check");c.append(ve("check",14)),n.append(c)}return n.addEventListener("pointerenter",s.hover),n.addEventListener("click",s.pick),n},Fo=(e,o,t,s)=>{let n=ur(t,s);for(let i of Array.from(e.children))if(i instanceof HTMLElement&&i.classList.contains("oc-sdk-option"))i.dataset.active=i.id===n?"true":"false";ge(o,"aria-activedescendant",s?n:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var ns=(e,o)=>{let t=o.getBoundingClientRect();e.style.minWidth=`${Math.round(t.width)}px`,e.style.left=`${Math.round(t.left)}px`,e.style.top=`${Math.round(t.bottom+4)}px`;let s=e.offsetHeight,n=window.innerHeight-t.bottom-8;if(s>n&&t.top-8>n)e.style.top=`${Math.max(8,Math.round(t.top-4-s))}px`;let i=t.left+e.offsetWidth-window.innerWidth+8;if(i>0)e.style.left=`${Math.max(8,Math.round(t.left-i))}px`},Wo=(e,o,t,s)=>{e.append(t),ns(t,o);let n=dr(e,s),i=()=>{s()},c=(l)=>{if(l.target instanceof Node&&t.contains(l.target))return;s()};return window.addEventListener("resize",i),window.addEventListener("scroll",c,!0),()=>{n(),window.removeEventListener("resize",i),window.removeEventListener("scroll",c,!0),t.remove()}};var Er=(e,o)=>{let t=o.trim().toLowerCase();if(!t)return[...e];return e.filter((s)=>s.label.toLowerCase().includes(t)||s.id.toLowerCase().includes(t))},rs=0,Je=(e,o)=>{j(z);let t=o,s=`oc-sdk-select-${rs+=1}`,n=R("div","oc-sdk oc-sdk-select"),i=R("span","oc-sdk-field-label");i.id=`${s}-label`;let c=Se("oc-sdk-trigger");c.setAttribute("aria-haspopup","listbox"),c.setAttribute("aria-labelledby",i.id);let l=R("span","oc-sdk-trigger-value");c.append(l,ve("chevron",14,"oc-sdk-trigger-chevron")),n.append(i,c),e.append(n);let E="",_=null,f=null,C=R("div","oc-sdk oc-sdk-popup"),y=R("div","oc-sdk-popup-search"),g=R("input","oc-sdk-input");g.type="text",g.autocomplete="off",y.append(g);let b=R("div");b.setAttribute("role","listbox"),b.tabIndex=-1,C.append(b);let O=()=>Er(t.options,t.searchable?E:""),k=()=>t.searchable?g:b,Q=(p)=>{_=p,Fo(b,k(),s,p)},U=()=>{He(b);let p=O();if(p.length===0){let u=R("div","oc-sdk-popup-empty");u.textContent="No matches",b.append(u)}for(let u of p)b.append(Bo(s,"option",{...u,selected:u.id===t.value},{hover:()=>Q(u.id),pick:()=>F(u.id)}));Q(p.some((u)=>u.id===_)?_:p[0]?.id??null)},I=()=>{let p=f;f=null,p?.(),E="",g.value="",c.setAttribute("aria-expanded","false")},L=()=>{if(f||t.disabled)return;if(_=t.value,g.placeholder=t.searchPlaceholder??"Search",t.searchable)C.prepend(y);else y.remove();U(),f=Wo(n,c,C,I),c.setAttribute("aria-expanded","true"),k().focus()},F=(p)=>{if(I(),c.focus(),p!==t.value)t.onChange(p)},J=()=>{if(f)I();else L()},q=(p)=>{if(!f&&Ce(p))p.preventDefault(),L()},Z=(p)=>{let u=Ce(p);if(u)p.preventDefault(),Q($e(O(),_,u));else if(p.key==="Enter"){if(p.preventDefault(),_)F(_)}else if(p.key==="Escape")p.preventDefault(),I(),c.focus();else if(t.searchable&&p.target!==g&&p.key.length===1&&!p.ctrlKey&&!p.metaKey)g.focus()},ae=()=>{E=g.value,U()},ee=(p)=>{if(f&&!(p.relatedTarget instanceof Node&&n.contains(p.relatedTarget)))I()},G=()=>{te(i,t.label),i.hidden=!t.label;let p=t.options.find((u)=>u.id===t.value);if(te(l,p?.label??t.placeholder??"Select"),l.dataset.empty=p?"false":"true",c.disabled=Boolean(t.disabled),f)U()};return c.addEventListener("click",J),c.addEventListener("keydown",q),C.addEventListener("keydown",Z),g.addEventListener("input",ae),n.addEventListener("focusout",ee),G(),{update:(p)=>{t={...t,...p},G()},dispose:()=>{I(),c.removeEventListener("click",J),c.removeEventListener("keydown",q),C.removeEventListener("keydown",Z),g.removeEventListener("input",ae),n.removeEventListener("focusout",ee),n.remove()}}};var Ko=(e,o)=>{j(z);let t=o,s=R("div","oc-sdk oc-sdk-tabs");s.setAttribute("role","tablist"),e.append(s);let n=()=>{He(s),s.dataset.track=t.trackBackground?"true":"false";for(let c of t.items){let l=Se("oc-sdk-tab");l.setAttribute("role","tab");let E=c.id===t.activeId;l.setAttribute("aria-selected",E?"true":"false"),l.tabIndex=E?0:-1,l.dataset.id=c.id;let _=R("span");if(_.textContent=c.label,l.append(_),c.count!==void 0){let f=R("span","oc-sdk-tab-count");f.textContent=String(c.count),l.append(f)}l.addEventListener("click",()=>{if(c.id!==t.activeId)t.onChange(c.id)}),s.append(l)}},i=(c)=>{let l=Ce(c,"horizontal");if(!l)return;let E=$e(t.items,t.activeId,l);if(E&&E!==t.activeId){c.preventDefault(),t.onChange(E);let _=s.querySelector(`[data-id="${CSS.escape(E)}"]`);if(_ instanceof HTMLElement)_.focus()}};return s.addEventListener("keydown",i),n(),{update:(c)=>{t={...t,...c},n()},dispose:()=>{s.removeEventListener("keydown",i),s.remove()}}};var zo=(e,o)=>{ge(e,"data-tone",o&&o!=="neutral"?o:null)},jo=(e,o)=>{j(z);let t=o,s=R("span","oc-sdk oc-sdk-badge");e.append(s);let n=()=>{te(s,t.label),zo(s,t.tone)};return n(),{update:(i)=>{t={...t,...i},n()},dispose:()=>{s.remove()}}};var nt=(e,o)=>{j(z);let t=o,s=R("div","oc-sdk oc-sdk-empty"),n=R("h2","oc-sdk-empty-title"),i=R("p","oc-sdk-empty-body"),c=R("div","oc-sdk-empty-action");s.append(n,i,c),e.append(s);let l=null,E=()=>{if(te(n,t.title),te(i,t.body),i.hidden=!t.body,c.hidden=!t.action,!t.action){l?.dispose(),l=null;return}let _={label:t.action.label,onClick:t.action.onClick};if(l)l.update(_);else l=ce(c,{..._,variant:"outline",size:"sm"})};return E(),{update:(_)=>{t={...t,..._},E()},dispose:()=>{l?.dispose(),l=null,s.remove()}}};function _r(e,o=""){if(typeof e==="string")return e;if(typeof e==="number"||typeof e==="boolean"||typeof e==="bigint")return String(e);if(e===null||e===void 0)return o;return JSON.stringify(e)}function mr(e){let o=new Set(e);if(!o.has("default"))return"default";let t=2;while(o.has(`session-${t}`))t+=1;return`session-${t}`}var ss={pin:["M12 17v5","M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"],terminal:["M4 17l6-5-6-5","M12 19h8"],check:["M5 13l4 4L19 7"],plusSquare:["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z","M12 8v8","M8 12h8"],plus:["M12 5v14","M5 12h14"],close:["M18 6L6 18","M6 6l12 12"],arrowLeft:["M19 12H5","M12 19l-7-7 7-7"],arrowRight:["M5 12h14","M12 5l7 7-7 7"],reload:["M21 12a9 9 0 1 1-2.64-6.36","M21 3v6h-6"],activity:["M22 12h-4l-3 9L9 3l-3 9H2"],error:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M15 9l-6 6","M9 9l6 6"],warning:["M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z","M12 9v4","M12 17h.01"],crosshair:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M22 12h-4","M6 12H2","M12 6V2","M12 22v-4"],code:["M16 18l6-6-6-6","M8 6l-6 6 6 6"],listBox:["M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z","M7 9h6","M7 13h10","M7 17h7","M16 9l1.5 1.5L19 9"],externalLink:["M15 3h6v6","M10 14L21 3","M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"],keyboard:["M3 6h18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z","M6 10h.01","M10 10h.01","M14 10h.01","M18 10h.01","M8 14h8"],attach:["M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"],copy:["M9 9h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z","M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"],globe:["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M2 12h20","M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],chevronDown:["M6 9l6 6 6-6"],filter:["M22 3H2l8 9.46V19l4 2v-8.54L22 3z"]};function Te(e,o=14,t="ab-svg-icon"){let s=document.createElementNS("http://www.w3.org/2000/svg","svg");if(s.setAttribute("viewBox","0 0 24 24"),s.setAttribute("width",String(o)),s.setAttribute("height",String(o)),s.setAttribute("fill","none"),s.setAttribute("stroke","currentColor"),s.setAttribute("stroke-width","1.75"),s.setAttribute("stroke-linecap","round"),s.setAttribute("stroke-linejoin","round"),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false"),t)s.setAttribute("class",t);for(let n of ss[e]){let i=document.createElementNS("http://www.w3.org/2000/svg","path");i.setAttribute("d",n),s.appendChild(i)}return s}var fr=`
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
`;function Jo(e){let o=e.text.trim(),t=[];for(let s of e.argsPreview){let n=s.trim();if(!n)continue;let i=n;if(n.startsWith("{")&&n.endsWith("}"))try{let c=JSON.parse(n);if(typeof c.type==="string"){if(c.type==="string"&&typeof c.value==="string")i=c.value.trim();else if(typeof c.value==="number"||typeof c.value==="boolean")i=String(c.value);else if(c.type==="undefined")i="undefined";else if(typeof c.description==="string"&&c.description.trim())i=c.description.trim();else if(c.value!==void 0)i=JSON.stringify(c.value,null,2)}}catch{}if(!i)continue;if(i===o||o.includes(i))continue;if(!t.includes(i))t.push(i)}return t.length>0?`${e.text}
${t.join(`
`)}`:e.text}function rt(e){let o=e.trim();if(o.startsWith("{")&&o.endsWith("}")||o.startsWith("[")&&o.endsWith("]"))try{let t=JSON.parse(o);return{formatted:JSON.stringify(t,null,2),isJson:!0}}catch{return{formatted:e,isJson:!1}}return{formatted:e,isJson:!1}}function hr(e){try{let o=new URL(e),t=`${o.pathname||"/"}${o.search}${o.hash}`;return{origin:o.host,path:t}}catch{return{origin:"",path:e}}}function qo(e){try{return new Date(e).toLocaleTimeString(void 0,{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}function st(e,o,t="ab-redacted-tag"){if(!o.includes("[REDACTED]")){e.textContent=o;return}e.textContent="";let n=o.split("[REDACTED]");for(let i=0;i<n.length;i+=1){if(n[i])e.appendChild(document.createTextNode(n[i]));if(i<n.length-1){let c=document.createElement("span");c.className=t,c.textContent="[REDACTED]",e.appendChild(c)}}}var Sr=new WeakMap,Tr="";function Yo(e,o,t,s){let n=Sr.get(e);if(n)clearTimeout(n);if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),e.offsetWidth,e.setAttribute(t?"data-copied":"data-failed","true"),o){let i=t?"Copied":"Copy failed";if(i===Tr)i+=" ";Tr=i,o.textContent="",requestAnimationFrame(()=>{o.textContent=i})}Sr.set(e,setTimeout(()=>{if(e.removeAttribute("data-copied"),e.removeAttribute("data-failed"),o)o.textContent="";s?.()},1800))}var as=`
${$t}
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
`,M=No(),is=document.querySelector("#root"),Rr=document.createElement("style");Rr.textContent=as;document.head.appendChild(Rr);var St=null,le="activity",zt="",qe="all",jt="",Xe="all",Qo="",Jt="",Zo="",pt="({ title: document.title, url: location.href })",Xt=!1,pe=null,_e=null,N={state:{sessions:[],activeSession:null,sessionPinned:!1,mode:"viewport",viewportPreset:"fit",customViewport:{width:1280,height:800},viewerScale:1,selectCompatibility:!1,harRecording:!1,lastHarPath:null,dashboardUrl:"http://localhost:4848",dashboardRunning:!1,controller:"none",viewGeneration:1,recentActivity:[],recentConsole:[]},activity:[],consoleEvents:[]},Ne=[],he=null,oe=null,en=!1,qt,tn,fe,yr,on,Ye,at,nn,rn,Vt,Qe,it,sn,an,Bt,Ze,Yt,xr,Ie,ke,ut,Et,ct,vr,Me,Ft,lt,_t,mt,dt,br,et,kr;async function Ue(e,o,t){let s=await M.serviceRequest({method:e,path:o,...t!==void 0?{body:JSON.stringify(t)}:{}}),n=s.body?JSON.parse(s.body):{};if(s.status>=400)throw Error(n.message||`Request ${o} failed (${s.status})`);return n}function ue(){return St??N.state.activeSession??N.state.sessions[0]?.session??null}function cn(e,o,t){M.writeClipboard(e).then(()=>(Yo(o,Ye,!0),M.toast({kind:"success",message:t}))).catch((s)=>{Yo(o,Ye,!1),M.toast({kind:"error",message:s instanceof Error?s.message:String(s)})})}function Ve(){let e=oe?oe.cookies.length+Object.keys(oe.localStorage).length+Object.keys(oe.sessionStorage).length:0;on.update({activeId:le,items:[{id:"activity",label:"Activity",count:N.activity.length},{id:"console",label:"Console",count:N.consoleEvents.length},{id:"network",label:"Network",...Ne.length?{count:Ne.length}:{}},{id:"storage",label:"Storage",...e?{count:e}:{}}]})}async function Wt(){try{let e=ue(),o=e?`?session=${encodeURIComponent(e)}`:"";if(N=await Ue("GET",`/api/observatory${o}`),!St&&N.state.activeSession)St=N.state.activeSession;if(le==="network")await Kt();else if(le==="storage")await ln();pn()}catch(e){await M.toast({kind:"error",message:e instanceof Error?e.message:String(e)})}}async function Kt(e=!1){let o=ue();if(!o){Ne=[],he=null,_e=null,Ae(),Ve();return}try{let t=new URLSearchParams({session:o});if(Jt)t.set("type",Jt);if(e)t.set("clear","1");if(Ne=(await Ue("GET",`/api/network?${t.toString()}`)).requests,e)he=null,_e=null;Ae(),Ve()}catch(t){M.toast({kind:"error",message:t instanceof Error?t.message:String(t)})}}async function gr(e){let o=ue();if(!o)return;_e=e,Ae();try{let t=new URLSearchParams({session:o,requestId:e}),s=await Ue("GET",`/api/network/detail?${t.toString()}`);if(_e===e)_e=null,he=s.detail,Ae()}catch(t){if(_e===e)_e=null,Ae();M.toast({kind:"error",message:t instanceof Error?t.message:String(t)})}}async function ln(){let e=ue();if(!e){oe=null,Qt(),Ve();return}try{oe=(await Ue("GET",`/api/storage?session=${encodeURIComponent(e)}`)).storage,Qt(),Ve()}catch(o){M.toast({kind:"error",message:o instanceof Error?o.message:String(o)})}}function Ar(){if(Xt||!ue())return;if(!pt.trim())return;Xt=!0,Yt.update({label:"Evaluating…",loading:!0,disabled:!0}),Ue("POST","/api/eval",{session:ue(),expression:pt}).then((e)=>{let o=rt(e.output);pe={ok:e.ok,text:o.formatted},we()}).catch((e)=>{let o=e instanceof Error?e.message:String(e);pe={ok:!1,text:o},we(),M.toast({kind:"error",message:o})}).finally(()=>{Xt=!1,Yt.update({label:"Evaluate JS",loading:!1,disabled:!ue()})})}function cs(){Ye=document.createElement("span"),Ye.className="ab-sr-only",Ye.setAttribute("role","status");let e=document.createElement("header");e.className="obs-header";let o=document.createElement("div");o.className="obs-title-stack";let t=document.createElement("div");t.className="obs-title-group";let s=document.createElement("h1");s.className="obs-title",s.textContent="Agent Browser Observatory";let n=document.createElement("span");tn=jo(n,{label:"Idle",tone:"neutral"}),t.append(s,n),fe=document.createElement("div"),fe.className="obs-session-context",fe.hidden=!0,o.append(t,fe);let i=document.createElement("div");i.className="obs-controls";let c=document.createElement("div");qt=Je(c,{value:"",options:[{id:"",label:"No active session"}],placeholder:"Select session",onChange:(m)=>{St=m||null,he=null,_e=null,qt.update({value:m}),Wt()}});let l=document.createElement("span"),E=!1,_=ce(l,{label:"New Session",variant:"outline",size:"sm",onClick:()=>{if(E)return;let m=mr(N.state.sessions.map((re)=>re.session));E=!0,_.update({label:"Launching…",loading:!0,disabled:!0}),Ue("POST","/api/session/create",{session:m,url:"https://example.com"}).then((re)=>(St=re.activeSession??m,Wt())).catch((re)=>{M.toast({kind:"error",message:re instanceof Error?re.message:String(re)})}).finally(()=>{E=!1,_.update({label:"New Session",loading:!1,disabled:!1})})}}),f=document.createElement("span");ce(f,{label:"Refresh",variant:"outline",size:"sm",onClick:()=>void Wt()});let C=document.createElement("span");yr=ce(C,{label:":4848 Dashboard",variant:"outline",size:"sm",onClick:()=>{Ue("POST","/api/dashboard/start",{}).then(async(m)=>{if(m.running)await M.openUrl(m.url);else await M.toast({kind:"error",message:m.error||"Failed to launch :4848 dashboard"})}).catch((m)=>{M.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),i.append(c,l,f,C),e.append(o,i);let y=document.createElement("div");y.className="obs-tabs-row",on=Ko(y,{items:[{id:"activity",label:"Activity",count:0},{id:"console",label:"Console",count:0},{id:"network",label:"Network"},{id:"storage",label:"Storage"}],activeId:le,trackBackground:!0,onChange:(m)=>{if(le=m,on.update({activeId:le}),Or(),le==="network")Kt();if(le==="storage")ln()}}),at=document.createElement("section"),at.className="obs-pane";let g=document.createElement("div");g.className="obs-toolbar";let b=document.createElement("div");b.className="obs-search-wrap",nn=je(b,{value:zt,placeholder:"Filter commands, @eN refs, URLs, or payloads…",onChange:(m)=>{zt=m,nn.update({value:m}),Tt()}});let O=document.createElement("div");rn=Je(O,{value:qe,options:[{id:"all",label:"All statuses"},{id:"ok",label:"Succeeded"},{id:"error",label:"Failed"},{id:"running",label:"Running"}],onChange:(m)=>{qe=m,rn.update({value:m}),Tt()}}),Vt=document.createElement("span"),Vt.className="obs-count-label",g.append(b,O,Vt),Qe=document.createElement("div"),Qe.className="obs-feed",at.append(g,Qe),it=document.createElement("section"),it.className="obs-pane";let k=document.createElement("div");k.className="obs-repl-box";let Q=document.createElement("div");Q.className="obs-repl-head";let U=document.createElement("h2");U.className="obs-section-title",U.append(Te("terminal",14),document.createTextNode("Live JavaScript REPL"));let I=document.createElement("span");I.className="obs-muted";let L=document.createElement("kbd");L.className="ab-kbd",L.textContent="⌘↵",I.append(L,document.createTextNode(" to evaluate in active tab")),Q.append(U,I);let F=document.createElement("div"),J=Vo(F,{value:pt,placeholder:"Enter JavaScript expression…",multiline:!0,rows:2,mono:!0,onChange:(m)=>{pt=m,J.update({value:m})}});F.querySelector("textarea")?.setAttribute("aria-label","JavaScript expression to evaluate in active tab"),F.addEventListener("keydown",(m)=>{if((m.metaKey||m.ctrlKey)&&m.key==="Enter")m.preventDefault(),Ar()});let q=document.createElement("div");q.className="obs-controls";let Z=document.createElement("span");Yt=ce(Z,{label:"Evaluate JS",variant:"default",size:"sm",onClick:()=>Ar()});let ae=document.createElement("span");xr=ce(ae,{label:"Attach Result",variant:"outline",size:"sm",disabled:!0,onClick:()=>{if(!pe)return;M.attach({providerId:"agent-browser",id:`repl-${Date.now()}`,title:`JS Eval (${ue()??"browser"})`,url:"http://localhost:4848",text:`### Browser JS Evaluation (\`${ue()??"default"}\`)
\`\`\`js
${pt}
\`\`\`
**Result**:
\`\`\`json
${pe.text}
\`\`\``}).then(()=>M.toast({kind:"success",message:"Attached REPL output to chat"})).catch((m)=>{M.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),Ie=document.createElement("button"),Ie.type="button",Ie.className="obs-action-btn obs-action-btn-ghost",Ie.textContent="Clear",Ie.hidden=!0,Ie.addEventListener("click",()=>{pe=null,we()}),q.append(Z,ae,Ie),ke=document.createElement("div"),ke.style.display="flex",ke.style.flexDirection="column",ke.style.gap="0.35rem",ke.hidden=!0;let ee=document.createElement("div");ee.className="obs-repl-out-head",ut=document.createElement("span"),ut.className="obs-pill";let G=document.createElement("button");G.type="button",G.className="obs-action-btn obs-action-btn-ghost",G.append(Te("copy",12),document.createTextNode("Copy")),G.addEventListener("click",()=>{if(!pe)return;cn(pe.text,G,"Copied REPL output")}),ee.append(ut,G),Et=document.createElement("pre"),Et.className="obs-pre",ke.append(ee,Et),k.append(Q,F,q,ke);let p=document.createElement("div");p.className="obs-toolbar";let u=document.createElement("div");u.className="obs-search-wrap",sn=je(u,{value:jt,placeholder:"Filter console output and page exceptions…",onChange:(m)=>{jt=m,sn.update({value:m}),we()}});let ie=document.createElement("div");an=Je(ie,{value:Xe,options:[{id:"all",label:"All levels"},{id:"error",label:"Errors & exceptions"},{id:"warn",label:"Warnings"},{id:"log",label:"Logs & info"}],onChange:(m)=>{Xe=m,an.update({value:m}),we()}}),Bt=document.createElement("span"),Bt.className="obs-count-label",p.append(u,ie,Bt),Ze=document.createElement("div"),Ze.className="obs-feed",it.append(k,p,Ze),ct=document.createElement("section"),ct.className="obs-pane";let Oe=document.createElement("div");Oe.className="obs-toolbar";let Re=document.createElement("div");Re.className="obs-search-wrap";let ft=je(Re,{value:Qo,placeholder:"Filter request URL or method…",onChange:(m)=>{Qo=m,ft.update({value:m}),Ae()}}),se=document.createElement("div"),ht=Je(se,{value:Jt,options:[{id:"",label:"All types"},{id:"xhr,fetch",label:"XHR / Fetch"},{id:"document",label:"Document"},{id:"script,stylesheet",label:"JS / CSS"}],onChange:(m)=>{Jt=m,ht.update({value:m}),Kt()}}),ne=document.createElement("span");ce(ne,{label:"Clear",variant:"outline",size:"sm",onClick:()=>void Kt(!0)});let tt=document.createElement("span");vr=ce(tt,{label:"Start HAR Capture",variant:"outline",size:"sm",onClick:()=>{Ue("POST","/api/har/toggle",{session:ue()}).then((m)=>{if(N={...N,state:m},Ae(),!m.harRecording&&m.lastHarPath)M.toast({kind:"success",message:`Saved HAR to ${m.lastHarPath}`})}).catch((m)=>{M.toast({kind:"error",message:m instanceof Error?m.message:String(m)})})}}),Ft=document.createElement("span"),Ft.className="obs-count-label",Oe.append(Re,se,ne,tt,Ft),Me=document.createElement("div"),Me.className="obs-har-banner",Me.hidden=!0,lt=document.createElement("div"),lt.className="obs-split";let w=document.createElement("div");w.className="obs-table-region",w.tabIndex=0,w.setAttribute("role","region"),w.setAttribute("aria-labelledby","obs-net-caption");let Le=document.createElement("table");Le.className="obs-table",Le.innerHTML=`
    <caption id="obs-net-caption">Captured browser network requests</caption>
    <thead>
      <tr>
        <th scope="col" class="obs-col-url">Request</th>
        <th scope="col" class="obs-col-method">Method</th>
        <th scope="col" class="obs-col-status">Status</th>
        <th scope="col" class="obs-col-type">Type</th>
      </tr>
    </thead>
  `,_t=document.createElement("tbody"),Le.appendChild(_t),w.appendChild(Le),mt=document.createElement("div"),lt.append(w,mt),ct.append(Oe,Me,lt),dt=document.createElement("section"),dt.className="obs-pane";let Y=document.createElement("div");Y.className="obs-toolbar";let H=document.createElement("div");H.className="obs-search-wrap",br=je(H,{value:Zo,placeholder:"Filter cookies, localStorage, or sessionStorage keys…",onChange:(m)=>{Zo=m,br.update({value:m}),Qt()}});let X=document.createElement("span");ce(X,{label:"Reload Storage",variant:"outline",size:"sm",onClick:()=>void ln()});let Be=document.createElement("span");kr=ce(Be,{label:"Attach Summary",variant:"outline",size:"sm",disabled:!0,onClick:()=>{if(!oe)return;let m=[`### Browser Storage Summary (\`${oe.session}\`)`,`- **Cookies**: ${oe.cookies.length} (${oe.cookies.map((re)=>re.name).join(", ")||"none"})`,`- **localStorage keys**: ${Object.keys(oe.localStorage).join(", ")||"none"}`,`- **sessionStorage keys**: ${Object.keys(oe.sessionStorage).join(", ")||"none"}`].join(`
`);M.attach({providerId:"agent-browser",id:`stor-${Date.now()}`,title:`Storage (${oe.session})`,url:"http://localhost:4848",text:m}).then(()=>M.toast({kind:"success",message:"Attached storage summary to chat"})).catch((re)=>{M.toast({kind:"error",message:re instanceof Error?re.message:String(re)})})}}),Y.append(H,X,Be),et=document.createElement("div"),et.className="obs-feed",dt.append(Y,et),is.append(Ye,e,y,at,it,ct,dt),document.addEventListener("keydown",(m)=>{if(m.key==="Escape"&&le==="network"&&he)he=null,_e=null,Ae()}),Or()}function Or(){at.hidden=le!=="activity",it.hidden=le!=="console",ct.hidden=le!=="network",dt.hidden=le!=="storage"}function pn(){if(!en)return;let e=ue(),o=N.state.sessions.find((t)=>t.session===e)??null;if(N.state.sessions.length===0)qt.update({value:"",options:[{id:"",label:"No active session"}],disabled:!0}),tn.update({label:"No sessions running",tone:"neutral"}),fe.hidden=!0;else if(qt.update({value:e??N.state.sessions[0].session,options:N.state.sessions.map((t)=>({id:t.session,label:t.session,hint:`${t.engine} · ${t.viewportWidth}×${t.viewportHeight}`})),disabled:!1}),tn.update({label:o?`${o.connected?"Live":"Idle"} · ${o.viewportWidth}×${o.viewportHeight}`:"Ready",tone:o?.connected?"success":"neutral"}),o&&(o.url||o.title)){fe.hidden=!1,fe.replaceChildren(),fe.appendChild(Te("globe",13));let t=document.createElement("span");if(t.className="obs-session-url",t.textContent=o.title?`${o.title} — ${o.url||"about:blank"}`:o.url,t.title=o.url||o.title,fe.appendChild(t),o.errorCount>0){let s=document.createElement("span");s.className="obs-pill",s.dataset.tone="error",s.textContent=`${o.errorCount} err`,fe.appendChild(s)}if(o.warningCount>0){let s=document.createElement("span");s.className="obs-pill",s.dataset.tone="warn",s.textContent=`${o.warningCount} warn`,fe.appendChild(s)}}else fe.hidden=!0;yr.update({label:N.state.dashboardRunning?":4848 (Live)":":4848 Dashboard",variant:N.state.dashboardRunning?"default":"outline"}),Yt.update({disabled:Xt||!e}),Ve(),Tt(),we(),Ae(),Qt()}function Tt(){Qe.replaceChildren();let e=zt.trim().toLowerCase(),o=N.activity.length,t=[...N.activity].reverse().filter((n)=>{if(qe!=="all"&&n.status!==qe)return!1;if(!e)return!0;return n.action.toLowerCase().includes(e)||JSON.stringify(n.params).toLowerCase().includes(e)||(n.dataPreview?.toLowerCase().includes(e)??!1)}),s=Boolean(e)||qe!=="all";if(Vt.textContent=s?`${t.length} of ${o}`:`${o} command${o===1?"":"s"}`,t.length===0){nt(Qe,{title:N.state.sessions.length===0?"No browser sessions active":s?"No commands match your filter":"No commands recorded yet",body:s?"Clear the search or status filter to view all recorded commands.":"Every agent-browser CLI or provider command streams here in real time with its @eN selector, duration, and return payload.",...s?{action:{label:"Clear filters",onClick:()=>{zt="",qe="all",nn.update({value:""}),rn.update({value:"all"}),Tt()}}}:{}});return}for(let n of t.slice(0,120)){let i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let l=document.createElement("div");l.className="obs-card-meta";let E=document.createElement("span");E.className="obs-pill",E.dataset.tone=n.status==="error"?"error":n.status==="ok"?"ok":"info",E.textContent=n.status==="running"?"RUN":n.status.toUpperCase();let _=document.createElement("strong");_.className="obs-mono",_.textContent=n.action;let f=_r(n.params.selector??n.params.url??n.params.key);if(l.append(E,_),f){let U=document.createElement("span");U.className="obs-target-preview",U.textContent=f,U.title=f,l.appendChild(U)}let C=document.createElement("div");C.className="obs-card-actions";let y=document.createElement("span");y.className="obs-muted obs-mono obs-tabular",y.textContent=n.durationMs!==null?`${n.durationMs}ms`:"running…";let g=document.createElement("span");g.className="obs-muted obs-mono obs-tabular",g.textContent=qo(n.finishedAt??n.startedAt);let b=document.createElement("button");b.type="button",b.className="obs-action-btn",b.append(Te("attach",12),document.createTextNode("Attach to Chat")),b.addEventListener("click",()=>{let U=[`### agent-browser Command (\`${n.session}\`)`,`- **Action**: \`${n.action}\``,`- **Params**: \`${JSON.stringify(n.params)}\``,`- **Status**: **${n.status.toUpperCase()}**${n.durationMs!==null?` (${n.durationMs}ms)`:""}`,...n.dataPreview?[`- **Payload**:
\`\`\`json
${n.dataPreview}
\`\`\``]:[]].join(`
`);M.attach({providerId:"agent-browser",id:`obs-act-${n.id}`,title:`${n.action} (${n.status})`,url:"http://localhost:4848",text:U}).then(()=>M.toast({kind:"success",message:`Attached ${n.action} to chat`})).catch((I)=>{M.toast({kind:"error",message:I instanceof Error?I.message:String(I)})})}),C.append(y,g,b),c.append(l,C),i.appendChild(c);let O=Object.keys(n.params).filter((U)=>U!=="action"&&U!=="id"),k=O.length>0,Q=Boolean(n.dataPreview);if(k||Q){let U=document.createElement("details");if(U.className="obs-details",n.status==="error")U.open=!0;let I=document.createElement("summary"),L=[];if(k)L.push(`Params (${O.slice(0,3).join(", ")}${O.length>3?"…":""})`);if(Q)L.push(n.status==="error"?"Error detail":"Result");I.append(document.createTextNode(L.join(" · ")),Te("chevronDown",13)),U.appendChild(I);let F=document.createElement("div");if(F.className="obs-details-body",F.style.display="flex",F.style.flexDirection="column",F.style.gap="0.4rem",k){let J=Object.fromEntries(O.map((Z)=>[Z,n.params[Z]])),q=document.createElement("pre");q.className="obs-pre",q.textContent=JSON.stringify(J,null,2),F.appendChild(q)}if(n.dataPreview){let J=document.createElement("pre");if(J.className="obs-pre",n.status==="error")J.dataset.tone="error";J.textContent=rt(n.dataPreview).formatted,F.appendChild(J)}U.appendChild(F),i.appendChild(U)}Qe.appendChild(i)}}function we(){if(xr.update({disabled:!pe}),Ie.hidden=!pe,pe)ke.hidden=!1,ut.dataset.tone=pe.ok?"ok":"error",ut.textContent=pe.ok?"RESULT":"ERROR",Et.dataset.tone=pe.ok?"":"error",Et.textContent=pe.text;else ke.hidden=!0;Ze.replaceChildren();let e=jt.trim().toLowerCase(),o=N.consoleEvents.length,t=[...N.consoleEvents].reverse().filter((n)=>{if(Xe==="error"&&n.level!=="error"&&n.kind!=="page_error")return!1;if(Xe==="warn"&&n.level!=="warn")return!1;if(Xe==="log"&&n.level!=="log"&&n.level!=="info"&&n.level!=="debug")return!1;if(!e)return!0;return Jo(n).toLowerCase().includes(e)}),s=Boolean(e)||Xe!=="all";if(Bt.textContent=s?`${t.length} of ${o}`:`${o} event${o===1?"":"s"}`,t.length===0){nt(Ze,{title:s?"No matching console entries":"Console is clean",body:s?"Clear the search query or level filter to view all captured console entries.":"Console messages and uncaught page exceptions stream here automatically.",...s?{action:{label:"Clear filters",onClick:()=>{jt="",Xe="all",sn.update({value:""}),an.update({value:"all"}),we()}}}:{}});return}for(let n of t.slice(0,120)){let i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let l=document.createElement("div");l.className="obs-card-meta";let E=document.createElement("span");E.className="obs-pill",E.dataset.tone=n.kind==="page_error"||n.level==="error"?"error":n.level==="warn"?"warn":n.level==="info"?"info":"",E.textContent=n.kind==="page_error"?"EXCEPTION":n.level.toUpperCase();let _=document.createElement("span");_.className="obs-muted obs-mono obs-tabular";let f=[];if(n.line!==null)f.push(`line ${n.line}${n.column!==null?`:${n.column}`:""}`);let C=qo(n.timestamp);if(C)f.push(C);_.textContent=f.join(" · "),l.append(E,_);let y=Jo(n),g=document.createElement("button");g.type="button",g.className="obs-action-btn",g.append(Te("attach",12),document.createTextNode("Attach to Chat")),g.addEventListener("click",()=>{M.attach({providerId:"agent-browser",id:`obs-con-${n.seq}`,title:`[${n.level.toUpperCase()}] ${n.text.slice(0,44)}`,url:"http://localhost:4848",text:`### Browser Console (${n.session})
\`\`\`text
${y}
\`\`\``}).then(()=>M.toast({kind:"success",message:"Attached console entry to chat"})).catch((O)=>{M.toast({kind:"error",message:O instanceof Error?O.message:String(O)})})}),c.append(l,g);let b=document.createElement("pre");if(b.className="obs-pre",n.kind==="page_error"||n.level==="error")b.dataset.tone="error-subtle";b.textContent=y,i.append(c,b),Ze.appendChild(i)}}function dn(e){if(Object.keys(e).length===0){let s=document.createElement("div");return s.className="obs-muted",s.textContent="None",s}let t=document.createElement("dl");t.className="obs-kv-grid";for(let[s,n]of Object.entries(e)){let i=document.createElement("dt");i.className="obs-kv-key",i.textContent=s;let c=document.createElement("dd");c.className="obs-kv-val",st(c,n),t.append(i,c)}return t}function Ae(){let e=Boolean(ue());if(vr.update({label:N.state.harRecording?"Stop HAR Capture":"Start HAR Capture",variant:N.state.harRecording?"destructive":"outline",disabled:!e}),N.state.harRecording){Me.hidden=!1,Me.replaceChildren();let n=document.createElement("span");n.style.display="inline-flex",n.style.alignItems="center",n.style.gap="0.45rem";let i=document.createElement("span");i.className="obs-har-dot",i.setAttribute("aria-hidden","true"),n.append(i,document.createTextNode("Recording HAR capture — click Stop HAR Capture to save the archive.")),Me.appendChild(n)}else Me.hidden=!0;_t.replaceChildren();let o=Qo.trim().toLowerCase(),t=[...Ne].reverse().filter((n)=>{if(!o)return!0;return n.url.toLowerCase().includes(o)||n.method.toLowerCase().includes(o)||n.resourceType.toLowerCase().includes(o)});if(Ft.textContent=o?`${t.length} of ${Ne.length}`:`${Ne.length} request${Ne.length===1?"":"s"}`,t.length===0){let n=document.createElement("tr");n.style.cursor="default";let i=document.createElement("td");i.colSpan=4,i.className="obs-muted",i.style.padding="1.25rem 0.75rem",i.style.textAlign="center",i.textContent=o?"No network requests match your filter.":"No network requests recorded yet. Navigate or trigger page activity to inspect traffic.",n.appendChild(i),_t.appendChild(n)}else for(let n of t.slice(0,150)){let i=(_e??he?.requestId)===n.requestId,c=document.createElement("tr");c.tabIndex=0,c.dataset.selected=i?"true":"false",c.setAttribute("aria-selected",i?"true":"false"),c.addEventListener("click",()=>void gr(n.requestId)),c.addEventListener("keydown",(k)=>{if(k.key==="Enter"||k.key===" ")k.preventDefault(),gr(n.requestId)});let l=document.createElement("th");l.scope="row",l.className="obs-mono",l.title=n.url;let{origin:E,path:_}=hr(n.url),f=document.createElement("div");f.className="obs-url-cell";let C=document.createElement("span");if(C.className="obs-url-path",st(C,_),f.appendChild(C),E){let k=document.createElement("span");k.className="obs-url-origin",k.textContent=E,f.appendChild(k)}l.appendChild(f);let y=document.createElement("td");y.dataset.col="Method",y.className="obs-mono",y.textContent=n.method;let g=document.createElement("td");g.dataset.col="Status";let b=document.createElement("span");b.className="obs-pill",b.dataset.tone=n.status===null?"":n.status>=400?"error":n.status>=200&&n.status<300?"ok":"warn",b.textContent=n.status===null?"pending":String(n.status),g.appendChild(b);let O=document.createElement("td");O.dataset.col="Type",O.className="obs-muted",O.textContent=n.resourceType,c.append(l,y,g,O),_t.appendChild(c)}mt.replaceChildren();let s=Boolean(he||_e);if(lt.dataset.hasDetail=s?"true":"false",_e&&!he){let n=document.createElement("article");n.className="obs-card";let i=document.createElement("div");i.className="obs-muted",i.textContent="Loading request details…",n.appendChild(i),mt.appendChild(n);return}if(he){let n=he,i=document.createElement("article");i.className="obs-card";let c=document.createElement("div");c.className="obs-card-head";let l=document.createElement("div");l.className="obs-card-meta";let E=document.createElement("strong");E.className="obs-mono",E.textContent=n.method;let _=document.createElement("span");if(_.className="obs-pill",_.dataset.tone=n.status===null?"":n.status>=400?"error":n.status>=200&&n.status<300?"ok":"warn",_.textContent=n.status===null?"pending":String(n.status),l.append(E,_),n.mimeType||n.resourceType){let I=document.createElement("span");I.className="obs-muted obs-mono",I.textContent=n.mimeType||n.resourceType,l.appendChild(I)}let f=document.createElement("div");f.className="obs-card-actions";let C=document.createElement("button");C.type="button",C.className="obs-action-btn",C.append(Te("attach",12),document.createTextNode("Attach Request to Chat")),C.addEventListener("click",()=>{let I=[`### Network Request (\`${n.method} ${n.status??"pending"}\`)`,`- **URL**: ${n.url}`,`- **Headers**: \`${JSON.stringify(n.headers)}\``,...n.postData?[`- **Request Body**:
\`\`\`
${n.postData.slice(0,2000)}
\`\`\``]:[],...n.responseBody?[`- **Response Body**:
\`\`\`
${n.responseBody.slice(0,3000)}
\`\`\``]:[]].join(`
`);M.attach({providerId:"agent-browser",id:`net-${n.requestId}`,title:`${n.method} ${n.status??""} ${n.url.slice(0,36)}`,url:n.url.startsWith("http")?n.url:"http://localhost:4848",text:I}).then(()=>M.toast({kind:"success",message:"Attached network request to chat"})).catch((L)=>{M.toast({kind:"error",message:L instanceof Error?L.message:String(L)})})});let y=document.createElement("button");y.type="button",y.className="obs-action-btn obs-action-btn-ghost obs-action-btn-icon",y.setAttribute("aria-label","Close request inspector"),y.title="Close (Esc)",y.appendChild(Te("close",14)),y.addEventListener("click",()=>{he=null,_e=null,Ae()}),f.append(C,y),c.append(l,f);let g=document.createElement("div");g.className="obs-detail-url-bar";let b=document.createElement("div");b.className="obs-detail-url-text",st(b,n.url);let O=document.createElement("button");O.type="button",O.className="obs-action-btn obs-action-btn-ghost obs-action-btn-icon",O.setAttribute("aria-label","Copy request URL"),O.title="Copy redacted URL",O.appendChild(Te("copy",13)),O.addEventListener("click",()=>{cn(n.url,O,"Copied request URL")}),g.append(b,O),i.append(c,g);let k=(I,L,F,J={})=>{let q=document.createElement("details");q.className="obs-details",q.open=F;let Z=document.createElement("summary"),ae=document.createElement("span");ae.textContent=I;let ee=document.createElement("span");if(ee.className="obs-details-summary-actions",J.copyPayload){let p=J.copyPayload,u=document.createElement("button");u.type="button",u.className="obs-action-btn obs-action-btn-ghost",u.style.minBlockSize="22px",u.style.padding="0 0.42rem",u.style.fontSize="0.71rem",u.append(Te("copy",11),document.createTextNode("Copy")),u.addEventListener("click",(ie)=>{ie.preventDefault(),ie.stopPropagation(),cn(p,u,`Copied ${I}`)}),ee.appendChild(u)}ee.appendChild(Te("chevronDown",13)),Z.append(ae,ee),q.appendChild(Z);let G=document.createElement("div");return G.className=J.flush?"obs-details-body-flush":"obs-details-body",G.appendChild(L),q.appendChild(G),q};if(n.responseBody){let I=rt(n.responseBody),L=document.createElement("pre");L.className="obs-pre",L.textContent=I.formatted,i.appendChild(k(I.isJson?"Response Body (JSON)":"Response Body",L,!0,{copyPayload:I.formatted,flush:!0}))}if(n.postData){let I=rt(n.postData),L=document.createElement("pre");L.className="obs-pre",L.textContent=I.formatted,i.appendChild(k(I.isJson?"Request Body (JSON)":"Request Body",L,!0,{copyPayload:I.formatted,flush:!0}))}let Q=Object.keys(n.headers).length;i.appendChild(k(`Request Headers (${Q})`,dn(n.headers),!n.responseBody));let U=Object.keys(n.responseHeaders).length;i.appendChild(k(`Response Headers (${U})`,dn(n.responseHeaders),!n.responseBody)),mt.appendChild(i)}}function Qt(){if(kr.update({disabled:!oe}),et.replaceChildren(),!oe){nt(et,{title:"No storage loaded",body:"Select an active session to inspect credential-redacted cookies, localStorage, and sessionStorage."});return}let e=Zo.trim().toLowerCase(),o=oe.cookies.filter((E)=>!e||E.name.toLowerCase().includes(e)||E.domain.toLowerCase().includes(e)||E.value.toLowerCase().includes(e)),t=document.createElement("article");t.className="obs-card";let s=document.createElement("div");s.className="obs-card-head";let n=document.createElement("h2");n.className="obs-section-title";let i=document.createElement("span");i.className="obs-pill",i.textContent=String(o.length),n.append(document.createTextNode("Cookies"),i);let c=document.createElement("span");if(c.className="obs-muted",c.textContent="Sensitive & HttpOnly values are redacted",s.append(n,c),t.appendChild(s),o.length===0){let E=document.createElement("div");E.className="obs-muted",E.textContent=e?"No cookies match your filter.":"No cookies set on the current origin.",t.appendChild(E)}else{let E=document.createElement("div");for(let _ of o){let f=document.createElement("div");f.className="obs-cookie-row";let C=document.createElement("div"),y=document.createElement("div");y.className="obs-mono",y.style.fontWeight="600",y.textContent=_.name;let g=document.createElement("div");g.className="obs-muted obs-mono",g.textContent=`${_.domain}${_.path}`,C.append(y,g);let b=document.createElement("div");b.className="obs-mono",st(b,_.value);let O=document.createElement("div");if(O.className="obs-cookie-flags",_.httpOnly){let k=document.createElement("span");k.className="obs-pill",k.textContent="HttpOnly",O.appendChild(k)}if(_.secure){let k=document.createElement("span");k.className="obs-pill",k.dataset.tone="ok",k.textContent="Secure",O.appendChild(k)}if(_.sameSite){let k=document.createElement("span");k.className="obs-pill",k.textContent=`SameSite=${_.sameSite}`,O.appendChild(k)}f.append(C,b,O),E.appendChild(f)}t.appendChild(E)}let l=(E,_)=>{let f=Object.entries(_).filter(([b,O])=>!e||b.toLowerCase().includes(e)||O.toLowerCase().includes(e)),C=document.createElement("article");C.className="obs-card";let y=document.createElement("h2");y.className="obs-section-title";let g=document.createElement("span");if(g.className="obs-pill",g.textContent=String(f.length),y.append(document.createTextNode(E),g),C.appendChild(y),f.length===0){let b=document.createElement("div");b.className="obs-muted",b.textContent=e?`No ${E} entries match your filter.`:"Empty",C.appendChild(b)}else C.appendChild(dn(Object.fromEntries(f)));return C};et.append(t,l("localStorage",oe.localStorage),l("sessionStorage",oe.sessionStorage))}M.onReady((e)=>{if(Mo(e,document.documentElement),!en)en=!0,cs(),Wt();else pn()});M.onServiceEvent((e)=>{if(e.topic==="state"&&e.data&&typeof e.data==="object"){N={...N,state:e.data},pn();return}if(e.topic==="activity"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===ue()){let t=N.activity.findIndex((n)=>n.id===o.id),s=t>=0?N.activity.map((n,i)=>i===t?o:n):[...N.activity,o];if(N={...N,activity:s},le==="activity")Tt();Ve()}return}if(e.topic==="console"&&e.data&&typeof e.data==="object"){let o=e.data;if(o.session===ue()){if(N={...N,consoleEvents:[...N.consoleEvents,o]},le==="console")we();Ve()}}});})();
