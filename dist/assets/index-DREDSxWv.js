var o_=Object.defineProperty;var a_=(s,e,t)=>e in s?o_(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var vt=(s,e,t)=>a_(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function kg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Xu={exports:{}},Zo={},Yu={exports:{}},yt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hm;function l_(){if(hm)return yt;hm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function x(D){return D===null||typeof D!="object"?null:(D=v&&D[v]||D["@@iterator"],typeof D=="function"?D:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function S(D,ne,Re){this.props=D,this.context=ne,this.refs=w,this.updater=Re||y}S.prototype.isReactComponent={},S.prototype.setState=function(D,ne){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,ne,"setState")},S.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function _(){}_.prototype=S.prototype;function L(D,ne,Re){this.props=D,this.context=ne,this.refs=w,this.updater=Re||y}var N=L.prototype=new _;N.constructor=L,M(N,S.prototype),N.isPureReactComponent=!0;var C=Array.isArray,Z=Object.prototype.hasOwnProperty,z={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function B(D,ne,Re){var ie,he={},pe=null,me=null;if(ne!=null)for(ie in ne.ref!==void 0&&(me=ne.ref),ne.key!==void 0&&(pe=""+ne.key),ne)Z.call(ne,ie)&&!k.hasOwnProperty(ie)&&(he[ie]=ne[ie]);var Ce=arguments.length-2;if(Ce===1)he.children=Re;else if(1<Ce){for(var Pe=Array(Ce),Qe=0;Qe<Ce;Qe++)Pe[Qe]=arguments[Qe+2];he.children=Pe}if(D&&D.defaultProps)for(ie in Ce=D.defaultProps,Ce)he[ie]===void 0&&(he[ie]=Ce[ie]);return{$$typeof:s,type:D,key:pe,ref:me,props:he,_owner:z.current}}function P(D,ne){return{$$typeof:s,type:D.type,key:ne,ref:D.ref,props:D.props,_owner:D._owner}}function b(D){return typeof D=="object"&&D!==null&&D.$$typeof===s}function V(D){var ne={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(Re){return ne[Re]})}var ee=/\/+/g;function X(D,ne){return typeof D=="object"&&D!==null&&D.key!=null?V(""+D.key):ne.toString(36)}function oe(D,ne,Re,ie,he){var pe=typeof D;(pe==="undefined"||pe==="boolean")&&(D=null);var me=!1;if(D===null)me=!0;else switch(pe){case"string":case"number":me=!0;break;case"object":switch(D.$$typeof){case s:case e:me=!0}}if(me)return me=D,he=he(me),D=ie===""?"."+X(me,0):ie,C(he)?(Re="",D!=null&&(Re=D.replace(ee,"$&/")+"/"),oe(he,ne,Re,"",function(Qe){return Qe})):he!=null&&(b(he)&&(he=P(he,Re+(!he.key||me&&me.key===he.key?"":(""+he.key).replace(ee,"$&/")+"/")+D)),ne.push(he)),1;if(me=0,ie=ie===""?".":ie+":",C(D))for(var Ce=0;Ce<D.length;Ce++){pe=D[Ce];var Pe=ie+X(pe,Ce);me+=oe(pe,ne,Re,Pe,he)}else if(Pe=x(D),typeof Pe=="function")for(D=Pe.call(D),Ce=0;!(pe=D.next()).done;)pe=pe.value,Pe=ie+X(pe,Ce++),me+=oe(pe,ne,Re,Pe,he);else if(pe==="object")throw ne=String(D),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.");return me}function ue(D,ne,Re){if(D==null)return D;var ie=[],he=0;return oe(D,ie,"","",function(pe){return ne.call(Re,pe,he++)}),ie}function W(D){if(D._status===-1){var ne=D._result;ne=ne(),ne.then(function(Re){(D._status===0||D._status===-1)&&(D._status=1,D._result=Re)},function(Re){(D._status===0||D._status===-1)&&(D._status=2,D._result=Re)}),D._status===-1&&(D._status=0,D._result=ne)}if(D._status===1)return D._result.default;throw D._result}var H={current:null},U={transition:null},q={ReactCurrentDispatcher:H,ReactCurrentBatchConfig:U,ReactCurrentOwner:z};function $(){throw Error("act(...) is not supported in production builds of React.")}return yt.Children={map:ue,forEach:function(D,ne,Re){ue(D,function(){ne.apply(this,arguments)},Re)},count:function(D){var ne=0;return ue(D,function(){ne++}),ne},toArray:function(D){return ue(D,function(ne){return ne})||[]},only:function(D){if(!b(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},yt.Component=S,yt.Fragment=t,yt.Profiler=a,yt.PureComponent=L,yt.StrictMode=r,yt.Suspense=f,yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,yt.act=$,yt.cloneElement=function(D,ne,Re){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var ie=M({},D.props),he=D.key,pe=D.ref,me=D._owner;if(ne!=null){if(ne.ref!==void 0&&(pe=ne.ref,me=z.current),ne.key!==void 0&&(he=""+ne.key),D.type&&D.type.defaultProps)var Ce=D.type.defaultProps;for(Pe in ne)Z.call(ne,Pe)&&!k.hasOwnProperty(Pe)&&(ie[Pe]=ne[Pe]===void 0&&Ce!==void 0?Ce[Pe]:ne[Pe])}var Pe=arguments.length-2;if(Pe===1)ie.children=Re;else if(1<Pe){Ce=Array(Pe);for(var Qe=0;Qe<Pe;Qe++)Ce[Qe]=arguments[Qe+2];ie.children=Ce}return{$$typeof:s,type:D.type,key:he,ref:pe,props:ie,_owner:me}},yt.createContext=function(D){return D={$$typeof:u,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:l,_context:D},D.Consumer=D},yt.createElement=B,yt.createFactory=function(D){var ne=B.bind(null,D);return ne.type=D,ne},yt.createRef=function(){return{current:null}},yt.forwardRef=function(D){return{$$typeof:d,render:D}},yt.isValidElement=b,yt.lazy=function(D){return{$$typeof:m,_payload:{_status:-1,_result:D},_init:W}},yt.memo=function(D,ne){return{$$typeof:p,type:D,compare:ne===void 0?null:ne}},yt.startTransition=function(D){var ne=U.transition;U.transition={};try{D()}finally{U.transition=ne}},yt.unstable_act=$,yt.useCallback=function(D,ne){return H.current.useCallback(D,ne)},yt.useContext=function(D){return H.current.useContext(D)},yt.useDebugValue=function(){},yt.useDeferredValue=function(D){return H.current.useDeferredValue(D)},yt.useEffect=function(D,ne){return H.current.useEffect(D,ne)},yt.useId=function(){return H.current.useId()},yt.useImperativeHandle=function(D,ne,Re){return H.current.useImperativeHandle(D,ne,Re)},yt.useInsertionEffect=function(D,ne){return H.current.useInsertionEffect(D,ne)},yt.useLayoutEffect=function(D,ne){return H.current.useLayoutEffect(D,ne)},yt.useMemo=function(D,ne){return H.current.useMemo(D,ne)},yt.useReducer=function(D,ne,Re){return H.current.useReducer(D,ne,Re)},yt.useRef=function(D){return H.current.useRef(D)},yt.useState=function(D){return H.current.useState(D)},yt.useSyncExternalStore=function(D,ne,Re){return H.current.useSyncExternalStore(D,ne,Re)},yt.useTransition=function(){return H.current.useTransition()},yt.version="18.3.1",yt}var fm;function Th(){return fm||(fm=1,Yu.exports=l_()),Yu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pm;function c_(){if(pm)return Zo;pm=1;var s=Th(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,p){var m,v={},x=null,y=null;p!==void 0&&(x=""+p),f.key!==void 0&&(x=""+f.key),f.ref!==void 0&&(y=f.ref);for(m in f)r.call(f,m)&&!l.hasOwnProperty(m)&&(v[m]=f[m]);if(d&&d.defaultProps)for(m in f=d.defaultProps,f)v[m]===void 0&&(v[m]=f[m]);return{$$typeof:e,type:d,key:x,ref:y,props:v,_owner:a.current}}return Zo.Fragment=t,Zo.jsx=u,Zo.jsxs=u,Zo}var mm;function u_(){return mm||(mm=1,Xu.exports=c_()),Xu.exports}var E=u_(),rt=Th();const d_=kg(rt);var Sl={},qu={exports:{}},Vn={},$u={exports:{}},Ku={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gm;function h_(){return gm||(gm=1,(function(s){function e(U,q){var $=U.length;U.push(q);e:for(;0<$;){var D=$-1>>>1,ne=U[D];if(0<a(ne,q))U[D]=q,U[$]=ne,$=D;else break e}}function t(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var q=U[0],$=U.pop();if($!==q){U[0]=$;e:for(var D=0,ne=U.length,Re=ne>>>1;D<Re;){var ie=2*(D+1)-1,he=U[ie],pe=ie+1,me=U[pe];if(0>a(he,$))pe<ne&&0>a(me,he)?(U[D]=me,U[pe]=$,D=pe):(U[D]=he,U[ie]=$,D=ie);else if(pe<ne&&0>a(me,$))U[D]=me,U[pe]=$,D=pe;else break e}}return q}function a(U,q){var $=U.sortIndex-q.sortIndex;return $!==0?$:U.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var f=[],p=[],m=1,v=null,x=3,y=!1,M=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(U){for(var q=t(p);q!==null;){if(q.callback===null)r(p);else if(q.startTime<=U)r(p),q.sortIndex=q.expirationTime,e(f,q);else break;q=t(p)}}function C(U){if(w=!1,N(U),!M)if(t(f)!==null)M=!0,W(Z);else{var q=t(p);q!==null&&H(C,q.startTime-U)}}function Z(U,q){M=!1,w&&(w=!1,_(B),B=-1),y=!0;var $=x;try{for(N(q),v=t(f);v!==null&&(!(v.expirationTime>q)||U&&!V());){var D=v.callback;if(typeof D=="function"){v.callback=null,x=v.priorityLevel;var ne=D(v.expirationTime<=q);q=s.unstable_now(),typeof ne=="function"?v.callback=ne:v===t(f)&&r(f),N(q)}else r(f);v=t(f)}if(v!==null)var Re=!0;else{var ie=t(p);ie!==null&&H(C,ie.startTime-q),Re=!1}return Re}finally{v=null,x=$,y=!1}}var z=!1,k=null,B=-1,P=5,b=-1;function V(){return!(s.unstable_now()-b<P)}function ee(){if(k!==null){var U=s.unstable_now();b=U;var q=!0;try{q=k(!0,U)}finally{q?X():(z=!1,k=null)}}else z=!1}var X;if(typeof L=="function")X=function(){L(ee)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,ue=oe.port2;oe.port1.onmessage=ee,X=function(){ue.postMessage(null)}}else X=function(){S(ee,0)};function W(U){k=U,z||(z=!0,X())}function H(U,q){B=S(function(){U(s.unstable_now())},q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(U){U.callback=null},s.unstable_continueExecution=function(){M||y||(M=!0,W(Z))},s.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<U?Math.floor(1e3/U):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(U){switch(x){case 1:case 2:case 3:var q=3;break;default:q=x}var $=x;x=q;try{return U()}finally{x=$}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(U,q){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var $=x;x=U;try{return q()}finally{x=$}},s.unstable_scheduleCallback=function(U,q,$){var D=s.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?D+$:D):$=D,U){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=$+ne,U={id:m++,callback:q,priorityLevel:U,startTime:$,expirationTime:ne,sortIndex:-1},$>D?(U.sortIndex=$,e(p,U),t(f)===null&&U===t(p)&&(w?(_(B),B=-1):w=!0,H(C,$-D))):(U.sortIndex=ne,e(f,U),M||y||(M=!0,W(Z))),U},s.unstable_shouldYield=V,s.unstable_wrapCallback=function(U){var q=x;return function(){var $=x;x=q;try{return U.apply(this,arguments)}finally{x=$}}}})(Ku)),Ku}var vm;function f_(){return vm||(vm=1,$u.exports=h_()),$u.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _m;function p_(){if(_m)return Vn;_m=1;var s=Th(),e=f_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function x(n){return f.call(v,n)?!0:f.call(m,n)?!1:p.test(n)?v[n]=!0:(m[n]=!0,!1)}function y(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,o,c){if(i===null||typeof i>"u"||y(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,c,h,g,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,L);S[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,L);S[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,L);S[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,o,c){var h=S.hasOwnProperty(i)?S[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,o,h,c)&&(o=null),c||h===null?x(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):h.mustUseProperty?n[h.propertyName]=o===null?h.type===3?!1:"":o:(i=h.attributeName,c=h.attributeNamespace,o===null?n.removeAttribute(i):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Z=Symbol.for("react.element"),z=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),V=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),oe=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),H=Symbol.for("react.offscreen"),U=Symbol.iterator;function q(n){return n===null||typeof n!="object"?null:(n=U&&n[U]||n["@@iterator"],typeof n=="function"?n:null)}var $=Object.assign,D;function ne(n){if(D===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);D=i&&i[1]||""}return`
`+D+n}var Re=!1;function ie(n,i){if(!n||Re)return"";Re=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ae){var c=ae}Reflect.construct(n,[],i)}else{try{i.call()}catch(ae){c=ae}n.call(i.prototype)}else{try{throw Error()}catch(ae){c=ae}n()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var h=ae.stack.split(`
`),g=c.stack.split(`
`),T=h.length-1,O=g.length-1;1<=T&&0<=O&&h[T]!==g[O];)O--;for(;1<=T&&0<=O;T--,O--)if(h[T]!==g[O]){if(T!==1||O!==1)do if(T--,O--,0>O||h[T]!==g[O]){var G=`
`+h[T].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=T&&0<=O);break}}}finally{Re=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ne(n):""}function he(n){switch(n.tag){case 5:return ne(n.type);case 16:return ne("Lazy");case 13:return ne("Suspense");case 19:return ne("SuspenseList");case 0:case 2:case 15:return n=ie(n.type,!1),n;case 11:return n=ie(n.type.render,!1),n;case 1:return n=ie(n.type,!0),n;default:return""}}function pe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case z:return"Portal";case P:return"Profiler";case B:return"StrictMode";case X:return"Suspense";case oe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case V:return(n.displayName||"Context")+".Consumer";case b:return(n._context.displayName||"Context")+".Provider";case ee:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ue:return i=n.displayName||null,i!==null?i:pe(n.type)||"Memo";case W:i=n._payload,n=n._init;try{return pe(n(i))}catch{}}return null}function me(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pe(i);case 8:return i===B?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Pe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Qe(n){var i=Pe(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,g=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(T){c=""+T,g.call(this,T)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function At(n){n._valueTracker||(n._valueTracker=Qe(n))}function pt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Pe(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function xt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function K(n,i){var o=i.checked;return $({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function ye(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Ce(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Be(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function et(n,i){Be(n,i);var o=Ce(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Mt(n,i.type,o):i.hasOwnProperty("defaultValue")&&Mt(n,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function He(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Mt(n,i,o){(i!=="number"||xt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Ve=Array.isArray;function I(n,i,o,c){if(n=n.options,i){i={};for(var h=0;h<o.length;h++)i["$"+o[h]]=!0;for(o=0;o<n.length;o++)h=i.hasOwnProperty("$"+n[o].value),n[o].selected!==h&&(n[o].selected=h),h&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Ce(o),i=null,h=0;h<n.length;h++){if(n[h].value===o){n[h].selected=!0,c&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return $({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function re(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Ve(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Ce(o)}}function ge(n,i){var o=Ce(i.value),c=Ce(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function fe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function We(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?fe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,h){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function dt(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(n){ke.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),we[i]=we[n]})});function tt(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||we.hasOwnProperty(n)&&we[n]?(""+i).trim():i+"px"}function st(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,h=tt(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,h):n[o]=h}}var ze=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ht(n,i){if(i){if(ze[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ot(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ne=null,de=null,ve=null;function Ue(n){if(n=Oo(n)){if(typeof Ne!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Oa(i),Ne(n.stateNode,n.type,i))}}function Ie(n){de?ve?ve.push(n):ve=[n]:de=n}function ut(){if(de){var n=de,i=ve;if(ve=de=null,Ue(n),i)for(n=0;n<i.length;n++)Ue(i[n])}}function Gt(n,i){return n(i)}function en(){}var bt=!1;function Un(n,i,o){if(bt)return n(i,o);bt=!0;try{return Gt(n,i,o)}finally{bt=!1,(de!==null||ve!==null)&&(en(),ut())}}function An(n,i){var o=n.stateNode;if(o===null)return null;var c=Oa(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var hs=!1;if(d)try{var nr={};Object.defineProperty(nr,"passive",{get:function(){hs=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch{hs=!1}function Ni(n,i,o,c,h,g,T,O,G){var ae=Array.prototype.slice.call(arguments,3);try{i.apply(o,ae)}catch(Se){this.onError(Se)}}var Di=!1,Ur=null,Or=!1,ir=null,ga={onError:function(n){Di=!0,Ur=n}};function fs(n,i,o,c,h,g,T,O,G){Di=!1,Ur=null,Ni.apply(ga,arguments)}function va(n,i,o,c,h,g,T,O,G){if(fs.apply(this,arguments),Di){if(Di){var ae=Ur;Di=!1,Ur=null}else throw Error(t(198));Or||(Or=!0,ir=ae)}}function Ei(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function _a(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function xa(n){if(Ei(n)!==n)throw Error(t(188))}function pc(n){var i=n.alternate;if(!i){if(i=Ei(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var h=o.return;if(h===null)break;var g=h.alternate;if(g===null){if(c=h.return,c!==null){o=c;continue}break}if(h.child===g.child){for(g=h.child;g;){if(g===o)return xa(h),n;if(g===c)return xa(h),i;g=g.sibling}throw Error(t(188))}if(o.return!==c.return)o=h,c=g;else{for(var T=!1,O=h.child;O;){if(O===o){T=!0,o=h,c=g;break}if(O===c){T=!0,c=h,o=g;break}O=O.sibling}if(!T){for(O=g.child;O;){if(O===o){T=!0,o=g,c=h;break}if(O===c){T=!0,c=g,o=h;break}O=O.sibling}if(!T)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function R(n){return n=pc(n),n!==null?J(n):null}function J(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=J(n);if(i!==null)return i;n=n.sibling}return null}var le=e.unstable_scheduleCallback,ce=e.unstable_cancelCallback,Q=e.unstable_shouldYield,be=e.unstable_requestPaint,Te=e.unstable_now,$e=e.unstable_getCurrentPriorityLevel,Xe=e.unstable_ImmediatePriority,at=e.unstable_UserBlockingPriority,ct=e.unstable_NormalPriority,Ke=e.unstable_LowPriority,wt=e.unstable_IdlePriority,It=null,Et=null;function vn(n){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(It,n,void 0,(n.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:Nt,Je=Math.log,ui=Math.LN2;function Nt(n){return n>>>=0,n===0?32:31-(Je(n)/ui|0)|0}var _n=64,di=4194304;function tn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function wi(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,h=n.suspendedLanes,g=n.pingedLanes,T=o&268435455;if(T!==0){var O=T&~h;O!==0?c=tn(O):(g&=T,g!==0&&(c=tn(g)))}else T=o&~h,T!==0?c=tn(T):g!==0&&(c=tn(g));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,g=i&-i,h>=g||h===16&&(g&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-ft(i),h=1<<o,c|=n[o],i&=~h;return c}function zt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qn(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,h=n.expirationTimes,g=n.pendingLanes;0<g;){var T=31-ft(g),O=1<<T,G=h[T];G===-1?((O&o)===0||(O&c)!==0)&&(h[T]=zt(O,i)):G<=i&&(n.expiredLanes|=O),g&=~O}}function Ii(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Cn(){var n=_n;return _n<<=1,(_n&4194240)===0&&(_n=64),n}function ei(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function On(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ft(i),n[i]=o}function ya(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var h=31-ft(o),g=1<<h;i[h]=0,c[h]=-1,n[h]=-1,o&=~g}}function mc(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-ft(o),h=1<<c;h&i|n[c]&i&&(n[c]|=i),o&=~h}}var Ut=0;function Gh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Wh,gc,jh,Xh,Yh,vc=!1,Sa=[],rr=null,sr=null,or=null,yo=new Map,So=new Map,ar=[],b0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qh(n,i){switch(n){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":yo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(i.pointerId)}}function Mo(n,i,o,c,h,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:g,targetContainers:[h]},i!==null&&(i=Oo(i),i!==null&&gc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function R0(n,i,o,c,h){switch(i){case"focusin":return rr=Mo(rr,n,i,o,c,h),!0;case"dragenter":return sr=Mo(sr,n,i,o,c,h),!0;case"mouseover":return or=Mo(or,n,i,o,c,h),!0;case"pointerover":var g=h.pointerId;return yo.set(g,Mo(yo.get(g)||null,n,i,o,c,h)),!0;case"gotpointercapture":return g=h.pointerId,So.set(g,Mo(So.get(g)||null,n,i,o,c,h)),!0}return!1}function $h(n){var i=Fr(n.target);if(i!==null){var o=Ei(i);if(o!==null){if(i=o.tag,i===13){if(i=_a(o),i!==null){n.blockedOn=i,Yh(n.priority,function(){jh(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ma(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=xc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Lt=c,o.target.dispatchEvent(c),Lt=null}else return i=Oo(o),i!==null&&gc(i),n.blockedOn=o,!1;i.shift()}return!0}function Kh(n,i,o){Ma(n)&&o.delete(i)}function P0(){vc=!1,rr!==null&&Ma(rr)&&(rr=null),sr!==null&&Ma(sr)&&(sr=null),or!==null&&Ma(or)&&(or=null),yo.forEach(Kh),So.forEach(Kh)}function Eo(n,i){n.blockedOn===i&&(n.blockedOn=null,vc||(vc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,P0)))}function wo(n){function i(h){return Eo(h,n)}if(0<Sa.length){Eo(Sa[0],n);for(var o=1;o<Sa.length;o++){var c=Sa[o];c.blockedOn===n&&(c.blockedOn=null)}}for(rr!==null&&Eo(rr,n),sr!==null&&Eo(sr,n),or!==null&&Eo(or,n),yo.forEach(i),So.forEach(i),o=0;o<ar.length;o++)c=ar[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<ar.length&&(o=ar[0],o.blockedOn===null);)$h(o),o.blockedOn===null&&ar.shift()}var ps=C.ReactCurrentBatchConfig,Ea=!0;function L0(n,i,o,c){var h=Ut,g=ps.transition;ps.transition=null;try{Ut=1,_c(n,i,o,c)}finally{Ut=h,ps.transition=g}}function N0(n,i,o,c){var h=Ut,g=ps.transition;ps.transition=null;try{Ut=4,_c(n,i,o,c)}finally{Ut=h,ps.transition=g}}function _c(n,i,o,c){if(Ea){var h=xc(n,i,o,c);if(h===null)Oc(n,i,c,wa,o),qh(n,c);else if(R0(h,n,i,o,c))c.stopPropagation();else if(qh(n,c),i&4&&-1<b0.indexOf(n)){for(;h!==null;){var g=Oo(h);if(g!==null&&Wh(g),g=xc(n,i,o,c),g===null&&Oc(n,i,c,wa,o),g===h)break;h=g}h!==null&&c.stopPropagation()}else Oc(n,i,c,null,o)}}var wa=null;function xc(n,i,o,c){if(wa=null,n=j(c),n=Fr(n),n!==null)if(i=Ei(n),i===null)n=null;else if(o=i.tag,o===13){if(n=_a(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return wa=n,null}function Zh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($e()){case Xe:return 1;case at:return 4;case ct:case Ke:return 16;case wt:return 536870912;default:return 16}default:return 16}}var lr=null,yc=null,Ta=null;function Jh(){if(Ta)return Ta;var n,i=yc,o=i.length,c,h="value"in lr?lr.value:lr.textContent,g=h.length;for(n=0;n<o&&i[n]===h[n];n++);var T=o-n;for(c=1;c<=T&&i[o-c]===h[g-c];c++);return Ta=h.slice(n,1<c?1-c:void 0)}function Aa(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ca(){return!0}function Qh(){return!1}function Wn(n){function i(o,c,h,g,T){this._reactName=o,this._targetInst=h,this.type=c,this.nativeEvent=g,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(o=n[O],this[O]=o?o(g):g[O]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?Ca:Qh,this.isPropagationStopped=Qh,this}return $(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Ca)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Ca)},persist:function(){},isPersistent:Ca}),i}var ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sc=Wn(ms),To=$({},ms,{view:0,detail:0}),D0=Wn(To),Mc,Ec,Ao,ba=$({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Tc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ao&&(Ao&&n.type==="mousemove"?(Mc=n.screenX-Ao.screenX,Ec=n.screenY-Ao.screenY):Ec=Mc=0,Ao=n),Mc)},movementY:function(n){return"movementY"in n?n.movementY:Ec}}),ef=Wn(ba),I0=$({},ba,{dataTransfer:0}),U0=Wn(I0),O0=$({},To,{relatedTarget:0}),wc=Wn(O0),F0=$({},ms,{animationName:0,elapsedTime:0,pseudoElement:0}),k0=Wn(F0),z0=$({},ms,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),B0=Wn(z0),H0=$({},ms,{data:0}),tf=Wn(H0),V0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},G0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},W0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function j0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=W0[n])?!!i[n]:!1}function Tc(){return j0}var X0=$({},To,{key:function(n){if(n.key){var i=V0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Aa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?G0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Tc,charCode:function(n){return n.type==="keypress"?Aa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Aa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Y0=Wn(X0),q0=$({},ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nf=Wn(q0),$0=$({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Tc}),K0=Wn($0),Z0=$({},ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),J0=Wn(Z0),Q0=$({},ba,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),ev=Wn(Q0),tv=[9,13,27,32],Ac=d&&"CompositionEvent"in window,Co=null;d&&"documentMode"in document&&(Co=document.documentMode);var nv=d&&"TextEvent"in window&&!Co,rf=d&&(!Ac||Co&&8<Co&&11>=Co),sf=" ",of=!1;function af(n,i){switch(n){case"keyup":return tv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var gs=!1;function iv(n,i){switch(n){case"compositionend":return lf(i);case"keypress":return i.which!==32?null:(of=!0,sf);case"textInput":return n=i.data,n===sf&&of?null:n;default:return null}}function rv(n,i){if(gs)return n==="compositionend"||!Ac&&af(n,i)?(n=Jh(),Ta=yc=lr=null,gs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return rf&&i.locale!=="ko"?null:i.data;default:return null}}var sv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!sv[n.type]:i==="textarea"}function uf(n,i,o,c){Ie(c),i=Da(i,"onChange"),0<i.length&&(o=new Sc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var bo=null,Ro=null;function ov(n){bf(n,0)}function Ra(n){var i=Ss(n);if(pt(i))return n}function av(n,i){if(n==="change")return i}var df=!1;if(d){var Cc;if(d){var bc="oninput"in document;if(!bc){var hf=document.createElement("div");hf.setAttribute("oninput","return;"),bc=typeof hf.oninput=="function"}Cc=bc}else Cc=!1;df=Cc&&(!document.documentMode||9<document.documentMode)}function ff(){bo&&(bo.detachEvent("onpropertychange",pf),Ro=bo=null)}function pf(n){if(n.propertyName==="value"&&Ra(Ro)){var i=[];uf(i,Ro,n,j(n)),Un(ov,i)}}function lv(n,i,o){n==="focusin"?(ff(),bo=i,Ro=o,bo.attachEvent("onpropertychange",pf)):n==="focusout"&&ff()}function cv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ra(Ro)}function uv(n,i){if(n==="click")return Ra(i)}function dv(n,i){if(n==="input"||n==="change")return Ra(i)}function hv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var hi=typeof Object.is=="function"?Object.is:hv;function Po(n,i){if(hi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var h=o[c];if(!f.call(i,h)||!hi(n[h],i[h]))return!1}return!0}function mf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function gf(n,i){var o=mf(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=mf(o)}}function vf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?vf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function _f(){for(var n=window,i=xt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=xt(n.document)}return i}function Rc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function fv(n){var i=_f(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&vf(o.ownerDocument.documentElement,o)){if(c!==null&&Rc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=o.textContent.length,g=Math.min(c.start,h);c=c.end===void 0?g:Math.min(c.end,h),!n.extend&&g>c&&(h=c,c=g,g=h),h=gf(o,g);var T=gf(o,c);h&&T&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),g>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var pv=d&&"documentMode"in document&&11>=document.documentMode,vs=null,Pc=null,Lo=null,Lc=!1;function xf(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Lc||vs==null||vs!==xt(c)||(c=vs,"selectionStart"in c&&Rc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Lo&&Po(Lo,c)||(Lo=c,c=Da(Pc,"onSelect"),0<c.length&&(i=new Sc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=vs)))}function Pa(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var _s={animationend:Pa("Animation","AnimationEnd"),animationiteration:Pa("Animation","AnimationIteration"),animationstart:Pa("Animation","AnimationStart"),transitionend:Pa("Transition","TransitionEnd")},Nc={},yf={};d&&(yf=document.createElement("div").style,"AnimationEvent"in window||(delete _s.animationend.animation,delete _s.animationiteration.animation,delete _s.animationstart.animation),"TransitionEvent"in window||delete _s.transitionend.transition);function La(n){if(Nc[n])return Nc[n];if(!_s[n])return n;var i=_s[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in yf)return Nc[n]=i[o];return n}var Sf=La("animationend"),Mf=La("animationiteration"),Ef=La("animationstart"),wf=La("transitionend"),Tf=new Map,Af="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function cr(n,i){Tf.set(n,i),l(i,[n])}for(var Dc=0;Dc<Af.length;Dc++){var Ic=Af[Dc],mv=Ic.toLowerCase(),gv=Ic[0].toUpperCase()+Ic.slice(1);cr(mv,"on"+gv)}cr(Sf,"onAnimationEnd"),cr(Mf,"onAnimationIteration"),cr(Ef,"onAnimationStart"),cr("dblclick","onDoubleClick"),cr("focusin","onFocus"),cr("focusout","onBlur"),cr(wf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var No="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vv=new Set("cancel close invalid load scroll toggle".split(" ").concat(No));function Cf(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,va(c,i,void 0,n),n.currentTarget=null}function bf(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],h=c.event;c=c.listeners;e:{var g=void 0;if(i)for(var T=c.length-1;0<=T;T--){var O=c[T],G=O.instance,ae=O.currentTarget;if(O=O.listener,G!==g&&h.isPropagationStopped())break e;Cf(h,O,ae),g=G}else for(T=0;T<c.length;T++){if(O=c[T],G=O.instance,ae=O.currentTarget,O=O.listener,G!==g&&h.isPropagationStopped())break e;Cf(h,O,ae),g=G}}}if(Or)throw n=ir,Or=!1,ir=null,n}function Wt(n,i){var o=i[Vc];o===void 0&&(o=i[Vc]=new Set);var c=n+"__bubble";o.has(c)||(Rf(i,n,2,!1),o.add(c))}function Uc(n,i,o){var c=0;i&&(c|=4),Rf(o,n,c,i)}var Na="_reactListening"+Math.random().toString(36).slice(2);function Do(n){if(!n[Na]){n[Na]=!0,r.forEach(function(o){o!=="selectionchange"&&(vv.has(o)||Uc(o,!1,n),Uc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Na]||(i[Na]=!0,Uc("selectionchange",!1,i))}}function Rf(n,i,o,c){switch(Zh(i)){case 1:var h=L0;break;case 4:h=N0;break;default:h=_c}o=h.bind(null,i,o,n),h=void 0,!hs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?n.addEventListener(i,o,{capture:!0,passive:h}):n.addEventListener(i,o,!0):h!==void 0?n.addEventListener(i,o,{passive:h}):n.addEventListener(i,o,!1)}function Oc(n,i,o,c,h){var g=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var O=c.stateNode.containerInfo;if(O===h||O.nodeType===8&&O.parentNode===h)break;if(T===4)for(T=c.return;T!==null;){var G=T.tag;if((G===3||G===4)&&(G=T.stateNode.containerInfo,G===h||G.nodeType===8&&G.parentNode===h))return;T=T.return}for(;O!==null;){if(T=Fr(O),T===null)return;if(G=T.tag,G===5||G===6){c=g=T;continue e}O=O.parentNode}}c=c.return}Un(function(){var ae=g,Se=j(o),Ee=[];e:{var xe=Tf.get(n);if(xe!==void 0){var Oe=Sc,je=n;switch(n){case"keypress":if(Aa(o)===0)break e;case"keydown":case"keyup":Oe=Y0;break;case"focusin":je="focus",Oe=wc;break;case"focusout":je="blur",Oe=wc;break;case"beforeblur":case"afterblur":Oe=wc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=ef;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=U0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=K0;break;case Sf:case Mf:case Ef:Oe=k0;break;case wf:Oe=J0;break;case"scroll":Oe=D0;break;case"wheel":Oe=ev;break;case"copy":case"cut":case"paste":Oe=B0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=nf}var Ye=(i&4)!==0,Zt=!Ye&&n==="scroll",te=Ye?xe!==null?xe+"Capture":null:xe;Ye=[];for(var Y=ae,se;Y!==null;){se=Y;var Ae=se.stateNode;if(se.tag===5&&Ae!==null&&(se=Ae,te!==null&&(Ae=An(Y,te),Ae!=null&&Ye.push(Io(Y,Ae,se)))),Zt)break;Y=Y.return}0<Ye.length&&(xe=new Oe(xe,je,null,o,Se),Ee.push({event:xe,listeners:Ye}))}}if((i&7)===0){e:{if(xe=n==="mouseover"||n==="pointerover",Oe=n==="mouseout"||n==="pointerout",xe&&o!==Lt&&(je=o.relatedTarget||o.fromElement)&&(Fr(je)||je[Ui]))break e;if((Oe||xe)&&(xe=Se.window===Se?Se:(xe=Se.ownerDocument)?xe.defaultView||xe.parentWindow:window,Oe?(je=o.relatedTarget||o.toElement,Oe=ae,je=je?Fr(je):null,je!==null&&(Zt=Ei(je),je!==Zt||je.tag!==5&&je.tag!==6)&&(je=null)):(Oe=null,je=ae),Oe!==je)){if(Ye=ef,Ae="onMouseLeave",te="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(Ye=nf,Ae="onPointerLeave",te="onPointerEnter",Y="pointer"),Zt=Oe==null?xe:Ss(Oe),se=je==null?xe:Ss(je),xe=new Ye(Ae,Y+"leave",Oe,o,Se),xe.target=Zt,xe.relatedTarget=se,Ae=null,Fr(Se)===ae&&(Ye=new Ye(te,Y+"enter",je,o,Se),Ye.target=se,Ye.relatedTarget=Zt,Ae=Ye),Zt=Ae,Oe&&je)t:{for(Ye=Oe,te=je,Y=0,se=Ye;se;se=xs(se))Y++;for(se=0,Ae=te;Ae;Ae=xs(Ae))se++;for(;0<Y-se;)Ye=xs(Ye),Y--;for(;0<se-Y;)te=xs(te),se--;for(;Y--;){if(Ye===te||te!==null&&Ye===te.alternate)break t;Ye=xs(Ye),te=xs(te)}Ye=null}else Ye=null;Oe!==null&&Pf(Ee,xe,Oe,Ye,!1),je!==null&&Zt!==null&&Pf(Ee,Zt,je,Ye,!0)}}e:{if(xe=ae?Ss(ae):window,Oe=xe.nodeName&&xe.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&xe.type==="file")var Ze=av;else if(cf(xe))if(df)Ze=dv;else{Ze=cv;var nt=lv}else(Oe=xe.nodeName)&&Oe.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Ze=uv);if(Ze&&(Ze=Ze(n,ae))){uf(Ee,Ze,o,Se);break e}nt&&nt(n,xe,ae),n==="focusout"&&(nt=xe._wrapperState)&&nt.controlled&&xe.type==="number"&&Mt(xe,"number",xe.value)}switch(nt=ae?Ss(ae):window,n){case"focusin":(cf(nt)||nt.contentEditable==="true")&&(vs=nt,Pc=ae,Lo=null);break;case"focusout":Lo=Pc=vs=null;break;case"mousedown":Lc=!0;break;case"contextmenu":case"mouseup":case"dragend":Lc=!1,xf(Ee,o,Se);break;case"selectionchange":if(pv)break;case"keydown":case"keyup":xf(Ee,o,Se)}var it;if(Ac)e:{switch(n){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else gs?af(n,o)&&(lt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(lt="onCompositionStart");lt&&(rf&&o.locale!=="ko"&&(gs||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&gs&&(it=Jh()):(lr=Se,yc="value"in lr?lr.value:lr.textContent,gs=!0)),nt=Da(ae,lt),0<nt.length&&(lt=new tf(lt,n,null,o,Se),Ee.push({event:lt,listeners:nt}),it?lt.data=it:(it=lf(o),it!==null&&(lt.data=it)))),(it=nv?iv(n,o):rv(n,o))&&(ae=Da(ae,"onBeforeInput"),0<ae.length&&(Se=new tf("onBeforeInput","beforeinput",null,o,Se),Ee.push({event:Se,listeners:ae}),Se.data=it))}bf(Ee,i)})}function Io(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Da(n,i){for(var o=i+"Capture",c=[];n!==null;){var h=n,g=h.stateNode;h.tag===5&&g!==null&&(h=g,g=An(n,o),g!=null&&c.unshift(Io(n,g,h)),g=An(n,i),g!=null&&c.push(Io(n,g,h))),n=n.return}return c}function xs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Pf(n,i,o,c,h){for(var g=i._reactName,T=[];o!==null&&o!==c;){var O=o,G=O.alternate,ae=O.stateNode;if(G!==null&&G===c)break;O.tag===5&&ae!==null&&(O=ae,h?(G=An(o,g),G!=null&&T.unshift(Io(o,G,O))):h||(G=An(o,g),G!=null&&T.push(Io(o,G,O)))),o=o.return}T.length!==0&&n.push({event:i,listeners:T})}var _v=/\r\n?/g,xv=/\u0000|\uFFFD/g;function Lf(n){return(typeof n=="string"?n:""+n).replace(_v,`
`).replace(xv,"")}function Ia(n,i,o){if(i=Lf(i),Lf(n)!==i&&o)throw Error(t(425))}function Ua(){}var Fc=null,kc=null;function zc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Bc=typeof setTimeout=="function"?setTimeout:void 0,yv=typeof clearTimeout=="function"?clearTimeout:void 0,Nf=typeof Promise=="function"?Promise:void 0,Sv=typeof queueMicrotask=="function"?queueMicrotask:typeof Nf<"u"?function(n){return Nf.resolve(null).then(n).catch(Mv)}:Bc;function Mv(n){setTimeout(function(){throw n})}function Hc(n,i){var o=i,c=0;do{var h=o.nextSibling;if(n.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(c===0){n.removeChild(h),wo(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=h}while(o);wo(i)}function ur(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Df(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ys=Math.random().toString(36).slice(2),Ti="__reactFiber$"+ys,Uo="__reactProps$"+ys,Ui="__reactContainer$"+ys,Vc="__reactEvents$"+ys,Ev="__reactListeners$"+ys,wv="__reactHandles$"+ys;function Fr(n){var i=n[Ti];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ui]||o[Ti]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=Df(n);n!==null;){if(o=n[Ti])return o;n=Df(n)}return i}n=o,o=n.parentNode}return null}function Oo(n){return n=n[Ti]||n[Ui],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ss(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Oa(n){return n[Uo]||null}var Gc=[],Ms=-1;function dr(n){return{current:n}}function jt(n){0>Ms||(n.current=Gc[Ms],Gc[Ms]=null,Ms--)}function Bt(n,i){Ms++,Gc[Ms]=n.current,n.current=i}var hr={},xn=dr(hr),Fn=dr(!1),kr=hr;function Es(n,i){var o=n.type.contextTypes;if(!o)return hr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},g;for(g in o)h[g]=i[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function kn(n){return n=n.childContextTypes,n!=null}function Fa(){jt(Fn),jt(xn)}function If(n,i,o){if(xn.current!==hr)throw Error(t(168));Bt(xn,i),Bt(Fn,o)}function Uf(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(t(108,me(n)||"Unknown",h));return $({},o,c)}function ka(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,kr=xn.current,Bt(xn,n),Bt(Fn,Fn.current),!0}function Of(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=Uf(n,i,kr),c.__reactInternalMemoizedMergedChildContext=n,jt(Fn),jt(xn),Bt(xn,n)):jt(Fn),Bt(Fn,o)}var Oi=null,za=!1,Wc=!1;function Ff(n){Oi===null?Oi=[n]:Oi.push(n)}function Tv(n){za=!0,Ff(n)}function fr(){if(!Wc&&Oi!==null){Wc=!0;var n=0,i=Ut;try{var o=Oi;for(Ut=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}Oi=null,za=!1}catch(h){throw Oi!==null&&(Oi=Oi.slice(n+1)),le(Xe,fr),h}finally{Ut=i,Wc=!1}}return null}var ws=[],Ts=0,Ba=null,Ha=0,ti=[],ni=0,zr=null,Fi=1,ki="";function Br(n,i){ws[Ts++]=Ha,ws[Ts++]=Ba,Ba=n,Ha=i}function kf(n,i,o){ti[ni++]=Fi,ti[ni++]=ki,ti[ni++]=zr,zr=n;var c=Fi;n=ki;var h=32-ft(c)-1;c&=~(1<<h),o+=1;var g=32-ft(i)+h;if(30<g){var T=h-h%5;g=(c&(1<<T)-1).toString(32),c>>=T,h-=T,Fi=1<<32-ft(i)+h|o<<h|c,ki=g+n}else Fi=1<<g|o<<h|c,ki=n}function jc(n){n.return!==null&&(Br(n,1),kf(n,1,0))}function Xc(n){for(;n===Ba;)Ba=ws[--Ts],ws[Ts]=null,Ha=ws[--Ts],ws[Ts]=null;for(;n===zr;)zr=ti[--ni],ti[ni]=null,ki=ti[--ni],ti[ni]=null,Fi=ti[--ni],ti[ni]=null}var jn=null,Xn=null,Xt=!1,fi=null;function zf(n,i){var o=oi(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Bf(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,jn=n,Xn=ur(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,jn=n,Xn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=zr!==null?{id:Fi,overflow:ki}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=oi(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,jn=n,Xn=null,!0):!1;default:return!1}}function Yc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function qc(n){if(Xt){var i=Xn;if(i){var o=i;if(!Bf(n,i)){if(Yc(n))throw Error(t(418));i=ur(o.nextSibling);var c=jn;i&&Bf(n,i)?zf(c,o):(n.flags=n.flags&-4097|2,Xt=!1,jn=n)}}else{if(Yc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Xt=!1,jn=n}}}function Hf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function Va(n){if(n!==jn)return!1;if(!Xt)return Hf(n),Xt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!zc(n.type,n.memoizedProps)),i&&(i=Xn)){if(Yc(n))throw Vf(),Error(t(418));for(;i;)zf(n,i),i=ur(i.nextSibling)}if(Hf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Xn=ur(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Xn=null}}else Xn=jn?ur(n.stateNode.nextSibling):null;return!0}function Vf(){for(var n=Xn;n;)n=ur(n.nextSibling)}function As(){Xn=jn=null,Xt=!1}function $c(n){fi===null?fi=[n]:fi.push(n)}var Av=C.ReactCurrentBatchConfig;function Fo(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var h=c,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(T){var O=h.refs;T===null?delete O[g]:O[g]=T},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Ga(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Gf(n){var i=n._init;return i(n._payload)}function Wf(n){function i(te,Y){if(n){var se=te.deletions;se===null?(te.deletions=[Y],te.flags|=16):se.push(Y)}}function o(te,Y){if(!n)return null;for(;Y!==null;)i(te,Y),Y=Y.sibling;return null}function c(te,Y){for(te=new Map;Y!==null;)Y.key!==null?te.set(Y.key,Y):te.set(Y.index,Y),Y=Y.sibling;return te}function h(te,Y){return te=Sr(te,Y),te.index=0,te.sibling=null,te}function g(te,Y,se){return te.index=se,n?(se=te.alternate,se!==null?(se=se.index,se<Y?(te.flags|=2,Y):se):(te.flags|=2,Y)):(te.flags|=1048576,Y)}function T(te){return n&&te.alternate===null&&(te.flags|=2),te}function O(te,Y,se,Ae){return Y===null||Y.tag!==6?(Y=Bu(se,te.mode,Ae),Y.return=te,Y):(Y=h(Y,se),Y.return=te,Y)}function G(te,Y,se,Ae){var Ze=se.type;return Ze===k?Se(te,Y,se.props.children,Ae,se.key):Y!==null&&(Y.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===W&&Gf(Ze)===Y.type)?(Ae=h(Y,se.props),Ae.ref=Fo(te,Y,se),Ae.return=te,Ae):(Ae=fl(se.type,se.key,se.props,null,te.mode,Ae),Ae.ref=Fo(te,Y,se),Ae.return=te,Ae)}function ae(te,Y,se,Ae){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==se.containerInfo||Y.stateNode.implementation!==se.implementation?(Y=Hu(se,te.mode,Ae),Y.return=te,Y):(Y=h(Y,se.children||[]),Y.return=te,Y)}function Se(te,Y,se,Ae,Ze){return Y===null||Y.tag!==7?(Y=qr(se,te.mode,Ae,Ze),Y.return=te,Y):(Y=h(Y,se),Y.return=te,Y)}function Ee(te,Y,se){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=Bu(""+Y,te.mode,se),Y.return=te,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case Z:return se=fl(Y.type,Y.key,Y.props,null,te.mode,se),se.ref=Fo(te,null,Y),se.return=te,se;case z:return Y=Hu(Y,te.mode,se),Y.return=te,Y;case W:var Ae=Y._init;return Ee(te,Ae(Y._payload),se)}if(Ve(Y)||q(Y))return Y=qr(Y,te.mode,se,null),Y.return=te,Y;Ga(te,Y)}return null}function xe(te,Y,se,Ae){var Ze=Y!==null?Y.key:null;if(typeof se=="string"&&se!==""||typeof se=="number")return Ze!==null?null:O(te,Y,""+se,Ae);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case Z:return se.key===Ze?G(te,Y,se,Ae):null;case z:return se.key===Ze?ae(te,Y,se,Ae):null;case W:return Ze=se._init,xe(te,Y,Ze(se._payload),Ae)}if(Ve(se)||q(se))return Ze!==null?null:Se(te,Y,se,Ae,null);Ga(te,se)}return null}function Oe(te,Y,se,Ae,Ze){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return te=te.get(se)||null,O(Y,te,""+Ae,Ze);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case Z:return te=te.get(Ae.key===null?se:Ae.key)||null,G(Y,te,Ae,Ze);case z:return te=te.get(Ae.key===null?se:Ae.key)||null,ae(Y,te,Ae,Ze);case W:var nt=Ae._init;return Oe(te,Y,se,nt(Ae._payload),Ze)}if(Ve(Ae)||q(Ae))return te=te.get(se)||null,Se(Y,te,Ae,Ze,null);Ga(Y,Ae)}return null}function je(te,Y,se,Ae){for(var Ze=null,nt=null,it=Y,lt=Y=0,un=null;it!==null&&lt<se.length;lt++){it.index>lt?(un=it,it=null):un=it.sibling;var Dt=xe(te,it,se[lt],Ae);if(Dt===null){it===null&&(it=un);break}n&&it&&Dt.alternate===null&&i(te,it),Y=g(Dt,Y,lt),nt===null?Ze=Dt:nt.sibling=Dt,nt=Dt,it=un}if(lt===se.length)return o(te,it),Xt&&Br(te,lt),Ze;if(it===null){for(;lt<se.length;lt++)it=Ee(te,se[lt],Ae),it!==null&&(Y=g(it,Y,lt),nt===null?Ze=it:nt.sibling=it,nt=it);return Xt&&Br(te,lt),Ze}for(it=c(te,it);lt<se.length;lt++)un=Oe(it,te,lt,se[lt],Ae),un!==null&&(n&&un.alternate!==null&&it.delete(un.key===null?lt:un.key),Y=g(un,Y,lt),nt===null?Ze=un:nt.sibling=un,nt=un);return n&&it.forEach(function(Mr){return i(te,Mr)}),Xt&&Br(te,lt),Ze}function Ye(te,Y,se,Ae){var Ze=q(se);if(typeof Ze!="function")throw Error(t(150));if(se=Ze.call(se),se==null)throw Error(t(151));for(var nt=Ze=null,it=Y,lt=Y=0,un=null,Dt=se.next();it!==null&&!Dt.done;lt++,Dt=se.next()){it.index>lt?(un=it,it=null):un=it.sibling;var Mr=xe(te,it,Dt.value,Ae);if(Mr===null){it===null&&(it=un);break}n&&it&&Mr.alternate===null&&i(te,it),Y=g(Mr,Y,lt),nt===null?Ze=Mr:nt.sibling=Mr,nt=Mr,it=un}if(Dt.done)return o(te,it),Xt&&Br(te,lt),Ze;if(it===null){for(;!Dt.done;lt++,Dt=se.next())Dt=Ee(te,Dt.value,Ae),Dt!==null&&(Y=g(Dt,Y,lt),nt===null?Ze=Dt:nt.sibling=Dt,nt=Dt);return Xt&&Br(te,lt),Ze}for(it=c(te,it);!Dt.done;lt++,Dt=se.next())Dt=Oe(it,te,lt,Dt.value,Ae),Dt!==null&&(n&&Dt.alternate!==null&&it.delete(Dt.key===null?lt:Dt.key),Y=g(Dt,Y,lt),nt===null?Ze=Dt:nt.sibling=Dt,nt=Dt);return n&&it.forEach(function(s_){return i(te,s_)}),Xt&&Br(te,lt),Ze}function Zt(te,Y,se,Ae){if(typeof se=="object"&&se!==null&&se.type===k&&se.key===null&&(se=se.props.children),typeof se=="object"&&se!==null){switch(se.$$typeof){case Z:e:{for(var Ze=se.key,nt=Y;nt!==null;){if(nt.key===Ze){if(Ze=se.type,Ze===k){if(nt.tag===7){o(te,nt.sibling),Y=h(nt,se.props.children),Y.return=te,te=Y;break e}}else if(nt.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===W&&Gf(Ze)===nt.type){o(te,nt.sibling),Y=h(nt,se.props),Y.ref=Fo(te,nt,se),Y.return=te,te=Y;break e}o(te,nt);break}else i(te,nt);nt=nt.sibling}se.type===k?(Y=qr(se.props.children,te.mode,Ae,se.key),Y.return=te,te=Y):(Ae=fl(se.type,se.key,se.props,null,te.mode,Ae),Ae.ref=Fo(te,Y,se),Ae.return=te,te=Ae)}return T(te);case z:e:{for(nt=se.key;Y!==null;){if(Y.key===nt)if(Y.tag===4&&Y.stateNode.containerInfo===se.containerInfo&&Y.stateNode.implementation===se.implementation){o(te,Y.sibling),Y=h(Y,se.children||[]),Y.return=te,te=Y;break e}else{o(te,Y);break}else i(te,Y);Y=Y.sibling}Y=Hu(se,te.mode,Ae),Y.return=te,te=Y}return T(te);case W:return nt=se._init,Zt(te,Y,nt(se._payload),Ae)}if(Ve(se))return je(te,Y,se,Ae);if(q(se))return Ye(te,Y,se,Ae);Ga(te,se)}return typeof se=="string"&&se!==""||typeof se=="number"?(se=""+se,Y!==null&&Y.tag===6?(o(te,Y.sibling),Y=h(Y,se),Y.return=te,te=Y):(o(te,Y),Y=Bu(se,te.mode,Ae),Y.return=te,te=Y),T(te)):o(te,Y)}return Zt}var Cs=Wf(!0),jf=Wf(!1),Wa=dr(null),ja=null,bs=null,Kc=null;function Zc(){Kc=bs=ja=null}function Jc(n){var i=Wa.current;jt(Wa),n._currentValue=i}function Qc(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function Rs(n,i){ja=n,Kc=bs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function ii(n){var i=n._currentValue;if(Kc!==n)if(n={context:n,memoizedValue:i,next:null},bs===null){if(ja===null)throw Error(t(308));bs=n,ja.dependencies={lanes:0,firstContext:n}}else bs=bs.next=n;return i}var Hr=null;function eu(n){Hr===null?Hr=[n]:Hr.push(n)}function Xf(n,i,o,c){var h=i.interleaved;return h===null?(o.next=o,eu(i)):(o.next=h.next,h.next=o),i.interleaved=o,zi(n,c)}function zi(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var pr=!1;function tu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Yf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Bi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function mr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Rt&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,zi(n,o)}return h=c.interleaved,h===null?(i.next=i,eu(c)):(i.next=h.next,h.next=i),c.interleaved=i,zi(n,o)}function Xa(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,mc(n,o)}}function qf(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var h=null,g=null;if(o=o.firstBaseUpdate,o!==null){do{var T={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};g===null?h=g=T:g=g.next=T,o=o.next}while(o!==null);g===null?h=g=i:g=g.next=i}else h=g=i;o={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Ya(n,i,o,c){var h=n.updateQueue;pr=!1;var g=h.firstBaseUpdate,T=h.lastBaseUpdate,O=h.shared.pending;if(O!==null){h.shared.pending=null;var G=O,ae=G.next;G.next=null,T===null?g=ae:T.next=ae,T=G;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,O=Se.lastBaseUpdate,O!==T&&(O===null?Se.firstBaseUpdate=ae:O.next=ae,Se.lastBaseUpdate=G))}if(g!==null){var Ee=h.baseState;T=0,Se=ae=G=null,O=g;do{var xe=O.lane,Oe=O.eventTime;if((c&xe)===xe){Se!==null&&(Se=Se.next={eventTime:Oe,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var je=n,Ye=O;switch(xe=i,Oe=o,Ye.tag){case 1:if(je=Ye.payload,typeof je=="function"){Ee=je.call(Oe,Ee,xe);break e}Ee=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ye.payload,xe=typeof je=="function"?je.call(Oe,Ee,xe):je,xe==null)break e;Ee=$({},Ee,xe);break e;case 2:pr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,xe=h.effects,xe===null?h.effects=[O]:xe.push(O))}else Oe={eventTime:Oe,lane:xe,tag:O.tag,payload:O.payload,callback:O.callback,next:null},Se===null?(ae=Se=Oe,G=Ee):Se=Se.next=Oe,T|=xe;if(O=O.next,O===null){if(O=h.shared.pending,O===null)break;xe=O,O=xe.next,xe.next=null,h.lastBaseUpdate=xe,h.shared.pending=null}}while(!0);if(Se===null&&(G=Ee),h.baseState=G,h.firstBaseUpdate=ae,h.lastBaseUpdate=Se,i=h.shared.interleaved,i!==null){h=i;do T|=h.lane,h=h.next;while(h!==i)}else g===null&&(h.shared.lanes=0);Wr|=T,n.lanes=T,n.memoizedState=Ee}}function $f(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],h=c.callback;if(h!==null){if(c.callback=null,c=o,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var ko={},Ai=dr(ko),zo=dr(ko),Bo=dr(ko);function Vr(n){if(n===ko)throw Error(t(174));return n}function nu(n,i){switch(Bt(Bo,i),Bt(zo,n),Bt(Ai,ko),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:We(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=We(i,n)}jt(Ai),Bt(Ai,i)}function Ps(){jt(Ai),jt(zo),jt(Bo)}function Kf(n){Vr(Bo.current);var i=Vr(Ai.current),o=We(i,n.type);i!==o&&(Bt(zo,n),Bt(Ai,o))}function iu(n){zo.current===n&&(jt(Ai),jt(zo))}var Yt=dr(0);function qa(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ru=[];function su(){for(var n=0;n<ru.length;n++)ru[n]._workInProgressVersionPrimary=null;ru.length=0}var $a=C.ReactCurrentDispatcher,ou=C.ReactCurrentBatchConfig,Gr=0,qt=null,nn=null,ln=null,Ka=!1,Ho=!1,Vo=0,Cv=0;function yn(){throw Error(t(321))}function au(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!hi(n[o],i[o]))return!1;return!0}function lu(n,i,o,c,h,g){if(Gr=g,qt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,$a.current=n===null||n.memoizedState===null?Lv:Nv,n=o(c,h),Ho){g=0;do{if(Ho=!1,Vo=0,25<=g)throw Error(t(301));g+=1,ln=nn=null,i.updateQueue=null,$a.current=Dv,n=o(c,h)}while(Ho)}if($a.current=Qa,i=nn!==null&&nn.next!==null,Gr=0,ln=nn=qt=null,Ka=!1,i)throw Error(t(300));return n}function cu(){var n=Vo!==0;return Vo=0,n}function Ci(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?qt.memoizedState=ln=n:ln=ln.next=n,ln}function ri(){if(nn===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var i=ln===null?qt.memoizedState:ln.next;if(i!==null)ln=i,nn=n;else{if(n===null)throw Error(t(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},ln===null?qt.memoizedState=ln=n:ln=ln.next=n}return ln}function Go(n,i){return typeof i=="function"?i(n):i}function uu(n){var i=ri(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=nn,h=c.baseQueue,g=o.pending;if(g!==null){if(h!==null){var T=h.next;h.next=g.next,g.next=T}c.baseQueue=h=g,o.pending=null}if(h!==null){g=h.next,c=c.baseState;var O=T=null,G=null,ae=g;do{var Se=ae.lane;if((Gr&Se)===Se)G!==null&&(G=G.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:n(c,ae.action);else{var Ee={lane:Se,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};G===null?(O=G=Ee,T=c):G=G.next=Ee,qt.lanes|=Se,Wr|=Se}ae=ae.next}while(ae!==null&&ae!==g);G===null?T=c:G.next=O,hi(c,i.memoizedState)||(zn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=G,o.lastRenderedState=c}if(n=o.interleaved,n!==null){h=n;do g=h.lane,qt.lanes|=g,Wr|=g,h=h.next;while(h!==n)}else h===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function du(n){var i=ri(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,h=o.pending,g=i.memoizedState;if(h!==null){o.pending=null;var T=h=h.next;do g=n(g,T.action),T=T.next;while(T!==h);hi(g,i.memoizedState)||(zn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),o.lastRenderedState=g}return[g,c]}function Zf(){}function Jf(n,i){var o=qt,c=ri(),h=i(),g=!hi(c.memoizedState,h);if(g&&(c.memoizedState=h,zn=!0),c=c.queue,hu(tp.bind(null,o,c,n),[n]),c.getSnapshot!==i||g||ln!==null&&ln.memoizedState.tag&1){if(o.flags|=2048,Wo(9,ep.bind(null,o,c,h,i),void 0,null),cn===null)throw Error(t(349));(Gr&30)!==0||Qf(o,i,h)}return h}function Qf(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function ep(n,i,o,c){i.value=o,i.getSnapshot=c,np(i)&&ip(n)}function tp(n,i,o){return o(function(){np(i)&&ip(n)})}function np(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!hi(n,o)}catch{return!0}}function ip(n){var i=zi(n,1);i!==null&&vi(i,n,1,-1)}function rp(n){var i=Ci();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Go,lastRenderedState:n},i.queue=n,n=n.dispatch=Pv.bind(null,qt,n),[i.memoizedState,n]}function Wo(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function sp(){return ri().memoizedState}function Za(n,i,o,c){var h=Ci();qt.flags|=n,h.memoizedState=Wo(1|i,o,void 0,c===void 0?null:c)}function Ja(n,i,o,c){var h=ri();c=c===void 0?null:c;var g=void 0;if(nn!==null){var T=nn.memoizedState;if(g=T.destroy,c!==null&&au(c,T.deps)){h.memoizedState=Wo(i,o,g,c);return}}qt.flags|=n,h.memoizedState=Wo(1|i,o,g,c)}function op(n,i){return Za(8390656,8,n,i)}function hu(n,i){return Ja(2048,8,n,i)}function ap(n,i){return Ja(4,2,n,i)}function lp(n,i){return Ja(4,4,n,i)}function cp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function up(n,i,o){return o=o!=null?o.concat([n]):null,Ja(4,4,cp.bind(null,i,n),o)}function fu(){}function dp(n,i){var o=ri();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&au(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function hp(n,i){var o=ri();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&au(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function fp(n,i,o){return(Gr&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=o):(hi(o,i)||(o=Cn(),qt.lanes|=o,Wr|=o,n.baseState=!0),i)}function bv(n,i){var o=Ut;Ut=o!==0&&4>o?o:4,n(!0);var c=ou.transition;ou.transition={};try{n(!1),i()}finally{Ut=o,ou.transition=c}}function pp(){return ri().memoizedState}function Rv(n,i,o){var c=xr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},mp(n))gp(i,o);else if(o=Xf(n,i,o,c),o!==null){var h=Rn();vi(o,n,c,h),vp(o,i,c)}}function Pv(n,i,o){var c=xr(n),h={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(mp(n))gp(i,h);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var T=i.lastRenderedState,O=g(T,o);if(h.hasEagerState=!0,h.eagerState=O,hi(O,T)){var G=i.interleaved;G===null?(h.next=h,eu(i)):(h.next=G.next,G.next=h),i.interleaved=h;return}}catch{}finally{}o=Xf(n,i,h,c),o!==null&&(h=Rn(),vi(o,n,c,h),vp(o,i,c))}}function mp(n){var i=n.alternate;return n===qt||i!==null&&i===qt}function gp(n,i){Ho=Ka=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function vp(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,mc(n,o)}}var Qa={readContext:ii,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},Lv={readContext:ii,useCallback:function(n,i){return Ci().memoizedState=[n,i===void 0?null:i],n},useContext:ii,useEffect:op,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Za(4194308,4,cp.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Za(4194308,4,n,i)},useInsertionEffect:function(n,i){return Za(4,2,n,i)},useMemo:function(n,i){var o=Ci();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Ci();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Rv.bind(null,qt,n),[c.memoizedState,n]},useRef:function(n){var i=Ci();return n={current:n},i.memoizedState=n},useState:rp,useDebugValue:fu,useDeferredValue:function(n){return Ci().memoizedState=n},useTransition:function(){var n=rp(!1),i=n[0];return n=bv.bind(null,n[1]),Ci().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=qt,h=Ci();if(Xt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),cn===null)throw Error(t(349));(Gr&30)!==0||Qf(c,i,o)}h.memoizedState=o;var g={value:o,getSnapshot:i};return h.queue=g,op(tp.bind(null,c,g,n),[n]),c.flags|=2048,Wo(9,ep.bind(null,c,g,o,i),void 0,null),o},useId:function(){var n=Ci(),i=cn.identifierPrefix;if(Xt){var o=ki,c=Fi;o=(c&~(1<<32-ft(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Vo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Cv++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Nv={readContext:ii,useCallback:dp,useContext:ii,useEffect:hu,useImperativeHandle:up,useInsertionEffect:ap,useLayoutEffect:lp,useMemo:hp,useReducer:uu,useRef:sp,useState:function(){return uu(Go)},useDebugValue:fu,useDeferredValue:function(n){var i=ri();return fp(i,nn.memoizedState,n)},useTransition:function(){var n=uu(Go)[0],i=ri().memoizedState;return[n,i]},useMutableSource:Zf,useSyncExternalStore:Jf,useId:pp,unstable_isNewReconciler:!1},Dv={readContext:ii,useCallback:dp,useContext:ii,useEffect:hu,useImperativeHandle:up,useInsertionEffect:ap,useLayoutEffect:lp,useMemo:hp,useReducer:du,useRef:sp,useState:function(){return du(Go)},useDebugValue:fu,useDeferredValue:function(n){var i=ri();return nn===null?i.memoizedState=n:fp(i,nn.memoizedState,n)},useTransition:function(){var n=du(Go)[0],i=ri().memoizedState;return[n,i]},useMutableSource:Zf,useSyncExternalStore:Jf,useId:pp,unstable_isNewReconciler:!1};function pi(n,i){if(n&&n.defaultProps){i=$({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function pu(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:$({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var el={isMounted:function(n){return(n=n._reactInternals)?Ei(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Rn(),h=xr(n),g=Bi(c,h);g.payload=i,o!=null&&(g.callback=o),i=mr(n,g,h),i!==null&&(vi(i,n,h,c),Xa(i,n,h))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Rn(),h=xr(n),g=Bi(c,h);g.tag=1,g.payload=i,o!=null&&(g.callback=o),i=mr(n,g,h),i!==null&&(vi(i,n,h,c),Xa(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Rn(),c=xr(n),h=Bi(o,c);h.tag=2,i!=null&&(h.callback=i),i=mr(n,h,c),i!==null&&(vi(i,n,c,o),Xa(i,n,c))}};function _p(n,i,o,c,h,g,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,T):i.prototype&&i.prototype.isPureReactComponent?!Po(o,c)||!Po(h,g):!0}function xp(n,i,o){var c=!1,h=hr,g=i.contextType;return typeof g=="object"&&g!==null?g=ii(g):(h=kn(i)?kr:xn.current,c=i.contextTypes,g=(c=c!=null)?Es(n,h):hr),i=new i(o,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=el,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=g),i}function yp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&el.enqueueReplaceState(i,i.state,null)}function mu(n,i,o,c){var h=n.stateNode;h.props=o,h.state=n.memoizedState,h.refs={},tu(n);var g=i.contextType;typeof g=="object"&&g!==null?h.context=ii(g):(g=kn(i)?kr:xn.current,h.context=Es(n,g)),h.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(pu(n,i,g,o),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&el.enqueueReplaceState(h,h.state,null),Ya(n,o,h,c),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Ls(n,i){try{var o="",c=i;do o+=he(c),c=c.return;while(c);var h=o}catch(g){h=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:h,digest:null}}function gu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function vu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var Iv=typeof WeakMap=="function"?WeakMap:Map;function Sp(n,i,o){o=Bi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){al||(al=!0,Nu=c),vu(n,i)},o}function Mp(n,i,o){o=Bi(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;o.payload=function(){return c(h)},o.callback=function(){vu(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(o.callback=function(){vu(n,i),typeof c!="function"&&(vr===null?vr=new Set([this]):vr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),o}function Ep(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new Iv;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(o)||(h.add(o),n=qv.bind(null,n,i,o),i.then(n,n))}function wp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Tp(n,i,o,c,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Bi(-1,1),i.tag=2,mr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var Uv=C.ReactCurrentOwner,zn=!1;function bn(n,i,o,c){i.child=n===null?jf(i,null,o,c):Cs(i,n.child,o,c)}function Ap(n,i,o,c,h){o=o.render;var g=i.ref;return Rs(i,h),c=lu(n,i,o,c,g,h),o=cu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Hi(n,i,h)):(Xt&&o&&jc(i),i.flags|=1,bn(n,i,c,h),i.child)}function Cp(n,i,o,c,h){if(n===null){var g=o.type;return typeof g=="function"&&!zu(g)&&g.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=g,bp(n,i,g,c,h)):(n=fl(o.type,null,c,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&h)===0){var T=g.memoizedProps;if(o=o.compare,o=o!==null?o:Po,o(T,c)&&n.ref===i.ref)return Hi(n,i,h)}return i.flags|=1,n=Sr(g,c),n.ref=i.ref,n.return=i,i.child=n}function bp(n,i,o,c,h){if(n!==null){var g=n.memoizedProps;if(Po(g,c)&&n.ref===i.ref)if(zn=!1,i.pendingProps=c=g,(n.lanes&h)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,Hi(n,i,h)}return _u(n,i,o,c,h)}function Rp(n,i,o){var c=i.pendingProps,h=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Bt(Ds,Yn),Yn|=o;else{if((o&1073741824)===0)return n=g!==null?g.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Bt(Ds,Yn),Yn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:o,Bt(Ds,Yn),Yn|=c}else g!==null?(c=g.baseLanes|o,i.memoizedState=null):c=o,Bt(Ds,Yn),Yn|=c;return bn(n,i,h,o),i.child}function Pp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function _u(n,i,o,c,h){var g=kn(o)?kr:xn.current;return g=Es(i,g),Rs(i,h),o=lu(n,i,o,c,g,h),c=cu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Hi(n,i,h)):(Xt&&c&&jc(i),i.flags|=1,bn(n,i,o,h),i.child)}function Lp(n,i,o,c,h){if(kn(o)){var g=!0;ka(i)}else g=!1;if(Rs(i,h),i.stateNode===null)nl(n,i),xp(i,o,c),mu(i,o,c,h),c=!0;else if(n===null){var T=i.stateNode,O=i.memoizedProps;T.props=O;var G=T.context,ae=o.contextType;typeof ae=="object"&&ae!==null?ae=ii(ae):(ae=kn(o)?kr:xn.current,ae=Es(i,ae));var Se=o.getDerivedStateFromProps,Ee=typeof Se=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==c||G!==ae)&&yp(i,T,c,ae),pr=!1;var xe=i.memoizedState;T.state=xe,Ya(i,c,T,h),G=i.memoizedState,O!==c||xe!==G||Fn.current||pr?(typeof Se=="function"&&(pu(i,o,Se,c),G=i.memoizedState),(O=pr||_p(i,o,O,c,xe,G,ae))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),T.props=c,T.state=G,T.context=ae,c=O):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,Yf(n,i),O=i.memoizedProps,ae=i.type===i.elementType?O:pi(i.type,O),T.props=ae,Ee=i.pendingProps,xe=T.context,G=o.contextType,typeof G=="object"&&G!==null?G=ii(G):(G=kn(o)?kr:xn.current,G=Es(i,G));var Oe=o.getDerivedStateFromProps;(Se=typeof Oe=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==Ee||xe!==G)&&yp(i,T,c,G),pr=!1,xe=i.memoizedState,T.state=xe,Ya(i,c,T,h);var je=i.memoizedState;O!==Ee||xe!==je||Fn.current||pr?(typeof Oe=="function"&&(pu(i,o,Oe,c),je=i.memoizedState),(ae=pr||_p(i,o,ae,c,xe,je,G)||!1)?(Se||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,je,G),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,je,G)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=je),T.props=c,T.state=je,T.context=G,c=ae):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),c=!1)}return xu(n,i,o,c,g,h)}function xu(n,i,o,c,h,g){Pp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return h&&Of(i,o,!1),Hi(n,i,g);c=i.stateNode,Uv.current=i;var O=T&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Cs(i,n.child,null,g),i.child=Cs(i,null,O,g)):bn(n,i,O,g),i.memoizedState=c.state,h&&Of(i,o,!0),i.child}function Np(n){var i=n.stateNode;i.pendingContext?If(n,i.pendingContext,i.pendingContext!==i.context):i.context&&If(n,i.context,!1),nu(n,i.containerInfo)}function Dp(n,i,o,c,h){return As(),$c(h),i.flags|=256,bn(n,i,o,c),i.child}var yu={dehydrated:null,treeContext:null,retryLane:0};function Su(n){return{baseLanes:n,cachePool:null,transitions:null}}function Ip(n,i,o){var c=i.pendingProps,h=Yt.current,g=!1,T=(i.flags&128)!==0,O;if((O=T)||(O=n!==null&&n.memoizedState===null?!1:(h&2)!==0),O?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Bt(Yt,h&1),n===null)return qc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,g?(c=i.mode,g=i.child,T={mode:"hidden",children:T},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=T):g=pl(T,c,0,null),n=qr(n,c,o,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=Su(o),i.memoizedState=yu,n):Mu(i,T));if(h=n.memoizedState,h!==null&&(O=h.dehydrated,O!==null))return Ov(n,i,T,c,O,h,o);if(g){g=c.fallback,T=i.mode,h=n.child,O=h.sibling;var G={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=Sr(h,G),c.subtreeFlags=h.subtreeFlags&14680064),O!==null?g=Sr(O,g):(g=qr(g,T,o,null),g.flags|=2),g.return=i,c.return=i,c.sibling=g,i.child=c,c=g,g=i.child,T=n.child.memoizedState,T=T===null?Su(o):{baseLanes:T.baseLanes|o,cachePool:null,transitions:T.transitions},g.memoizedState=T,g.childLanes=n.childLanes&~o,i.memoizedState=yu,c}return g=n.child,n=g.sibling,c=Sr(g,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function Mu(n,i){return i=pl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function tl(n,i,o,c){return c!==null&&$c(c),Cs(i,n.child,null,o),n=Mu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Ov(n,i,o,c,h,g,T){if(o)return i.flags&256?(i.flags&=-257,c=gu(Error(t(422))),tl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=c.fallback,h=i.mode,c=pl({mode:"visible",children:c.children},h,0,null),g=qr(g,h,T,null),g.flags|=2,c.return=i,g.return=i,c.sibling=g,i.child=c,(i.mode&1)!==0&&Cs(i,n.child,null,T),i.child.memoizedState=Su(T),i.memoizedState=yu,g);if((i.mode&1)===0)return tl(n,i,T,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var O=c.dgst;return c=O,g=Error(t(419)),c=gu(g,c,void 0),tl(n,i,T,c)}if(O=(T&n.childLanes)!==0,zn||O){if(c=cn,c!==null){switch(T&-T){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|T))!==0?0:h,h!==0&&h!==g.retryLane&&(g.retryLane=h,zi(n,h),vi(c,n,h,-1))}return ku(),c=gu(Error(t(421))),tl(n,i,T,c)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=$v.bind(null,n),h._reactRetry=i,null):(n=g.treeContext,Xn=ur(h.nextSibling),jn=i,Xt=!0,fi=null,n!==null&&(ti[ni++]=Fi,ti[ni++]=ki,ti[ni++]=zr,Fi=n.id,ki=n.overflow,zr=i),i=Mu(i,c.children),i.flags|=4096,i)}function Up(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Qc(n.return,i,o)}function Eu(n,i,o,c,h){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:h}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=o,g.tailMode=h)}function Op(n,i,o){var c=i.pendingProps,h=c.revealOrder,g=c.tail;if(bn(n,i,c.children,o),c=Yt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Up(n,o,i);else if(n.tag===19)Up(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Bt(Yt,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(o=i.child,h=null;o!==null;)n=o.alternate,n!==null&&qa(n)===null&&(h=o),o=o.sibling;o=h,o===null?(h=i.child,i.child=null):(h=o.sibling,o.sibling=null),Eu(i,!1,h,o,g);break;case"backwards":for(o=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&qa(n)===null){i.child=h;break}n=h.sibling,h.sibling=o,o=h,h=n}Eu(i,!0,o,null,g);break;case"together":Eu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function nl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Hi(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Wr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=Sr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=Sr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Fv(n,i,o){switch(i.tag){case 3:Np(i),As();break;case 5:Kf(i);break;case 1:kn(i.type)&&ka(i);break;case 4:nu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;Bt(Wa,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Bt(Yt,Yt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?Ip(n,i,o):(Bt(Yt,Yt.current&1),n=Hi(n,i,o),n!==null?n.sibling:null);Bt(Yt,Yt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Op(n,i,o);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Bt(Yt,Yt.current),c)break;return null;case 22:case 23:return i.lanes=0,Rp(n,i,o)}return Hi(n,i,o)}var Fp,wu,kp,zp;Fp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},wu=function(){},kp=function(n,i,o,c){var h=n.memoizedProps;if(h!==c){n=i.stateNode,Vr(Ai.current);var g=null;switch(o){case"input":h=K(n,h),c=K(n,c),g=[];break;case"select":h=$({},h,{value:void 0}),c=$({},c,{value:void 0}),g=[];break;case"textarea":h=A(n,h),c=A(n,c),g=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ua)}ht(o,c);var T;o=null;for(ae in h)if(!c.hasOwnProperty(ae)&&h.hasOwnProperty(ae)&&h[ae]!=null)if(ae==="style"){var O=h[ae];for(T in O)O.hasOwnProperty(T)&&(o||(o={}),o[T]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(a.hasOwnProperty(ae)?g||(g=[]):(g=g||[]).push(ae,null));for(ae in c){var G=c[ae];if(O=h!=null?h[ae]:void 0,c.hasOwnProperty(ae)&&G!==O&&(G!=null||O!=null))if(ae==="style")if(O){for(T in O)!O.hasOwnProperty(T)||G&&G.hasOwnProperty(T)||(o||(o={}),o[T]="");for(T in G)G.hasOwnProperty(T)&&O[T]!==G[T]&&(o||(o={}),o[T]=G[T])}else o||(g||(g=[]),g.push(ae,o)),o=G;else ae==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,O=O?O.__html:void 0,G!=null&&O!==G&&(g=g||[]).push(ae,G)):ae==="children"?typeof G!="string"&&typeof G!="number"||(g=g||[]).push(ae,""+G):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(a.hasOwnProperty(ae)?(G!=null&&ae==="onScroll"&&Wt("scroll",n),g||O===G||(g=[])):(g=g||[]).push(ae,G))}o&&(g=g||[]).push("style",o);var ae=g;(i.updateQueue=ae)&&(i.flags|=4)}},zp=function(n,i,o,c){o!==c&&(i.flags|=4)};function jo(n,i){if(!Xt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Sn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function kv(n,i,o){var c=i.pendingProps;switch(Xc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(i),null;case 1:return kn(i.type)&&Fa(),Sn(i),null;case 3:return c=i.stateNode,Ps(),jt(Fn),jt(xn),su(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Va(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,fi!==null&&(Uu(fi),fi=null))),wu(n,i),Sn(i),null;case 5:iu(i);var h=Vr(Bo.current);if(o=i.type,n!==null&&i.stateNode!=null)kp(n,i,o,c,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Sn(i),null}if(n=Vr(Ai.current),Va(i)){c=i.stateNode,o=i.type;var g=i.memoizedProps;switch(c[Ti]=i,c[Uo]=g,n=(i.mode&1)!==0,o){case"dialog":Wt("cancel",c),Wt("close",c);break;case"iframe":case"object":case"embed":Wt("load",c);break;case"video":case"audio":for(h=0;h<No.length;h++)Wt(No[h],c);break;case"source":Wt("error",c);break;case"img":case"image":case"link":Wt("error",c),Wt("load",c);break;case"details":Wt("toggle",c);break;case"input":ye(c,g),Wt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},Wt("invalid",c);break;case"textarea":re(c,g),Wt("invalid",c)}ht(o,g),h=null;for(var T in g)if(g.hasOwnProperty(T)){var O=g[T];T==="children"?typeof O=="string"?c.textContent!==O&&(g.suppressHydrationWarning!==!0&&Ia(c.textContent,O,n),h=["children",O]):typeof O=="number"&&c.textContent!==""+O&&(g.suppressHydrationWarning!==!0&&Ia(c.textContent,O,n),h=["children",""+O]):a.hasOwnProperty(T)&&O!=null&&T==="onScroll"&&Wt("scroll",c)}switch(o){case"input":At(c),He(c,g,!0);break;case"textarea":At(c),_e(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=Ua)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=fe(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(o,{is:c.is}):(n=T.createElement(o),o==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,o),n[Ti]=i,n[Uo]=c,Fp(n,i,!1,!1),i.stateNode=n;e:{switch(T=ot(o,c),o){case"dialog":Wt("cancel",n),Wt("close",n),h=c;break;case"iframe":case"object":case"embed":Wt("load",n),h=c;break;case"video":case"audio":for(h=0;h<No.length;h++)Wt(No[h],n);h=c;break;case"source":Wt("error",n),h=c;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),h=c;break;case"details":Wt("toggle",n),h=c;break;case"input":ye(n,c),h=K(n,c),Wt("invalid",n);break;case"option":h=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},h=$({},c,{value:void 0}),Wt("invalid",n);break;case"textarea":re(n,c),h=A(n,c),Wt("invalid",n);break;default:h=c}ht(o,h),O=h;for(g in O)if(O.hasOwnProperty(g)){var G=O[g];g==="style"?st(n,G):g==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Fe(n,G)):g==="children"?typeof G=="string"?(o!=="textarea"||G!=="")&&dt(n,G):typeof G=="number"&&dt(n,""+G):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(a.hasOwnProperty(g)?G!=null&&g==="onScroll"&&Wt("scroll",n):G!=null&&N(n,g,G,T))}switch(o){case"input":At(n),He(n,c,!1);break;case"textarea":At(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ce(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?I(n,!!c.multiple,g,!1):c.defaultValue!=null&&I(n,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=Ua)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Sn(i),null;case 6:if(n&&i.stateNode!=null)zp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Vr(Bo.current),Vr(Ai.current),Va(i)){if(c=i.stateNode,o=i.memoizedProps,c[Ti]=i,(g=c.nodeValue!==o)&&(n=jn,n!==null))switch(n.tag){case 3:Ia(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ia(c.nodeValue,o,(n.mode&1)!==0)}g&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Ti]=i,i.stateNode=c}return Sn(i),null;case 13:if(jt(Yt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Xt&&Xn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Vf(),As(),i.flags|=98560,g=!1;else if(g=Va(i),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Ti]=i}else As(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Sn(i),g=!1}else fi!==null&&(Uu(fi),fi=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Yt.current&1)!==0?rn===0&&(rn=3):ku())),i.updateQueue!==null&&(i.flags|=4),Sn(i),null);case 4:return Ps(),wu(n,i),n===null&&Do(i.stateNode.containerInfo),Sn(i),null;case 10:return Jc(i.type._context),Sn(i),null;case 17:return kn(i.type)&&Fa(),Sn(i),null;case 19:if(jt(Yt),g=i.memoizedState,g===null)return Sn(i),null;if(c=(i.flags&128)!==0,T=g.rendering,T===null)if(c)jo(g,!1);else{if(rn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=qa(n),T!==null){for(i.flags|=128,jo(g,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)g=o,n=c,g.flags&=14680066,T=g.alternate,T===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=T.childLanes,g.lanes=T.lanes,g.child=T.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=T.memoizedProps,g.memoizedState=T.memoizedState,g.updateQueue=T.updateQueue,g.type=T.type,n=T.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Bt(Yt,Yt.current&1|2),i.child}n=n.sibling}g.tail!==null&&Te()>Is&&(i.flags|=128,c=!0,jo(g,!1),i.lanes=4194304)}else{if(!c)if(n=qa(T),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),jo(g,!0),g.tail===null&&g.tailMode==="hidden"&&!T.alternate&&!Xt)return Sn(i),null}else 2*Te()-g.renderingStartTime>Is&&o!==1073741824&&(i.flags|=128,c=!0,jo(g,!1),i.lanes=4194304);g.isBackwards?(T.sibling=i.child,i.child=T):(o=g.last,o!==null?o.sibling=T:i.child=T,g.last=T)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=Te(),i.sibling=null,o=Yt.current,Bt(Yt,c?o&1|2:o&1),i):(Sn(i),null);case 22:case 23:return Fu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Yn&1073741824)!==0&&(Sn(i),i.subtreeFlags&6&&(i.flags|=8192)):Sn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function zv(n,i){switch(Xc(i),i.tag){case 1:return kn(i.type)&&Fa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ps(),jt(Fn),jt(xn),su(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return iu(i),null;case 13:if(jt(Yt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));As()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return jt(Yt),null;case 4:return Ps(),null;case 10:return Jc(i.type._context),null;case 22:case 23:return Fu(),null;case 24:return null;default:return null}}var il=!1,Mn=!1,Bv=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function Ns(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){$t(n,i,c)}else o.current=null}function Tu(n,i,o){try{o()}catch(c){$t(n,i,c)}}var Bp=!1;function Hv(n,i){if(Fc=Ea,n=_f(),Rc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{o.nodeType,g.nodeType}catch{o=null;break e}var T=0,O=-1,G=-1,ae=0,Se=0,Ee=n,xe=null;t:for(;;){for(var Oe;Ee!==o||h!==0&&Ee.nodeType!==3||(O=T+h),Ee!==g||c!==0&&Ee.nodeType!==3||(G=T+c),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(Oe=Ee.firstChild)!==null;)xe=Ee,Ee=Oe;for(;;){if(Ee===n)break t;if(xe===o&&++ae===h&&(O=T),xe===g&&++Se===c&&(G=T),(Oe=Ee.nextSibling)!==null)break;Ee=xe,xe=Ee.parentNode}Ee=Oe}o=O===-1||G===-1?null:{start:O,end:G}}else o=null}o=o||{start:0,end:0}}else o=null;for(kc={focusedElem:n,selectionRange:o},Ea=!1,Ge=i;Ge!==null;)if(i=Ge,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ge=n;else for(;Ge!==null;){i=Ge;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ye=je.memoizedProps,Zt=je.memoizedState,te=i.stateNode,Y=te.getSnapshotBeforeUpdate(i.elementType===i.type?Ye:pi(i.type,Ye),Zt);te.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var se=i.stateNode.containerInfo;se.nodeType===1?se.textContent="":se.nodeType===9&&se.documentElement&&se.removeChild(se.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){$t(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ge=n;break}Ge=i.return}return je=Bp,Bp=!1,je}function Xo(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&n)===n){var g=h.destroy;h.destroy=void 0,g!==void 0&&Tu(i,o,g)}h=h.next}while(h!==c)}}function rl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function Au(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Hp(n){var i=n.alternate;i!==null&&(n.alternate=null,Hp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ti],delete i[Uo],delete i[Vc],delete i[Ev],delete i[wv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Vp(n){return n.tag===5||n.tag===3||n.tag===4}function Gp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Vp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Cu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Ua));else if(c!==4&&(n=n.child,n!==null))for(Cu(n,i,o),n=n.sibling;n!==null;)Cu(n,i,o),n=n.sibling}function bu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(bu(n,i,o),n=n.sibling;n!==null;)bu(n,i,o),n=n.sibling}var fn=null,mi=!1;function gr(n,i,o){for(o=o.child;o!==null;)Wp(n,i,o),o=o.sibling}function Wp(n,i,o){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(It,o)}catch{}switch(o.tag){case 5:Mn||Ns(o,i);case 6:var c=fn,h=mi;fn=null,gr(n,i,o),fn=c,mi=h,fn!==null&&(mi?(n=fn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):fn.removeChild(o.stateNode));break;case 18:fn!==null&&(mi?(n=fn,o=o.stateNode,n.nodeType===8?Hc(n.parentNode,o):n.nodeType===1&&Hc(n,o),wo(n)):Hc(fn,o.stateNode));break;case 4:c=fn,h=mi,fn=o.stateNode.containerInfo,mi=!0,gr(n,i,o),fn=c,mi=h;break;case 0:case 11:case 14:case 15:if(!Mn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var g=h,T=g.destroy;g=g.tag,T!==void 0&&((g&2)!==0||(g&4)!==0)&&Tu(o,i,T),h=h.next}while(h!==c)}gr(n,i,o);break;case 1:if(!Mn&&(Ns(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(O){$t(o,i,O)}gr(n,i,o);break;case 21:gr(n,i,o);break;case 22:o.mode&1?(Mn=(c=Mn)||o.memoizedState!==null,gr(n,i,o),Mn=c):gr(n,i,o);break;default:gr(n,i,o)}}function jp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new Bv),i.forEach(function(c){var h=Kv.bind(null,n,c);o.has(c)||(o.add(c),c.then(h,h))})}}function gi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c];try{var g=n,T=i,O=T;e:for(;O!==null;){switch(O.tag){case 5:fn=O.stateNode,mi=!1;break e;case 3:fn=O.stateNode.containerInfo,mi=!0;break e;case 4:fn=O.stateNode.containerInfo,mi=!0;break e}O=O.return}if(fn===null)throw Error(t(160));Wp(g,T,h),fn=null,mi=!1;var G=h.alternate;G!==null&&(G.return=null),h.return=null}catch(ae){$t(h,i,ae)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Xp(i,n),i=i.sibling}function Xp(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(i,n),bi(n),c&4){try{Xo(3,n,n.return),rl(3,n)}catch(Ye){$t(n,n.return,Ye)}try{Xo(5,n,n.return)}catch(Ye){$t(n,n.return,Ye)}}break;case 1:gi(i,n),bi(n),c&512&&o!==null&&Ns(o,o.return);break;case 5:if(gi(i,n),bi(n),c&512&&o!==null&&Ns(o,o.return),n.flags&32){var h=n.stateNode;try{dt(h,"")}catch(Ye){$t(n,n.return,Ye)}}if(c&4&&(h=n.stateNode,h!=null)){var g=n.memoizedProps,T=o!==null?o.memoizedProps:g,O=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{O==="input"&&g.type==="radio"&&g.name!=null&&Be(h,g),ot(O,T);var ae=ot(O,g);for(T=0;T<G.length;T+=2){var Se=G[T],Ee=G[T+1];Se==="style"?st(h,Ee):Se==="dangerouslySetInnerHTML"?Fe(h,Ee):Se==="children"?dt(h,Ee):N(h,Se,Ee,ae)}switch(O){case"input":et(h,g);break;case"textarea":ge(h,g);break;case"select":var xe=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!g.multiple;var Oe=g.value;Oe!=null?I(h,!!g.multiple,Oe,!1):xe!==!!g.multiple&&(g.defaultValue!=null?I(h,!!g.multiple,g.defaultValue,!0):I(h,!!g.multiple,g.multiple?[]:"",!1))}h[Uo]=g}catch(Ye){$t(n,n.return,Ye)}}break;case 6:if(gi(i,n),bi(n),c&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,g=n.memoizedProps;try{h.nodeValue=g}catch(Ye){$t(n,n.return,Ye)}}break;case 3:if(gi(i,n),bi(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{wo(i.containerInfo)}catch(Ye){$t(n,n.return,Ye)}break;case 4:gi(i,n),bi(n);break;case 13:gi(i,n),bi(n),h=n.child,h.flags&8192&&(g=h.memoizedState!==null,h.stateNode.isHidden=g,!g||h.alternate!==null&&h.alternate.memoizedState!==null||(Lu=Te())),c&4&&jp(n);break;case 22:if(Se=o!==null&&o.memoizedState!==null,n.mode&1?(Mn=(ae=Mn)||Se,gi(i,n),Mn=ae):gi(i,n),bi(n),c&8192){if(ae=n.memoizedState!==null,(n.stateNode.isHidden=ae)&&!Se&&(n.mode&1)!==0)for(Ge=n,Se=n.child;Se!==null;){for(Ee=Ge=Se;Ge!==null;){switch(xe=Ge,Oe=xe.child,xe.tag){case 0:case 11:case 14:case 15:Xo(4,xe,xe.return);break;case 1:Ns(xe,xe.return);var je=xe.stateNode;if(typeof je.componentWillUnmount=="function"){c=xe,o=xe.return;try{i=c,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(Ye){$t(c,o,Ye)}}break;case 5:Ns(xe,xe.return);break;case 22:if(xe.memoizedState!==null){$p(Ee);continue}}Oe!==null?(Oe.return=xe,Ge=Oe):$p(Ee)}Se=Se.sibling}e:for(Se=null,Ee=n;;){if(Ee.tag===5){if(Se===null){Se=Ee;try{h=Ee.stateNode,ae?(g=h.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(O=Ee.stateNode,G=Ee.memoizedProps.style,T=G!=null&&G.hasOwnProperty("display")?G.display:null,O.style.display=tt("display",T))}catch(Ye){$t(n,n.return,Ye)}}}else if(Ee.tag===6){if(Se===null)try{Ee.stateNode.nodeValue=ae?"":Ee.memoizedProps}catch(Ye){$t(n,n.return,Ye)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;Se===Ee&&(Se=null),Ee=Ee.return}Se===Ee&&(Se=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:gi(i,n),bi(n),c&4&&jp(n);break;case 21:break;default:gi(i,n),bi(n)}}function bi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Vp(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(dt(h,""),c.flags&=-33);var g=Gp(n);bu(n,g,h);break;case 3:case 4:var T=c.stateNode.containerInfo,O=Gp(n);Cu(n,O,T);break;default:throw Error(t(161))}}catch(G){$t(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Vv(n,i,o){Ge=n,Yp(n)}function Yp(n,i,o){for(var c=(n.mode&1)!==0;Ge!==null;){var h=Ge,g=h.child;if(h.tag===22&&c){var T=h.memoizedState!==null||il;if(!T){var O=h.alternate,G=O!==null&&O.memoizedState!==null||Mn;O=il;var ae=Mn;if(il=T,(Mn=G)&&!ae)for(Ge=h;Ge!==null;)T=Ge,G=T.child,T.tag===22&&T.memoizedState!==null?Kp(h):G!==null?(G.return=T,Ge=G):Kp(h);for(;g!==null;)Ge=g,Yp(g),g=g.sibling;Ge=h,il=O,Mn=ae}qp(n)}else(h.subtreeFlags&8772)!==0&&g!==null?(g.return=h,Ge=g):qp(n)}}function qp(n){for(;Ge!==null;){var i=Ge;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Mn||rl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Mn)if(o===null)c.componentDidMount();else{var h=i.elementType===i.type?o.memoizedProps:pi(i.type,o.memoizedProps);c.componentDidUpdate(h,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&$f(i,g,c);break;case 3:var T=i.updateQueue;if(T!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}$f(i,T,o)}break;case 5:var O=i.stateNode;if(o===null&&i.flags&4){o=O;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&o.focus();break;case"img":G.src&&(o.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ae=i.alternate;if(ae!==null){var Se=ae.memoizedState;if(Se!==null){var Ee=Se.dehydrated;Ee!==null&&wo(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Mn||i.flags&512&&Au(i)}catch(xe){$t(i,i.return,xe)}}if(i===n){Ge=null;break}if(o=i.sibling,o!==null){o.return=i.return,Ge=o;break}Ge=i.return}}function $p(n){for(;Ge!==null;){var i=Ge;if(i===n){Ge=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Ge=o;break}Ge=i.return}}function Kp(n){for(;Ge!==null;){var i=Ge;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{rl(4,i)}catch(G){$t(i,o,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(G){$t(i,h,G)}}var g=i.return;try{Au(i)}catch(G){$t(i,g,G)}break;case 5:var T=i.return;try{Au(i)}catch(G){$t(i,T,G)}}}catch(G){$t(i,i.return,G)}if(i===n){Ge=null;break}var O=i.sibling;if(O!==null){O.return=i.return,Ge=O;break}Ge=i.return}}var Gv=Math.ceil,sl=C.ReactCurrentDispatcher,Ru=C.ReactCurrentOwner,si=C.ReactCurrentBatchConfig,Rt=0,cn=null,Jt=null,pn=0,Yn=0,Ds=dr(0),rn=0,Yo=null,Wr=0,ol=0,Pu=0,qo=null,Bn=null,Lu=0,Is=1/0,Vi=null,al=!1,Nu=null,vr=null,ll=!1,_r=null,cl=0,$o=0,Du=null,ul=-1,dl=0;function Rn(){return(Rt&6)!==0?Te():ul!==-1?ul:ul=Te()}function xr(n){return(n.mode&1)===0?1:(Rt&2)!==0&&pn!==0?pn&-pn:Av.transition!==null?(dl===0&&(dl=Cn()),dl):(n=Ut,n!==0||(n=window.event,n=n===void 0?16:Zh(n.type)),n)}function vi(n,i,o,c){if(50<$o)throw $o=0,Du=null,Error(t(185));On(n,o,c),((Rt&2)===0||n!==cn)&&(n===cn&&((Rt&2)===0&&(ol|=o),rn===4&&yr(n,pn)),Hn(n,c),o===1&&Rt===0&&(i.mode&1)===0&&(Is=Te()+500,za&&fr()))}function Hn(n,i){var o=n.callbackNode;Qn(n,i);var c=wi(n,n===cn?pn:0);if(c===0)o!==null&&ce(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&ce(o),i===1)n.tag===0?Tv(Jp.bind(null,n)):Ff(Jp.bind(null,n)),Sv(function(){(Rt&6)===0&&fr()}),o=null;else{switch(Gh(c)){case 1:o=Xe;break;case 4:o=at;break;case 16:o=ct;break;case 536870912:o=wt;break;default:o=ct}o=om(o,Zp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Zp(n,i){if(ul=-1,dl=0,(Rt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Us()&&n.callbackNode!==o)return null;var c=wi(n,n===cn?pn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=hl(n,c);else{i=c;var h=Rt;Rt|=2;var g=em();(cn!==n||pn!==i)&&(Vi=null,Is=Te()+500,Xr(n,i));do try{Xv();break}catch(O){Qp(n,O)}while(!0);Zc(),sl.current=g,Rt=h,Jt!==null?i=0:(cn=null,pn=0,i=rn)}if(i!==0){if(i===2&&(h=Ii(n),h!==0&&(c=h,i=Iu(n,h))),i===1)throw o=Yo,Xr(n,0),yr(n,c),Hn(n,Te()),o;if(i===6)yr(n,c);else{if(h=n.current.alternate,(c&30)===0&&!Wv(h)&&(i=hl(n,c),i===2&&(g=Ii(n),g!==0&&(c=g,i=Iu(n,g))),i===1))throw o=Yo,Xr(n,0),yr(n,c),Hn(n,Te()),o;switch(n.finishedWork=h,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Yr(n,Bn,Vi);break;case 3:if(yr(n,c),(c&130023424)===c&&(i=Lu+500-Te(),10<i)){if(wi(n,0)!==0)break;if(h=n.suspendedLanes,(h&c)!==c){Rn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=Bc(Yr.bind(null,n,Bn,Vi),i);break}Yr(n,Bn,Vi);break;case 4:if(yr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,h=-1;0<c;){var T=31-ft(c);g=1<<T,T=i[T],T>h&&(h=T),c&=~g}if(c=h,c=Te()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Gv(c/1960))-c,10<c){n.timeoutHandle=Bc(Yr.bind(null,n,Bn,Vi),c);break}Yr(n,Bn,Vi);break;case 5:Yr(n,Bn,Vi);break;default:throw Error(t(329))}}}return Hn(n,Te()),n.callbackNode===o?Zp.bind(null,n):null}function Iu(n,i){var o=qo;return n.current.memoizedState.isDehydrated&&(Xr(n,i).flags|=256),n=hl(n,i),n!==2&&(i=Bn,Bn=o,i!==null&&Uu(i)),n}function Uu(n){Bn===null?Bn=n:Bn.push.apply(Bn,n)}function Wv(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var h=o[c],g=h.getSnapshot;h=h.value;try{if(!hi(g(),h))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function yr(n,i){for(i&=~Pu,i&=~ol,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-ft(i),c=1<<o;n[o]=-1,i&=~c}}function Jp(n){if((Rt&6)!==0)throw Error(t(327));Us();var i=wi(n,0);if((i&1)===0)return Hn(n,Te()),null;var o=hl(n,i);if(n.tag!==0&&o===2){var c=Ii(n);c!==0&&(i=c,o=Iu(n,c))}if(o===1)throw o=Yo,Xr(n,0),yr(n,i),Hn(n,Te()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Yr(n,Bn,Vi),Hn(n,Te()),null}function Ou(n,i){var o=Rt;Rt|=1;try{return n(i)}finally{Rt=o,Rt===0&&(Is=Te()+500,za&&fr())}}function jr(n){_r!==null&&_r.tag===0&&(Rt&6)===0&&Us();var i=Rt;Rt|=1;var o=si.transition,c=Ut;try{if(si.transition=null,Ut=1,n)return n()}finally{Ut=c,si.transition=o,Rt=i,(Rt&6)===0&&fr()}}function Fu(){Yn=Ds.current,jt(Ds)}function Xr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,yv(o)),Jt!==null)for(o=Jt.return;o!==null;){var c=o;switch(Xc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Fa();break;case 3:Ps(),jt(Fn),jt(xn),su();break;case 5:iu(c);break;case 4:Ps();break;case 13:jt(Yt);break;case 19:jt(Yt);break;case 10:Jc(c.type._context);break;case 22:case 23:Fu()}o=o.return}if(cn=n,Jt=n=Sr(n.current,null),pn=Yn=i,rn=0,Yo=null,Pu=ol=Wr=0,Bn=qo=null,Hr!==null){for(i=0;i<Hr.length;i++)if(o=Hr[i],c=o.interleaved,c!==null){o.interleaved=null;var h=c.next,g=o.pending;if(g!==null){var T=g.next;g.next=h,c.next=T}o.pending=c}Hr=null}return n}function Qp(n,i){do{var o=Jt;try{if(Zc(),$a.current=Qa,Ka){for(var c=qt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Ka=!1}if(Gr=0,ln=nn=qt=null,Ho=!1,Vo=0,Ru.current=null,o===null||o.return===null){rn=1,Yo=i,Jt=null;break}e:{var g=n,T=o.return,O=o,G=i;if(i=pn,O.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ae=G,Se=O,Ee=Se.tag;if((Se.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var xe=Se.alternate;xe?(Se.updateQueue=xe.updateQueue,Se.memoizedState=xe.memoizedState,Se.lanes=xe.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var Oe=wp(T);if(Oe!==null){Oe.flags&=-257,Tp(Oe,T,O,g,i),Oe.mode&1&&Ep(g,ae,i),i=Oe,G=ae;var je=i.updateQueue;if(je===null){var Ye=new Set;Ye.add(G),i.updateQueue=Ye}else je.add(G);break e}else{if((i&1)===0){Ep(g,ae,i),ku();break e}G=Error(t(426))}}else if(Xt&&O.mode&1){var Zt=wp(T);if(Zt!==null){(Zt.flags&65536)===0&&(Zt.flags|=256),Tp(Zt,T,O,g,i),$c(Ls(G,O));break e}}g=G=Ls(G,O),rn!==4&&(rn=2),qo===null?qo=[g]:qo.push(g),g=T;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var te=Sp(g,G,i);qf(g,te);break e;case 1:O=G;var Y=g.type,se=g.stateNode;if((g.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||se!==null&&typeof se.componentDidCatch=="function"&&(vr===null||!vr.has(se)))){g.flags|=65536,i&=-i,g.lanes|=i;var Ae=Mp(g,O,i);qf(g,Ae);break e}}g=g.return}while(g!==null)}nm(o)}catch(Ze){i=Ze,Jt===o&&o!==null&&(Jt=o=o.return);continue}break}while(!0)}function em(){var n=sl.current;return sl.current=Qa,n===null?Qa:n}function ku(){(rn===0||rn===3||rn===2)&&(rn=4),cn===null||(Wr&268435455)===0&&(ol&268435455)===0||yr(cn,pn)}function hl(n,i){var o=Rt;Rt|=2;var c=em();(cn!==n||pn!==i)&&(Vi=null,Xr(n,i));do try{jv();break}catch(h){Qp(n,h)}while(!0);if(Zc(),Rt=o,sl.current=c,Jt!==null)throw Error(t(261));return cn=null,pn=0,rn}function jv(){for(;Jt!==null;)tm(Jt)}function Xv(){for(;Jt!==null&&!Q();)tm(Jt)}function tm(n){var i=sm(n.alternate,n,Yn);n.memoizedProps=n.pendingProps,i===null?nm(n):Jt=i,Ru.current=null}function nm(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=kv(o,i,Yn),o!==null){Jt=o;return}}else{if(o=zv(o,i),o!==null){o.flags&=32767,Jt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,Jt=null;return}}if(i=i.sibling,i!==null){Jt=i;return}Jt=i=n}while(i!==null);rn===0&&(rn=5)}function Yr(n,i,o){var c=Ut,h=si.transition;try{si.transition=null,Ut=1,Yv(n,i,o,c)}finally{si.transition=h,Ut=c}return null}function Yv(n,i,o,c){do Us();while(_r!==null);if((Rt&6)!==0)throw Error(t(327));o=n.finishedWork;var h=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=o.lanes|o.childLanes;if(ya(n,g),n===cn&&(Jt=cn=null,pn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ll||(ll=!0,om(ct,function(){return Us(),null})),g=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||g){g=si.transition,si.transition=null;var T=Ut;Ut=1;var O=Rt;Rt|=4,Ru.current=null,Hv(n,o),Xp(o,n),fv(kc),Ea=!!Fc,kc=Fc=null,n.current=o,Vv(o),be(),Rt=O,Ut=T,si.transition=g}else n.current=o;if(ll&&(ll=!1,_r=n,cl=h),g=n.pendingLanes,g===0&&(vr=null),vn(o.stateNode),Hn(n,Te()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)h=i[o],c(h.value,{componentStack:h.stack,digest:h.digest});if(al)throw al=!1,n=Nu,Nu=null,n;return(cl&1)!==0&&n.tag!==0&&Us(),g=n.pendingLanes,(g&1)!==0?n===Du?$o++:($o=0,Du=n):$o=0,fr(),null}function Us(){if(_r!==null){var n=Gh(cl),i=si.transition,o=Ut;try{if(si.transition=null,Ut=16>n?16:n,_r===null)var c=!1;else{if(n=_r,_r=null,cl=0,(Rt&6)!==0)throw Error(t(331));var h=Rt;for(Rt|=4,Ge=n.current;Ge!==null;){var g=Ge,T=g.child;if((Ge.flags&16)!==0){var O=g.deletions;if(O!==null){for(var G=0;G<O.length;G++){var ae=O[G];for(Ge=ae;Ge!==null;){var Se=Ge;switch(Se.tag){case 0:case 11:case 15:Xo(8,Se,g)}var Ee=Se.child;if(Ee!==null)Ee.return=Se,Ge=Ee;else for(;Ge!==null;){Se=Ge;var xe=Se.sibling,Oe=Se.return;if(Hp(Se),Se===ae){Ge=null;break}if(xe!==null){xe.return=Oe,Ge=xe;break}Ge=Oe}}}var je=g.alternate;if(je!==null){var Ye=je.child;if(Ye!==null){je.child=null;do{var Zt=Ye.sibling;Ye.sibling=null,Ye=Zt}while(Ye!==null)}}Ge=g}}if((g.subtreeFlags&2064)!==0&&T!==null)T.return=g,Ge=T;else e:for(;Ge!==null;){if(g=Ge,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Xo(9,g,g.return)}var te=g.sibling;if(te!==null){te.return=g.return,Ge=te;break e}Ge=g.return}}var Y=n.current;for(Ge=Y;Ge!==null;){T=Ge;var se=T.child;if((T.subtreeFlags&2064)!==0&&se!==null)se.return=T,Ge=se;else e:for(T=Y;Ge!==null;){if(O=Ge,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:rl(9,O)}}catch(Ze){$t(O,O.return,Ze)}if(O===T){Ge=null;break e}var Ae=O.sibling;if(Ae!==null){Ae.return=O.return,Ge=Ae;break e}Ge=O.return}}if(Rt=h,fr(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(It,n)}catch{}c=!0}return c}finally{Ut=o,si.transition=i}}return!1}function im(n,i,o){i=Ls(o,i),i=Sp(n,i,1),n=mr(n,i,1),i=Rn(),n!==null&&(On(n,1,i),Hn(n,i))}function $t(n,i,o){if(n.tag===3)im(n,n,o);else for(;i!==null;){if(i.tag===3){im(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(vr===null||!vr.has(c))){n=Ls(o,n),n=Mp(i,n,1),i=mr(i,n,1),n=Rn(),i!==null&&(On(i,1,n),Hn(i,n));break}}i=i.return}}function qv(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Rn(),n.pingedLanes|=n.suspendedLanes&o,cn===n&&(pn&o)===o&&(rn===4||rn===3&&(pn&130023424)===pn&&500>Te()-Lu?Xr(n,0):Pu|=o),Hn(n,i)}function rm(n,i){i===0&&((n.mode&1)===0?i=1:(i=di,di<<=1,(di&130023424)===0&&(di=4194304)));var o=Rn();n=zi(n,i),n!==null&&(On(n,i,o),Hn(n,o))}function $v(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),rm(n,o)}function Kv(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,h=n.memoizedState;h!==null&&(o=h.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),rm(n,o)}var sm;sm=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Fn.current)zn=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return zn=!1,Fv(n,i,o);zn=(n.flags&131072)!==0}else zn=!1,Xt&&(i.flags&1048576)!==0&&kf(i,Ha,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;nl(n,i),n=i.pendingProps;var h=Es(i,xn.current);Rs(i,o),h=lu(null,i,c,n,h,o);var g=cu();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,kn(c)?(g=!0,ka(i)):g=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,tu(i),h.updater=el,i.stateNode=h,h._reactInternals=i,mu(i,c,n,o),i=xu(null,i,c,!0,g,o)):(i.tag=0,Xt&&g&&jc(i),bn(null,i,h,o),i=i.child),i;case 16:c=i.elementType;e:{switch(nl(n,i),n=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=Jv(c),n=pi(c,n),h){case 0:i=_u(null,i,c,n,o);break e;case 1:i=Lp(null,i,c,n,o);break e;case 11:i=Ap(null,i,c,n,o);break e;case 14:i=Cp(null,i,c,pi(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:pi(c,h),_u(n,i,c,h,o);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:pi(c,h),Lp(n,i,c,h,o);case 3:e:{if(Np(i),n===null)throw Error(t(387));c=i.pendingProps,g=i.memoizedState,h=g.element,Yf(n,i),Ya(i,c,null,o);var T=i.memoizedState;if(c=T.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){h=Ls(Error(t(423)),i),i=Dp(n,i,c,o,h);break e}else if(c!==h){h=Ls(Error(t(424)),i),i=Dp(n,i,c,o,h);break e}else for(Xn=ur(i.stateNode.containerInfo.firstChild),jn=i,Xt=!0,fi=null,o=jf(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(As(),c===h){i=Hi(n,i,o);break e}bn(n,i,c,o)}i=i.child}return i;case 5:return Kf(i),n===null&&qc(i),c=i.type,h=i.pendingProps,g=n!==null?n.memoizedProps:null,T=h.children,zc(c,h)?T=null:g!==null&&zc(c,g)&&(i.flags|=32),Pp(n,i),bn(n,i,T,o),i.child;case 6:return n===null&&qc(i),null;case 13:return Ip(n,i,o);case 4:return nu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Cs(i,null,c,o):bn(n,i,c,o),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:pi(c,h),Ap(n,i,c,h,o);case 7:return bn(n,i,i.pendingProps,o),i.child;case 8:return bn(n,i,i.pendingProps.children,o),i.child;case 12:return bn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,g=i.memoizedProps,T=h.value,Bt(Wa,c._currentValue),c._currentValue=T,g!==null)if(hi(g.value,T)){if(g.children===h.children&&!Fn.current){i=Hi(n,i,o);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var O=g.dependencies;if(O!==null){T=g.child;for(var G=O.firstContext;G!==null;){if(G.context===c){if(g.tag===1){G=Bi(-1,o&-o),G.tag=2;var ae=g.updateQueue;if(ae!==null){ae=ae.shared;var Se=ae.pending;Se===null?G.next=G:(G.next=Se.next,Se.next=G),ae.pending=G}}g.lanes|=o,G=g.alternate,G!==null&&(G.lanes|=o),Qc(g.return,o,i),O.lanes|=o;break}G=G.next}}else if(g.tag===10)T=g.type===i.type?null:g.child;else if(g.tag===18){if(T=g.return,T===null)throw Error(t(341));T.lanes|=o,O=T.alternate,O!==null&&(O.lanes|=o),Qc(T,o,i),T=g.sibling}else T=g.child;if(T!==null)T.return=g;else for(T=g;T!==null;){if(T===i){T=null;break}if(g=T.sibling,g!==null){g.return=T.return,T=g;break}T=T.return}g=T}bn(n,i,h.children,o),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,Rs(i,o),h=ii(h),c=c(h),i.flags|=1,bn(n,i,c,o),i.child;case 14:return c=i.type,h=pi(c,i.pendingProps),h=pi(c.type,h),Cp(n,i,c,h,o);case 15:return bp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:pi(c,h),nl(n,i),i.tag=1,kn(c)?(n=!0,ka(i)):n=!1,Rs(i,o),xp(i,c,h),mu(i,c,h,o),xu(null,i,c,!0,n,o);case 19:return Op(n,i,o);case 22:return Rp(n,i,o)}throw Error(t(156,i.tag))};function om(n,i){return le(n,i)}function Zv(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(n,i,o,c){return new Zv(n,i,o,c)}function zu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Jv(n){if(typeof n=="function")return zu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ee)return 11;if(n===ue)return 14}return 2}function Sr(n,i){var o=n.alternate;return o===null?(o=oi(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function fl(n,i,o,c,h,g){var T=2;if(c=n,typeof n=="function")zu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case k:return qr(o.children,h,g,i);case B:T=8,h|=8;break;case P:return n=oi(12,o,i,h|2),n.elementType=P,n.lanes=g,n;case X:return n=oi(13,o,i,h),n.elementType=X,n.lanes=g,n;case oe:return n=oi(19,o,i,h),n.elementType=oe,n.lanes=g,n;case H:return pl(o,h,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b:T=10;break e;case V:T=9;break e;case ee:T=11;break e;case ue:T=14;break e;case W:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=oi(T,o,i,h),i.elementType=n,i.type=c,i.lanes=g,i}function qr(n,i,o,c){return n=oi(7,n,c,i),n.lanes=o,n}function pl(n,i,o,c){return n=oi(22,n,c,i),n.elementType=H,n.lanes=o,n.stateNode={isHidden:!1},n}function Bu(n,i,o){return n=oi(6,n,null,i),n.lanes=o,n}function Hu(n,i,o){return i=oi(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Qv(n,i,o,c,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Vu(n,i,o,c,h,g,T,O,G){return n=new Qv(n,i,o,O,G),i===1?(i=1,g===!0&&(i|=8)):i=0,g=oi(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},tu(g),n}function e_(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function am(n){if(!n)return hr;n=n._reactInternals;e:{if(Ei(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(kn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(kn(o))return Uf(n,o,i)}return i}function lm(n,i,o,c,h,g,T,O,G){return n=Vu(o,c,!0,n,h,g,T,O,G),n.context=am(null),o=n.current,c=Rn(),h=xr(o),g=Bi(c,h),g.callback=i??null,mr(o,g,h),n.current.lanes=h,On(n,h,c),Hn(n,c),n}function ml(n,i,o,c){var h=i.current,g=Rn(),T=xr(h);return o=am(o),i.context===null?i.context=o:i.pendingContext=o,i=Bi(g,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=mr(h,i,T),n!==null&&(vi(n,h,T,g),Xa(n,h,T)),T}function gl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function cm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Gu(n,i){cm(n,i),(n=n.alternate)&&cm(n,i)}function t_(){return null}var um=typeof reportError=="function"?reportError:function(n){console.error(n)};function Wu(n){this._internalRoot=n}vl.prototype.render=Wu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ml(n,i,null,null)},vl.prototype.unmount=Wu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;jr(function(){ml(null,n,null,null)}),i[Ui]=null}};function vl(n){this._internalRoot=n}vl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Xh();n={blockedOn:null,target:n,priority:i};for(var o=0;o<ar.length&&i!==0&&i<ar[o].priority;o++);ar.splice(o,0,n),o===0&&$h(n)}};function ju(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function _l(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function dm(){}function n_(n,i,o,c,h){if(h){if(typeof c=="function"){var g=c;c=function(){var ae=gl(T);g.call(ae)}}var T=lm(i,c,n,0,null,!1,!1,"",dm);return n._reactRootContainer=T,n[Ui]=T.current,Do(n.nodeType===8?n.parentNode:n),jr(),T}for(;h=n.lastChild;)n.removeChild(h);if(typeof c=="function"){var O=c;c=function(){var ae=gl(G);O.call(ae)}}var G=Vu(n,0,!1,null,null,!1,!1,"",dm);return n._reactRootContainer=G,n[Ui]=G.current,Do(n.nodeType===8?n.parentNode:n),jr(function(){ml(i,G,o,c)}),G}function xl(n,i,o,c,h){var g=o._reactRootContainer;if(g){var T=g;if(typeof h=="function"){var O=h;h=function(){var G=gl(T);O.call(G)}}ml(i,T,n,h)}else T=n_(o,i,n,h,c);return gl(T)}Wh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=tn(i.pendingLanes);o!==0&&(mc(i,o|1),Hn(i,Te()),(Rt&6)===0&&(Is=Te()+500,fr()))}break;case 13:jr(function(){var c=zi(n,1);if(c!==null){var h=Rn();vi(c,n,1,h)}}),Gu(n,1)}},gc=function(n){if(n.tag===13){var i=zi(n,134217728);if(i!==null){var o=Rn();vi(i,n,134217728,o)}Gu(n,134217728)}},jh=function(n){if(n.tag===13){var i=xr(n),o=zi(n,i);if(o!==null){var c=Rn();vi(o,n,i,c)}Gu(n,i)}},Xh=function(){return Ut},Yh=function(n,i){var o=Ut;try{return Ut=n,i()}finally{Ut=o}},Ne=function(n,i,o){switch(i){case"input":if(et(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var h=Oa(c);if(!h)throw Error(t(90));pt(c),et(c,h)}}}break;case"textarea":ge(n,o);break;case"select":i=o.value,i!=null&&I(n,!!o.multiple,i,!1)}},Gt=Ou,en=jr;var i_={usingClientEntryPoint:!1,Events:[Oo,Ss,Oa,Ie,ut,Ou]},Ko={findFiberByHostInstance:Fr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},r_={bundleType:Ko.bundleType,version:Ko.version,rendererPackageName:Ko.rendererPackageName,rendererConfig:Ko.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=R(n),n===null?null:n.stateNode},findFiberByHostInstance:Ko.findFiberByHostInstance||t_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yl.isDisabled&&yl.supportsFiber)try{It=yl.inject(r_),Et=yl}catch{}}return Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=i_,Vn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ju(i))throw Error(t(200));return e_(n,i,null,o)},Vn.createRoot=function(n,i){if(!ju(n))throw Error(t(299));var o=!1,c="",h=um;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Vu(n,1,!1,null,null,o,!1,c,h),n[Ui]=i.current,Do(n.nodeType===8?n.parentNode:n),new Wu(i)},Vn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=R(i),n=n===null?null:n.stateNode,n},Vn.flushSync=function(n){return jr(n)},Vn.hydrate=function(n,i,o){if(!_l(i))throw Error(t(200));return xl(null,n,i,!0,o)},Vn.hydrateRoot=function(n,i,o){if(!ju(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,h=!1,g="",T=um;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(g=o.identifierPrefix),o.onRecoverableError!==void 0&&(T=o.onRecoverableError)),i=lm(i,null,n,1,o??null,h,!1,g,T),n[Ui]=i.current,Do(n),c)for(n=0;n<c.length;n++)o=c[n],h=o._getVersion,h=h(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,h]:i.mutableSourceEagerHydrationData.push(o,h);return new vl(i)},Vn.render=function(n,i,o){if(!_l(i))throw Error(t(200));return xl(null,n,i,!1,o)},Vn.unmountComponentAtNode=function(n){if(!_l(n))throw Error(t(40));return n._reactRootContainer?(jr(function(){xl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ui]=null})}),!0):!1},Vn.unstable_batchedUpdates=Ou,Vn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!_l(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return xl(n,i,o,!1,c)},Vn.version="18.3.1-next-f1338f8080-20240426",Vn}var xm;function m_(){if(xm)return qu.exports;xm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),qu.exports=p_(),qu.exports}var ym;function g_(){if(ym)return Sl;ym=1;var s=m_();return Sl.createRoot=s.createRoot,Sl.hydrateRoot=s.hydrateRoot,Sl}var v_=g_();const __=kg(v_);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),zg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=rt.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:u,...d},f)=>rt.createElement("svg",{ref:f,...y_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:zg("lucide",a),...d},[...u.map(([p,m])=>rt.createElement(p,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vt=(s,e)=>{const t=rt.forwardRef(({className:r,...a},l)=>rt.createElement(S_,{ref:l,iconNode:e,className:zg(`lucide-${x_(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=Vt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=Vt("Briefcase",[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=Vt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zu=Vt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=Vt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sm=Vt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=Vt("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=Vt("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=Vt("Expand",[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8",key:"1c15vz"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6",key:"1fsnz2"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6",key:"hawz9i"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6",key:"u9ee12"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=Vt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=Vt("FolderClosed",[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}],["path",{d:"M2 10h20",key:"1ir3d8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=Vt("Hammer",[["path",{d:"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9",key:"eefl8a"}],["path",{d:"m18 15 4-4",key:"16gjal"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",key:"b7pghm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ah=Vt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=Vt("ListTree",[["path",{d:"M21 12h-8",key:"1bmf0i"}],["path",{d:"M21 6H8",key:"1pqkrb"}],["path",{d:"M21 18h-8",key:"1tm79t"}],["path",{d:"M3 6v4c0 1.1.9 2 2 2h3",key:"1ywdgy"}],["path",{d:"M3 10v6c0 1.1.9 2 2 2h3",key:"2wc746"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=Vt("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=Vt("MousePointerClick",[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=Vt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=Vt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=Vt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=Vt("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ua=Vt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=Vt("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=Vt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fd=Vt("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=Vt("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=Vt("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),k_=({edition:s,onEditionChange:e,onNavigateSection:t})=>E.jsx("header",{className:"top-nav",children:E.jsxs("div",{className:"top-nav-inner",children:[E.jsxs("a",{href:"#viewport-3d",className:"brand-lockup",onClick:r=>{r.preventDefault(),t("viewport-3d")},children:[E.jsx("span",{className:"brand-mark","aria-hidden":"true",children:E.jsx("span",{className:"brand-mark-inner"})}),E.jsxs("span",{className:"brand-text",children:[E.jsx("span",{className:"brand-name",children:"THE STAND"}),E.jsx("span",{className:"brand-sub",children:"SPEC // REV 4.0"})]})]}),E.jsxs("nav",{className:"nav-links","aria-label":"Primary sections",children:[E.jsx("button",{type:"button",className:"nav-link",onClick:()=>t("viewport-3d"),children:"3D Inspector"}),E.jsx("button",{type:"button",className:"nav-link",onClick:()=>t("engineering"),children:"Engineering"}),E.jsx("button",{type:"button",className:"nav-link",onClick:()=>t("modularity"),children:"4-Sided Bar"}),E.jsx("button",{type:"button",className:"nav-link",onClick:()=>t("scenarios"),children:"Scenarios"}),E.jsx("button",{type:"button",className:"nav-link",onClick:()=>t("stand-plus"),children:"STAND+"}),E.jsx("button",{type:"button",className:"nav-link",onClick:()=>t("kits"),children:"Kits"})]}),E.jsxs("div",{className:"nav-actions",children:[E.jsxs("div",{className:"edition-pill-group",role:"group","aria-label":"Model edition",children:[E.jsxs("button",{type:"button",className:`edition-pill ${s==="stand"?"active":""}`,onClick:()=>e("stand"),children:[E.jsx(Ah,{size:13}),E.jsx("span",{children:"THE STAND"})]}),E.jsxs("button",{type:"button",className:`edition-pill ${s==="stand-plus"?"active":""}`,onClick:()=>e("stand-plus"),children:[E.jsx(ua,{size:13}),E.jsx("span",{children:"STAND+"})]})]}),E.jsx("button",{type:"button",className:"nav-cta",onClick:()=>t("kits"),children:"Choose Kit"})]})]})}),Hg=[{id:"accessory-mount",code:"COMP-01",name:"Modular End Accessory (Phone Clamp / Hanger Hook)",shortName:"Modular End Accessory",category:"END-EFFECTOR MODULE",whatItIs:"Interchangeable Pro Kit end-effector featuring a spring-tensioned phone clamp and heavy-duty curved hanger hook that dock into either 3-pronged hub or side bar rails.",whyChosen:"Chosen to replace drawers full of single-use convenience gadgets. Instead of discarding a dedicated phone holder or hook when your needs change, swap one precision end module onto the same durable frame.",specs:[{label:"COMPATIBILITY",value:"3-Prong Hub & Side Rail"},{label:"CLAMP SPAN",value:"56 – 96 mm Gripped"},{label:"HOOK RATING",value:"Heavy Winter Coat Ready"}],kitAvailability:"Pro Kit",cameraFocus:{assembledPos:[2.6,4.1,3],explodedPos:[2.8,5.5,3.5],target:[0,3.35,0],explodedTarget:[0,4.5,0]}},{id:"upper-3prong",code:"COMP-02",name:"Upper 3-Pronged Attachment Hub",shortName:"Upper 3-Prong Hub",category:"DUAL-INTERFACE CROWN",whatItIs:"Symmetrical 3-pronged quick-release receiver capping the upper column, engineered to lock both screwable and slide-able modular accessories.",whyChosen:"Chosen because three radial prongs distribute rotational torque evenly without slipping, while maintaining identical dual-interface geometry at both ends of The STAND.",specs:[{label:"ARCHITECTURE",value:"3-Prong Radial Lock"},{label:"MOUNTING",value:"Screwable & Slide-able"},{label:"ALLOY GRADE",value:"Ceramic-White 6061-T6"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[2.4,3.6,2.8],explodedPos:[2.6,4.6,3.2],target:[0,2.85,0],explodedTarget:[0,3.7,0]}},{id:"section-4-bar",code:"COMP-03",name:"Extendable Section 4 Bar",shortName:"Section 4 Extension",category:"TELESCOPING SEGMENT",whatItIs:"Removable fourth extendable structural section with matching 4-sided utility walls that converts The STAND between a compact 3-section profile and an extended 4-section reach.",whyChosen:"Chosen so users never compromise between pocketable portability and elevated reach—add Section 4 for overhead lighting or filming, or remove it for tight airplane and travel setups.",specs:[{label:"CONFIGURATIONS",value:"3- or 4-Section Modular"},{label:"WALL UTILITY",value:"4 Specialized Faces"},{label:"LOCKING",value:"Positive Detent Collar"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[2.8,2.7,3.1],explodedPos:[3.1,3.5,3.4],target:[0,2.15,0],explodedTarget:[0,2.65,0]}},{id:"joint-180",code:"COMP-04",name:"180° Full-Range-of-Motion Joint",shortName:"180° Articulation Joint",category:"KINEMATIC HINGE",whatItIs:"Dual-clevis mechanical pivot joint with engraved degree graduations and a knurled high-torque locking wheel enabling continuous 180-degree articulation.",whyChosen:"Chosen over fragile friction ball-heads that sag under load. The twin-clevis clamp holds awkward off-axis angles securely and lets the entire upper unit fold cleanly inward for compact storage.",specs:[{label:"ARTICULATION",value:"0° – 180° Full Sweep"},{label:"FOLDING",value:"Inward Compact Collapse"},{label:"HARDWARE",value:"Hardened Steel Axle Pin"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[2.3,1.9,2.5],explodedPos:[2.7,2.3,2.9],target:[0,1.48,0],explodedTarget:[0,1.78,0]}},{id:"joint-360",code:"COMP-05",name:"360° Lockable Ratchet Rotation Joint",shortName:"360° Ratchet Joint",category:"STRESS-TESTED TURRET",whatItIs:"Continuous 360-degree indexing collar fitted with fine-pitch mechanical lock teeth and a knurled ceramic-white grip ring.",whyChosen:"Chosen and rigorously stress-tested so every rotational orientation locks without snapping or degrading over time—even when supporting a heavy winter coat or acting as a makeshift wall support.",specs:[{label:"ROTATION",value:"360° Positive Indexing"},{label:"VALIDATION",value:"Cycle & Shear Stress-Tested"},{label:"LOAD PROFILE",value:"Heavy Coat & Brace Safe"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[2.4,1.35,2.5],explodedPos:[2.8,1.6,2.9],target:[0,1.05,0],explodedTarget:[0,1.15,0]}},{id:"alloy-core",code:"COMP-06",name:"Aluminum-Steel Alloy Structural Spine",shortName:"Alloy Structural Spine",category:"INTERNAL CHASSIS",whatItIs:"Chamfered high-tensile steel internal reinforcement beam housed inside the lightweight anodized aluminum body—fully revealed inside the main bar when split apart.",whyChosen:"Chosen to fuse effortless everyday portability with structural rigidity: aluminum minimizes travel weight while the internal steel spine resists bending under consistent daily leverage and DIY loads.",specs:[{label:"METALLURGY",value:"Aluminum + Steel Alloy"},{label:"PROFILE",value:"Ribbed I-Beam Torsion Core"},{label:"DURABILITY",value:"Corrosion & Flex Resistant"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[3,.8,3],explodedPos:[3.6,1,3.6],target:[0,.15,0],explodedTarget:[0,.15,0]}},{id:"bar-face-slide",code:"COMP-07",name:"Side A — Slide-In Attachment Rail",shortName:"Side A: Slide-In Rail",category:"4-SIDED BAR UTILITY",whatItIs:"Front bar wall machined with an integrated dovetail/T-slot slide channel and quick-detent lock groove for instant modular accessories.",whyChosen:"Chosen for tool-free, rapid accessory swaps—slide in a phone clamp, clothes hanger, or task light in seconds without loosening hardware, ideal when working in tight spaces like airplanes or hotels.",specs:[{label:"FACE ORIENTATION",value:"Front (+Z) Utility Wall"},{label:"PROFILE",value:"Precision Dovetail Track"},{label:"BEST FOR",value:"Phone Clamps & Hangers"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[.3,.5,3.4],explodedPos:[.5,.65,4.1],target:[0,.15,.25],explodedTarget:[0,.15,.95]}},{id:"bar-face-screw",code:"COMP-08",name:"Side B — Threaded Screw Face",shortName:"Side B: Screw Side",category:"4-SIDED BAR UTILITY",whatItIs:"Right bar wall reinforced with countersunk stainless steel threaded bosses along the full segment length for screw-in hardware.",whyChosen:"Chosen so universal tripod mounts, LED lighting brackets, and DIY fixtures bolt straight onto the bar without stripping softer aluminum threads under repeated torque.",specs:[{label:"FACE ORIENTATION",value:"Right (+X) Utility Wall"},{label:"INSERTS",value:"5x Hardened Steel Bosses"},{label:"BEST FOR",value:"Lights, Brackets & Gear"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[3.4,.5,.3],explodedPos:[4.1,.65,.5],target:[.25,.15,0],explodedTarget:[.95,.15,0]}},{id:"bar-face-flat",code:"COMP-09",name:"Side C — Flat Suction-Cup Plate",shortName:"Side C: Flat Side",category:"4-SIDED BAR UTILITY",whatItIs:"Rear bar wall precision-lapped into an uninterrupted mirror-smooth planar landing zone dedicated to suction-cup items and adhesive pads.",whyChosen:"Chosen because vacuum suction cups instantly lose seal across slots, ribs, or screw holes. Dedicating one uninterrupted flat side guarantees an airtight hold.",specs:[{label:"FACE ORIENTATION",value:"Rear (-Z) Utility Wall"},{label:"SURFACE",value:"Micro-Lapped Planar Alloy"},{label:"BEST FOR",value:"Suction Cups & Putty Pads"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[-.3,.5,-3.4],explodedPos:[-.5,.65,-4.1],target:[0,.15,-.25],explodedTarget:[0,.15,-.95]}},{id:"bar-face-nail",code:"COMP-10",name:"Side D — Angled Nail-Capture Side",shortName:"Side D: Nail Side",category:"4-SIDED BAR UTILITY",whatItIs:"Left bar wall engineered with hardened keyhole entry ports and curved internal deflection channels that bend nails laterally upon entry.",whyChosen:"Chosen because straight nails slip out under lateral pull. By bending each nail cleanly to the side inside a hardened groove, this face creates an exceptionally secure mechanical anchor.",specs:[{label:"FACE ORIENTATION",value:"Left (-X) Utility Wall"},{label:"MECHANISM",value:"Curved Lateral Deflector"},{label:"BEST FOR",value:"Timber & Wall Anchoring"}],kitAvailability:"All Kits",cameraFocus:{assembledPos:[-3.4,.5,-.3],explodedPos:[-4.1,.65,-.5],target:[-.25,.15,0],explodedTarget:[-.95,.15,0]}},{id:"lower-3prong",code:"COMP-11",name:"Lower 3-Pronged Universal Base Hub",shortName:"Lower 3-Prong Base",category:"MODULAR BASE RECEIVER",whatItIs:"Symmetrical 3-pronged lower terminal mirroring the upper hub, joining the vertical alloy spine to the folding tripod base or alternative end modules.",whyChosen:"Chosen so The STAND remains reversible and infinitely extensible—swap the tripod base for another bracket, wall fixture, or custom-designed segment anytime.",specs:[{label:"SYMMETRY",value:"Matches Upper 3-Prong Hub"},{label:"CONNECTOR",value:"Screw & Slide Compatible"},{label:"CORE LINK",value:"Direct Steel Spine Anchor"}],kitAvailability:"Base Kit",cameraFocus:{assembledPos:[2.4,-.45,2.5],explodedPos:[2.8,-.75,2.9],target:[0,-.95,0],explodedTarget:[0,-1.25,0]}},{id:"tripod-mounts",code:"COMP-12",name:"Tripod Legs, Suction Cups & Rough-Surface Kit",shortName:"Tripod & Surface Mounts",category:"MULTI-SURFACE SYSTEM",whatItIs:"Three folding alloy legs fitted with vacuum suction cups for metallic, laminated, and lacquered wood surfaces, paired with double-sided mounting tape and reusable putty pads for painted or rougher walls.",whyChosen:"Chosen so you are never stranded by surface texture. Smooth surfaces get instant vacuum grip via suction cups, while textured drywall or rough wood get clean, residue-conscious tape and putty.",specs:[{label:"SMOOTH SURFACES",value:"3x Vacuum Suction Cups"},{label:"ROUGH SURFACES",value:"Mounting Tape + Reusable Putty"},{label:"STOWAGE",value:"Folds Upward Along Spine"}],kitAvailability:"Base Kit",cameraFocus:{assembledPos:[3.2,-.4,3.2],explodedPos:[4.2,-.7,4.2],target:[0,-1.55,0],explodedTarget:[0,-2.05,0]}}],Vg=[{id:"mptm-head",code:"PLUS-01",name:"Adaptive MPTM Universal Crown",shortName:"Adaptive MPTM Crown",category:"SHAPE-FORMING TIP",whatItIs:"Moldable upper MPTM contact interface that wraps directly around irregular phones, studio fixtures, tools, or structural edges while in its liquid state.",whyChosen:"Chosen to eliminate every mechanical adapter or bracket. The crown becomes the exact custom cradle your object needs, then locks solid on command.",specs:[{label:"STATE BEHAVIOR",value:"Conforms to Any Contour"},{label:"TRANSITION",value:"Instant Electrical Lock"},{label:"FINISH",value:"Liquid-Silver to Matte White"}],kitAvailability:"STAND+ Edition",cameraFocus:{assembledPos:[2.6,3.2,2.8],explodedPos:[2.8,4.1,3.2],target:[0,2.35,0],explodedTarget:[0,3.15,0]}},{id:"mptm-body",code:"PLUS-02",name:"MPTM Liquid-Solid Transitional Spine",shortName:"MPTM Transitional Spine",category:"PHASE-SHIFT METAL CORE",whatItIs:"Continuous spine engineered from Metallic Phase-Transition Material (MPTM) that flows smoothly into any imaginable geometry while liquid and solidifies rigid at the touch of a button.",whyChosen:"Chosen for innovators and early adopters seeking the pinnacle of adaptability—freeing you from fixed joint angles when solving unconventional mounting challenges.",specs:[{label:"MATERIAL",value:"Liquid-Solid MPTM Alloy"},{label:"FORM FACTOR",value:"Infinite Freeform Geometry"},{label:"POWER",value:"Requires Access to Electricity"}],kitAvailability:"STAND+ Edition",cameraFocus:{assembledPos:[3.4,1.5,3.4],explodedPos:[3.8,1.7,3.8],target:[0,.75,0],explodedTarget:[0,.9,0]}},{id:"mptm-actuator",code:"PLUS-03",name:"Touch Solidification Control Ring",shortName:"Touch Control Ring",category:"PHASE TRIGGER INTERFACE",whatItIs:"Flush illuminated capacitive collar seated at the base of the MPTM spine that initiates rapid transition between pliable liquid sculpting and rigid structural lock.",whyChosen:"Chosen so users can sculpt with both hands, tap once with a thumb, and immediately freeze the exact form in place without external tools or clamps.",specs:[{label:"ACTUATION",value:"Single-Touch Phase Lock"},{label:"FEEDBACK",value:"Illuminated Halo Indicator"},{label:"RESPONSE",value:"Sub-Second Lock Trigger"}],kitAvailability:"STAND+ Edition",cameraFocus:{assembledPos:[2.5,.2,2.5],explodedPos:[2.7,0,2.8],target:[0,-.55,0],explodedTarget:[0,-.65,0]}},{id:"mptm-dock",code:"PLUS-04",name:"Electric Phase-Control Power Base",shortName:"Electric Power Base",category:"POWER & ANCHOR DOCK",whatItIs:"Weighted machined-white induction dock with braided power conduit delivering regulated electrical current required to drive MPTM liquid-solid phase transitions.",whyChosen:"Chosen to supply reliable electrical energy for on-demand phase shifts while anchoring tall sculpted cantilevers cleanly onto desks, studio benches, or workshops.",specs:[{label:"REQUIREMENT",value:"Continuous Electric Supply"},{label:"CHASSIS",value:"Weighted Ceramic-White Alloy"},{label:"COUPLING",value:"Magnetic Induction Seat"}],kitAvailability:"STAND+ Edition",cameraFocus:{assembledPos:[3,-.4,3],explodedPos:[3.4,-.8,3.4],target:[0,-1.25,0],explodedTarget:[0,-1.75,0]}}],z_=[{id:"alloy",code:"ENG-01",title:"Lightweight Yet Tough Construction",subtitle:"Aluminum & Steel Alloy Core",description:"Crafted from a high-quality aluminum and steel alloy, The STAND stays light enough to carry everywhere in a coat pocket or backpack while remaining tough enough to withstand consistent everyday stress.",metricLabel:"CHASSIS DUALITY",metricValue:"6061-T6 + Steel Spine",actionLabel:"Inspect Alloy Core in 3D",targetPreset:"iso",targetComponentId:"alloy-core"},{id:"kinematics",code:"ENG-02",title:"360° Lockable Rotation & 180° Motion",subtitle:"3- or 4-Section Extendable Reach",description:"Combines a 3- or 4-section extendable architecture with continuous 360-degree rotating lockable orientations and a 180-degree full-range-of-motion joint to unlock virtually infinite positioning.",metricLabel:"MOTION ENVELOPE",metricValue:"360° Yaw × 180° Pitch",actionLabel:"Inspect Dual Joints in 3D",targetPreset:"joints",targetComponentId:"joint-180"},{id:"stress-tested",code:"ENG-03",title:"Rigorously Stress-Tested Joints",subtitle:"Zero-Snap Mechanical Teeth",description:"Every 360-degree lockable joint is rigorously stress-tested so it will not snap or degrade over time—even when supporting a heavy winter coat or acting as a makeshift wall support.",metricLabel:"RATED ENDURANCE",metricValue:"Positive Ratchet Lock",actionLabel:"Inspect Ratchet Joint in 3D",targetPreset:"joints",targetComponentId:"joint-360"},{id:"compact",code:"ENG-04",title:"Ultra-Compact Storage",subtitle:"Inward Collapse Geometry",description:"When the job is done, the upper arm pivots 180° inward and the tripod legs fold cleanly upward against the main column—making the entire unit remarkably compact for effortless storage and travel.",metricLabel:"STOWED PROFILE",metricValue:"Inward Fold-Flat",actionLabel:"Toggle Folded State in 3D",targetPreset:"folded",targetComponentId:"joint-180",targetFold:1}],Ju=[{id:"slide",componentId:"bar-face-slide",sideLabel:"SIDE A",title:"Slide-In Attachment Side",orientation:"FRONT WALL (+Z)",summary:"Integrated dovetail rail engineered for rapid, tool-free modular swaps.",rationale:"Slide phone holders, clothes hangers, and quick-release clips directly along the bar length and lock into position in seconds.",examples:["Phone holders","Coat & bag hangers","Clip-on task lights"]},{id:"screw",componentId:"bar-face-screw",sideLabel:"SIDE B",title:"Screw Side",orientation:"RIGHT WALL (+X)",summary:"Reinforced countersunk threaded bosses for standard screw-in hardware.",rationale:"Steel-sleeved threaded ports accept cameras, studio brackets, clamps, and DIY fasteners cleanly without wearing down the aluminum shell.",examples:["Threaded brackets","Studio LED mounts","DIY hardware fixtures"]},{id:"flat",componentId:"bar-face-flat",sideLabel:"SIDE C",title:"Flat Suction-Cup Side",orientation:"REAR WALL (-Z)",summary:"Micro-lapped uninterrupted planar surface built specifically for suction-cup items.",rationale:"Because suction seals break across slots or screw holes, dedicating a completely smooth flat face ensures long-hold vacuum adhesion.",examples:["Suction-cup mounts","Double-sided tape","Reusable putty pads"]},{id:"nail",componentId:"bar-face-nail",sideLabel:"SIDE D",title:"Angled Nail-Capture Side",orientation:"LEFT WALL (-X)",summary:"Recessed entry slots with curved internal guides that bend nails sideways.",rationale:"Bending a nail cleanly to the side inside a hardened deflection channel locks the fastener mechanically against pull-out forces for an exceptionally secure hold.",examples:["Timber wall anchor","Makeshift wall brace","Heavy garage hanging"]}],Qu=[{id:"diy",tabLabel:"DIY & HOME USERS",audience:"HOME PROJECTS & EVERYDAY LIFE HACKS",headline:"An Extra Pair of Hands That Holds Firm Under Real Load",summary:"Delivers the heavy-duty durability and varied mounting options needed for home repairs, awkward assembly angles, and everyday household hacks.",useCases:[{title:"Bed-Frame & Furniture Propping",detail:"Lock the 360° ratchet and 180° clevis joint to prop up a bed frame or cabinet panel hands-free while you drive screws in."},{title:"Makeshift Wall Support & Heavy Coat Hanger",detail:"Stress-tested joints hold heavy winter coats or brace awkward objects without snapping or drifting out of position."},{title:"Stick to Painted, Rough, or Timber Surfaces",detail:"Deploy the included double-sided mounting tape and reusable putty on painted drywall, or drive a nail through Side D to bend and lock securely."}],recommendedConfig:"Base Kit or Pro Kit · 4-Section Extended + Nail / Screw Sides"},{id:"mobile",tabLabel:"MOBILE PROFESSIONALS",audience:"AIRPLANES, HOTELS & TIGHT SPACES",headline:"Folds Compact Into Any Bag. Mounts Anywhere You Land.",summary:"Offers ultra-compact inward-folding storage, effortless portability, and instant mountability across tight spaces like airplane tray tables and hotel desks.",useCases:[{title:"In-Flight Hands-Free Phone Stand",detail:"Slide the phone clamp onto Side A, fold the 180° joint to eye level, and anchor cleanly to slick laminated tray tables with vacuum suction cups."},{title:"Hotel Closet & Wardrobe Utility",detail:"Snap on the modular hanger hook via the 3-pronged crown to hang damp jackets, lanyards, or steamed dress shirts where closets fall short."},{title:"Zero-Clutter Carry-On Footprint",detail:"Strip down to 3 sections and fold the legs and upper bar inward to pack a complete mechanical assistant in minimal luggage volume."}],recommendedConfig:"Pro Kit · 3-Section Compact + Suction Cups & Slide-In Clamp"},{id:"creators",tabLabel:"CONTENT CREATORS",audience:"FILMING, LIGHTING & OVERHEAD RIGS",headline:"Rock-Solid 360° Lockable Stability From Any Surface",summary:"Provides repeatable, vibration-resistant positioning for studio lighting, overhead product shots, and multi-angle mobile filming setups.",useCases:[{title:"Overhead Key Light & Softbox Hold",detail:"Thread studio lights directly into Side B steel screw ports or the upper 3-pronged hub for rigid overhead positioning."},{title:"Glass, Metal & Lacquered Studio Anchoring",detail:"Tripod suction cups grip metallic shelves, studio glass, and lacquered wood effortlessly while the 360° turret dials in exact framing."},{title:"Bespoke Rig Geometry with STAND+",detail:"Upgrade to MPTM liquid-solid metal when filming around complex props—sculpt the exact gooseneck path and solidify at the touch of a button."}],recommendedConfig:"Pro Kit or STAND+ · 4-Section + Screw Side & Phone Clamp"}],B_=[{id:"base",code:"KIT-01",name:"Base Kit",price:"$39.99",msrpLabel:"MSRP",tagline:"Essential modular support built to outlast single-use gadgets.",includes:["Folding The STAND (Aluminum & Steel Alloy, 4-Sided Bar)","Dual 3-Pronged Universal Base & Crown System","Initial Supply of Double-Sided Mounting Tape","Reusable Mounting Putty for Painted & Rough Surfaces"],surfaceNote:"Ready for painted walls, timber, and standard desk setups.",ctaLabel:"Select Base Kit",editionTarget:"stand"},{id:"pro",code:"KIT-02",name:"Pro Kit",price:"$59.99",msrpLabel:"MSRP",badge:"MOST VERSATILE",tagline:"The complete modular ecosystem for home, travel, and creators.",includes:["Everything Included in the Base Kit","Full Suite of Modular End Systems (3-Prong & Slide-In)","3x Silicone Vacuum Suction Cups (Metal, Laminate & Lacquered Wood)","Heavy-Duty Hanger Hooks & Articulated Phone Clamps"],surfaceNote:"Unlocks every surface and every side of the 4-sided bar.",ctaLabel:"Select Pro Kit",editionTarget:"stand"},{id:"stand-plus",code:"KIT-03",name:"STAND+",price:"$149.99",msrpLabel:"MSRP",badge:"MPTM EDITION",tagline:"Pinnacle liquid-solid transitional MPTM metal edition.",includes:["Liquid-Solid State Transitional MPTM Metal Body","One-Touch Illuminated Phase Solidification Ring","Adaptive Conforming MPTM Universal Crown","Electric Induction Power Base (Requires Electricity)"],surfaceNote:"Shape into any imaginable form while liquid; lock solid on command.",ctaLabel:"Select STAND+",editionTarget:"stand-plus"}];/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ch="170",to={ROTATE:0,DOLLY:1,PAN:2},Js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},H_=0,Tm=1,V_=2,Gg=1,Wg=2,qi=3,Dr=0,Nn=1,Ki=2,Lr=0,no=1,Am=2,Cm=3,bm=4,G_=5,ns=100,W_=101,j_=102,X_=103,Y_=104,q_=200,$_=201,K_=202,Z_=203,kd=204,zd=205,J_=206,Q_=207,ex=208,tx=209,nx=210,ix=211,rx=212,sx=213,ox=214,Bd=0,Hd=1,Vd=2,ao=3,Gd=4,Wd=5,jd=6,Xd=7,jg=0,ax=1,lx=2,Nr=0,cx=1,ux=2,dx=3,Xg=4,hx=5,fx=6,px=7,Yg=300,lo=301,co=302,Yd=303,qd=304,lc=306,$i=1e3,rs=1001,$d=1002,Mi=1003,mx=1004,Ml=1005,Pi=1006,ed=1007,ss=1008,er=1009,qg=1010,$g=1011,da=1012,bh=1013,ls=1014,Zi=1015,pa=1016,Rh=1017,Ph=1018,uo=1020,Kg=35902,Zg=1021,Jg=1022,Si=1023,Qg=1024,e0=1025,io=1026,ho=1027,t0=1028,Lh=1029,n0=1030,Nh=1031,Dh=1033,Jl=33776,Ql=33777,ec=33778,tc=33779,Kd=35840,Zd=35841,Jd=35842,Qd=35843,eh=36196,th=37492,nh=37496,ih=37808,rh=37809,sh=37810,oh=37811,ah=37812,lh=37813,ch=37814,uh=37815,dh=37816,hh=37817,fh=37818,ph=37819,mh=37820,gh=37821,nc=36492,vh=36494,_h=36495,i0=36283,xh=36284,yh=36285,Sh=36286,gx=3200,vx=3201,r0=0,_x=1,Pr="",Zn="srgb",mo="srgb-linear",cc="linear",Ot="srgb",Os=7680,Rm=519,xx=512,yx=513,Sx=514,s0=515,Mx=516,Ex=517,wx=518,Tx=519,Pm=35044,Lm="300 es",Ji=2e3,rc=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nm=1234567;const ro=Math.PI/180,ha=180/Math.PI;function go(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]).toLowerCase()}function hn(s,e,t){return Math.max(e,Math.min(t,s))}function Ih(s,e){return(s%e+e)%e}function Ax(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function Cx(s,e,t){return s!==e?(t-s)/(e-s):0}function oa(s,e,t){return(1-t)*s+t*e}function bx(s,e,t,r){return oa(s,e,1-Math.exp(-t*r))}function Rx(s,e=1){return e-Math.abs(Ih(s,e*2)-e)}function Px(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Lx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Nx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Dx(s,e){return s+Math.random()*(e-s)}function Ix(s){return s*(.5-Math.random())}function Ux(s){s!==void 0&&(Nm=s);let e=Nm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ox(s){return s*ro}function Fx(s){return s*ha}function kx(s){return(s&s-1)===0&&s!==0}function zx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Bx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hx(s,e,t,r,a){const l=Math.cos,u=Math.sin,d=l(t/2),f=u(t/2),p=l((e+r)/2),m=u((e+r)/2),v=l((e-r)/2),x=u((e-r)/2),y=l((r-e)/2),M=u((r-e)/2);switch(a){case"XYX":s.set(d*m,f*v,f*x,d*p);break;case"YZY":s.set(f*x,d*m,f*v,d*p);break;case"ZXZ":s.set(f*v,f*x,d*m,d*p);break;case"XZX":s.set(d*m,f*M,f*y,d*p);break;case"YXY":s.set(f*y,d*m,f*M,d*p);break;case"ZYZ":s.set(f*M,f*y,d*m,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Zs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const os={DEG2RAD:ro,RAD2DEG:ha,generateUUID:go,clamp:hn,euclideanModulo:Ih,mapLinear:Ax,inverseLerp:Cx,lerp:oa,damp:bx,pingpong:Rx,smoothstep:Px,smootherstep:Lx,randInt:Nx,randFloat:Dx,randFloatSpread:Ix,seededRandom:Ux,degToRad:Ox,radToDeg:Fx,isPowerOfTwo:kx,ceilPowerOfTwo:zx,floorPowerOfTwo:Bx,setQuaternionFromProperEuler:Hx,normalize:Pn,denormalize:Zs};class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(hn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,r,a,l,u,d,f,p){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,p)}set(e,t,r,a,l,u,d,f,p){const m=this.elements;return m[0]=e,m[1]=a,m[2]=d,m[3]=t,m[4]=l,m[5]=f,m[6]=r,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],p=r[1],m=r[4],v=r[7],x=r[2],y=r[5],M=r[8],w=a[0],S=a[3],_=a[6],L=a[1],N=a[4],C=a[7],Z=a[2],z=a[5],k=a[8];return l[0]=u*w+d*L+f*Z,l[3]=u*S+d*N+f*z,l[6]=u*_+d*C+f*k,l[1]=p*w+m*L+v*Z,l[4]=p*S+m*N+v*z,l[7]=p*_+m*C+v*k,l[2]=x*w+y*L+M*Z,l[5]=x*S+y*N+M*z,l[8]=x*_+y*C+M*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8];return t*u*m-t*d*p-r*l*m+r*d*f+a*l*p-a*u*f}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],v=m*u-d*p,x=d*f-m*l,y=p*l-u*f,M=t*v+r*x+a*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=v*w,e[1]=(a*p-m*r)*w,e[2]=(d*r-a*u)*w,e[3]=x*w,e[4]=(m*t-a*f)*w,e[5]=(a*l-d*t)*w,e[6]=y*w,e[7]=(r*f-p*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*d)+u+e,-a*p,a*f,-a*(-p*u+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(td.makeScale(e,t)),this}rotate(e){return this.premultiply(td.makeRotation(-e)),this}translate(e,t){return this.premultiply(td.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const td=new gt;function o0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function sc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vx(){const s=sc("canvas");return s.style.display="block",s}const Dm={};function ra(s){s in Dm||(Dm[s]=!0,console.warn(s))}function Gx(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Wx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pt={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ot&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ot&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pr?cc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function so(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Im=[.64,.33,.3,.6,.15,.06],Um=[.2126,.7152,.0722],Om=[.3127,.329],Fm=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pt.define({[mo]:{primaries:Im,whitePoint:Om,transfer:cc,toXYZ:Fm,fromXYZ:km,luminanceCoefficients:Um,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:Im,whitePoint:Om,transfer:Ot,toXYZ:Fm,fromXYZ:km,luminanceCoefficients:Um,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}});let Fs;class Xx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=sc("canvas")),Fs.width=e.width,Fs.height=e.height;const r=Fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Qi(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Qi(t[r]/255)*255):t[r]=Qi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yx=0;class a0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=go(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(nd(a[u].image)):l.push(nd(a[u]))}else l=nd(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function nd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qx=0;class Dn extends ds{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,r=rs,a=rs,l=Pi,u=ss,d=Si,f=er,p=Dn.DEFAULT_ANISOTROPY,m=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=go(),this.name="",this.source=new a0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case $d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case $d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Yg;Dn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,r=0,a=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const f=e.elements,p=f[0],m=f[4],v=f[8],x=f[1],y=f[5],M=f[9],w=f[2],S=f[6],_=f[10];if(Math.abs(m-x)<.01&&Math.abs(v-w)<.01&&Math.abs(M-S)<.01){if(Math.abs(m+x)<.1&&Math.abs(v+w)<.1&&Math.abs(M+S)<.1&&Math.abs(p+y+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(p+1)/2,C=(y+1)/2,Z=(_+1)/2,z=(m+x)/4,k=(v+w)/4,B=(M+S)/4;return N>C&&N>Z?N<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(N),a=z/r,l=k/r):C>Z?C<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(C),r=z/a,l=B/a):Z<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(Z),r=k/l,a=B/l),this.set(r,a,l,t),this}let L=Math.sqrt((S-M)*(S-M)+(v-w)*(v-w)+(x-m)*(x-m));return Math.abs(L)<.001&&(L=1),this.x=(S-M)/L,this.y=(v-w)/L,this.z=(x-m)/L,this.w=Math.acos((p+y+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $x extends ds{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Dn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new a0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends $x{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class l0 extends Dn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kx extends Dn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class us{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let f=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];const x=l[u+0],y=l[u+1],M=l[u+2],w=l[u+3];if(d===0){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(d===1){e[t+0]=x,e[t+1]=y,e[t+2]=M,e[t+3]=w;return}if(v!==w||f!==x||p!==y||m!==M){let S=1-d;const _=f*x+p*y+m*M+v*w,L=_>=0?1:-1,N=1-_*_;if(N>Number.EPSILON){const Z=Math.sqrt(N),z=Math.atan2(Z,_*L);S=Math.sin(S*z)/Z,d=Math.sin(d*z)/Z}const C=d*L;if(f=f*S+x*C,p=p*S+y*C,m=m*S+M*C,v=v*S+w*C,S===1-d){const Z=1/Math.sqrt(f*f+p*p+m*m+v*v);f*=Z,p*=Z,m*=Z,v*=Z}}e[t]=f,e[t+1]=p,e[t+2]=m,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],f=r[a+1],p=r[a+2],m=r[a+3],v=l[u],x=l[u+1],y=l[u+2],M=l[u+3];return e[t]=d*M+m*v+f*y-p*x,e[t+1]=f*M+m*x+p*v-d*y,e[t+2]=p*M+m*y+d*x-f*v,e[t+3]=m*M-d*v-f*x-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,p=d(r/2),m=d(a/2),v=d(l/2),x=f(r/2),y=f(a/2),M=f(l/2);switch(u){case"XYZ":this._x=x*m*v+p*y*M,this._y=p*y*v-x*m*M,this._z=p*m*M+x*y*v,this._w=p*m*v-x*y*M;break;case"YXZ":this._x=x*m*v+p*y*M,this._y=p*y*v-x*m*M,this._z=p*m*M-x*y*v,this._w=p*m*v+x*y*M;break;case"ZXY":this._x=x*m*v-p*y*M,this._y=p*y*v+x*m*M,this._z=p*m*M+x*y*v,this._w=p*m*v-x*y*M;break;case"ZYX":this._x=x*m*v-p*y*M,this._y=p*y*v+x*m*M,this._z=p*m*M-x*y*v,this._w=p*m*v+x*y*M;break;case"YZX":this._x=x*m*v+p*y*M,this._y=p*y*v+x*m*M,this._z=p*m*M-x*y*v,this._w=p*m*v-x*y*M;break;case"XZY":this._x=x*m*v-p*y*M,this._y=p*y*v-x*m*M,this._z=p*m*M+x*y*v,this._w=p*m*v+x*y*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],f=t[9],p=t[2],m=t[6],v=t[10],x=r+d+v;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(m-f)*y,this._y=(l-p)*y,this._z=(u-a)*y}else if(r>d&&r>v){const y=2*Math.sqrt(1+r-d-v);this._w=(m-f)/y,this._x=.25*y,this._y=(a+u)/y,this._z=(l+p)/y}else if(d>v){const y=2*Math.sqrt(1+d-r-v);this._w=(l-p)/y,this._x=(a+u)/y,this._y=.25*y,this._z=(f+m)/y}else{const y=2*Math.sqrt(1+v-r-d);this._w=(u-a)/y,this._x=(l+p)/y,this._y=(f+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,f=t._y,p=t._z,m=t._w;return this._x=r*m+u*d+a*p-l*f,this._y=a*m+u*f+l*d-r*p,this._z=l*m+u*p+r*f-a*d,this._w=u*m-r*d-a*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const y=1-t;return this._w=y*u+t*this._w,this._x=y*r+t*this._x,this._y=y*a+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),m=Math.atan2(p,d),v=Math.sin((1-t)*m)/p,x=Math.sin(t*m)/p;return this._w=u*v+this._w*x,this._x=r*v+this._x*x,this._y=a*v+this._y*x,this._z=l*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,r=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,f=e.w,p=2*(u*a-d*r),m=2*(d*t-l*a),v=2*(l*r-u*t);return this.x=t+f*p+u*v-d*m,this.y=r+f*m+d*p-l*v,this.z=a+f*v+l*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=a*f-l*d,this.y=l*u-r*f,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(hn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const id=new F,zm=new us;class vo{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,_i):_i.fromBufferAttribute(l,u),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),El.copy(r.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jo),wl.subVectors(this.max,Jo),ks.subVectors(e.a,Jo),zs.subVectors(e.b,Jo),Bs.subVectors(e.c,Jo),Er.subVectors(zs,ks),wr.subVectors(Bs,zs),$r.subVectors(ks,Bs);let t=[0,-Er.z,Er.y,0,-wr.z,wr.y,0,-$r.z,$r.y,Er.z,0,-Er.x,wr.z,0,-wr.x,$r.z,0,-$r.x,-Er.y,Er.x,0,-wr.y,wr.x,0,-$r.y,$r.x,0];return!rd(t,ks,zs,Bs,wl)||(t=[1,0,0,0,1,0,0,0,1],!rd(t,ks,zs,Bs,wl))?!1:(Tl.crossVectors(Er,wr),t=[Tl.x,Tl.y,Tl.z],rd(t,ks,zs,Bs,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gi=[new F,new F,new F,new F,new F,new F,new F,new F],_i=new F,El=new vo,ks=new F,zs=new F,Bs=new F,Er=new F,wr=new F,$r=new F,Jo=new F,wl=new F,Tl=new F,Kr=new F;function rd(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Kr.fromArray(s,l);const d=a.x*Math.abs(Kr.x)+a.y*Math.abs(Kr.y)+a.z*Math.abs(Kr.z),f=e.dot(Kr),p=t.dot(Kr),m=r.dot(Kr);if(Math.max(-Math.max(f,p,m),Math.min(f,p,m))>d)return!1}return!0}const Zx=new vo,Qo=new F,sd=new F;class uc{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Zx.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);const t=Qo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Qo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(sd)),this.expandByPoint(Qo.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wi=new F,od=new F,Al=new F,Tr=new F,ad=new F,Cl=new F,ld=new F;class dc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){od.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(od);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Al),d=Tr.dot(this.direction),f=-Tr.dot(Al),p=Tr.lengthSq(),m=Math.abs(1-u*u);let v,x,y,M;if(m>0)if(v=u*f-d,x=u*d-f,M=l*m,v>=0)if(x>=-M)if(x<=M){const w=1/m;v*=w,x*=w,y=v*(v+u*x+2*d)+x*(u*v+x+2*f)+p}else x=l,v=Math.max(0,-(u*x+d)),y=-v*v+x*(x+2*f)+p;else x=-l,v=Math.max(0,-(u*x+d)),y=-v*v+x*(x+2*f)+p;else x<=-M?(v=Math.max(0,-(-u*l+d)),x=v>0?-l:Math.min(Math.max(-l,-f),l),y=-v*v+x*(x+2*f)+p):x<=M?(v=0,x=Math.min(Math.max(-l,-f),l),y=x*(x+2*f)+p):(v=Math.max(0,-(u*l+d)),x=v>0?l:Math.min(Math.max(-l,-f),l),y=-v*v+x*(x+2*f)+p);else x=u>0?-l:l,v=Math.max(0,-(u*x+d)),y=-v*v+x*(x+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(od).addScaledVector(Al,x),y}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);const r=Wi.dot(this.direction),a=Wi.dot(Wi)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,f;const p=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,a=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,a=(e.min.x-x.x)*p),m>=0?(l=(e.min.y-x.y)*m,u=(e.max.y-x.y)*m):(l=(e.max.y-x.y)*m,u=(e.min.y-x.y)*m),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),v>=0?(d=(e.min.z-x.z)*v,f=(e.max.z-x.z)*v):(d=(e.max.z-x.z)*v,f=(e.min.z-x.z)*v),r>f||d>a)||((d>r||r!==r)&&(r=d),(f<a||a!==a)&&(a=f),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,r,a,l){ad.subVectors(t,e),Cl.subVectors(r,e),ld.crossVectors(ad,Cl);let u=this.direction.dot(ld),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Tr.subVectors(this.origin,e);const f=d*this.direction.dot(Cl.crossVectors(Tr,Cl));if(f<0)return null;const p=d*this.direction.dot(ad.cross(Tr));if(p<0||f+p>u)return null;const m=-d*Tr.dot(ld);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,t,r,a,l,u,d,f,p,m,v,x,y,M,w,S){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,p,m,v,x,y,M,w,S)}set(e,t,r,a,l,u,d,f,p,m,v,x,y,M,w,S){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=a,_[1]=l,_[5]=u,_[9]=d,_[13]=f,_[2]=p,_[6]=m,_[10]=v,_[14]=x,_[3]=y,_[7]=M,_[11]=w,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Hs.setFromMatrixColumn(e,0).length(),l=1/Hs.setFromMatrixColumn(e,1).length(),u=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(a),p=Math.sin(a),m=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const x=u*m,y=u*v,M=d*m,w=d*v;t[0]=f*m,t[4]=-f*v,t[8]=p,t[1]=y+M*p,t[5]=x-w*p,t[9]=-d*f,t[2]=w-x*p,t[6]=M+y*p,t[10]=u*f}else if(e.order==="YXZ"){const x=f*m,y=f*v,M=p*m,w=p*v;t[0]=x+w*d,t[4]=M*d-y,t[8]=u*p,t[1]=u*v,t[5]=u*m,t[9]=-d,t[2]=y*d-M,t[6]=w+x*d,t[10]=u*f}else if(e.order==="ZXY"){const x=f*m,y=f*v,M=p*m,w=p*v;t[0]=x-w*d,t[4]=-u*v,t[8]=M+y*d,t[1]=y+M*d,t[5]=u*m,t[9]=w-x*d,t[2]=-u*p,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const x=u*m,y=u*v,M=d*m,w=d*v;t[0]=f*m,t[4]=M*p-y,t[8]=x*p+w,t[1]=f*v,t[5]=w*p+x,t[9]=y*p-M,t[2]=-p,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const x=u*f,y=u*p,M=d*f,w=d*p;t[0]=f*m,t[4]=w-x*v,t[8]=M*v+y,t[1]=v,t[5]=u*m,t[9]=-d*m,t[2]=-p*m,t[6]=y*v+M,t[10]=x-w*v}else if(e.order==="XZY"){const x=u*f,y=u*p,M=d*f,w=d*p;t[0]=f*m,t[4]=-v,t[8]=p*m,t[1]=x*v+w,t[5]=u*m,t[9]=y*v-M,t[2]=M*v-y,t[6]=d*m,t[10]=w*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jx,e,Qx)}lookAt(e,t,r){const a=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ar.crossVectors(r,qn),Ar.lengthSq()===0&&(Math.abs(r.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ar.crossVectors(r,qn)),Ar.normalize(),bl.crossVectors(qn,Ar),a[0]=Ar.x,a[4]=bl.x,a[8]=qn.x,a[1]=Ar.y,a[5]=bl.y,a[9]=qn.y,a[2]=Ar.z,a[6]=bl.z,a[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],p=r[12],m=r[1],v=r[5],x=r[9],y=r[13],M=r[2],w=r[6],S=r[10],_=r[14],L=r[3],N=r[7],C=r[11],Z=r[15],z=a[0],k=a[4],B=a[8],P=a[12],b=a[1],V=a[5],ee=a[9],X=a[13],oe=a[2],ue=a[6],W=a[10],H=a[14],U=a[3],q=a[7],$=a[11],D=a[15];return l[0]=u*z+d*b+f*oe+p*U,l[4]=u*k+d*V+f*ue+p*q,l[8]=u*B+d*ee+f*W+p*$,l[12]=u*P+d*X+f*H+p*D,l[1]=m*z+v*b+x*oe+y*U,l[5]=m*k+v*V+x*ue+y*q,l[9]=m*B+v*ee+x*W+y*$,l[13]=m*P+v*X+x*H+y*D,l[2]=M*z+w*b+S*oe+_*U,l[6]=M*k+w*V+S*ue+_*q,l[10]=M*B+w*ee+S*W+_*$,l[14]=M*P+w*X+S*H+_*D,l[3]=L*z+N*b+C*oe+Z*U,l[7]=L*k+N*V+C*ue+Z*q,l[11]=L*B+N*ee+C*W+Z*$,l[15]=L*P+N*X+C*H+Z*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],f=e[9],p=e[13],m=e[2],v=e[6],x=e[10],y=e[14],M=e[3],w=e[7],S=e[11],_=e[15];return M*(+l*f*v-a*p*v-l*d*x+r*p*x+a*d*y-r*f*y)+w*(+t*f*y-t*p*x+l*u*x-a*u*y+a*p*m-l*f*m)+S*(+t*p*v-t*d*y-l*u*v+r*u*y+l*d*m-r*p*m)+_*(-a*d*m-t*f*v+t*d*x+a*u*v-r*u*x+r*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],v=e[9],x=e[10],y=e[11],M=e[12],w=e[13],S=e[14],_=e[15],L=v*S*p-w*x*p+w*f*y-d*S*y-v*f*_+d*x*_,N=M*x*p-m*S*p-M*f*y+u*S*y+m*f*_-u*x*_,C=m*w*p-M*v*p+M*d*y-u*w*y-m*d*_+u*v*_,Z=M*v*f-m*w*f-M*d*x+u*w*x+m*d*S-u*v*S,z=t*L+r*N+a*C+l*Z;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/z;return e[0]=L*k,e[1]=(w*x*l-v*S*l-w*a*y+r*S*y+v*a*_-r*x*_)*k,e[2]=(d*S*l-w*f*l+w*a*p-r*S*p-d*a*_+r*f*_)*k,e[3]=(v*f*l-d*x*l-v*a*p+r*x*p+d*a*y-r*f*y)*k,e[4]=N*k,e[5]=(m*S*l-M*x*l+M*a*y-t*S*y-m*a*_+t*x*_)*k,e[6]=(M*f*l-u*S*l-M*a*p+t*S*p+u*a*_-t*f*_)*k,e[7]=(u*x*l-m*f*l+m*a*p-t*x*p-u*a*y+t*f*y)*k,e[8]=C*k,e[9]=(M*v*l-m*w*l-M*r*y+t*w*y+m*r*_-t*v*_)*k,e[10]=(u*w*l-M*d*l+M*r*p-t*w*p-u*r*_+t*d*_)*k,e[11]=(m*d*l-u*v*l-m*r*p+t*v*p+u*r*y-t*d*y)*k,e[12]=Z*k,e[13]=(m*w*a-M*v*a+M*r*x-t*w*x-m*r*S+t*v*S)*k,e[14]=(M*d*a-u*w*a-M*r*f+t*w*f+u*r*S-t*d*S)*k,e[15]=(u*v*a-m*d*a+m*r*f-t*v*f-u*r*x+t*d*x)*k,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,p=l*u,m=l*d;return this.set(p*u+r,p*d-a*f,p*f+a*d,0,p*d+a*f,m*d+r,m*f-a*u,0,p*f-a*d,m*f+a*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,p=l+l,m=u+u,v=d+d,x=l*p,y=l*m,M=l*v,w=u*m,S=u*v,_=d*v,L=f*p,N=f*m,C=f*v,Z=r.x,z=r.y,k=r.z;return a[0]=(1-(w+_))*Z,a[1]=(y+C)*Z,a[2]=(M-N)*Z,a[3]=0,a[4]=(y-C)*z,a[5]=(1-(x+_))*z,a[6]=(S+L)*z,a[7]=0,a[8]=(M+N)*k,a[9]=(S-L)*k,a[10]=(1-(x+w))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Hs.set(a[0],a[1],a[2]).length();const u=Hs.set(a[4],a[5],a[6]).length(),d=Hs.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],xi.copy(this);const p=1/l,m=1/u,v=1/d;return xi.elements[0]*=p,xi.elements[1]*=p,xi.elements[2]*=p,xi.elements[4]*=m,xi.elements[5]*=m,xi.elements[6]*=m,xi.elements[8]*=v,xi.elements[9]*=v,xi.elements[10]*=v,t.setFromRotationMatrix(xi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=Ji){const f=this.elements,p=2*l/(t-e),m=2*l/(r-a),v=(t+e)/(t-e),x=(r+a)/(r-a);let y,M;if(d===Ji)y=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(d===rc)y=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=p,f[4]=0,f[8]=v,f[12]=0,f[1]=0,f[5]=m,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=Ji){const f=this.elements,p=1/(t-e),m=1/(r-a),v=1/(u-l),x=(t+e)*p,y=(r+a)*m;let M,w;if(d===Ji)M=(u+l)*v,w=-2*v;else if(d===rc)M=l*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-x,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-y,f[2]=0,f[6]=0,f[10]=w,f[14]=-M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Hs=new F,xi=new Ht,Jx=new F(0,0,0),Qx=new F(1,1,1),Ar=new F,bl=new F,qn=new F,Bm=new Ht,Hm=new us;class Li{constructor(e=0,t=0,r=0,a=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],f=a[1],p=a[5],m=a[9],v=a[2],x=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(hn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-hn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(hn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,p),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-m,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hm.setFromEuler(this),this.setFromQuaternion(Hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ey=0;const Vm=new F,Vs=new us,ji=new Ht,Rl=new F,ea=new F,ty=new F,ny=new us,Gm=new F(1,0,0),Wm=new F(0,1,0),jm=new F(0,0,1),Xm={type:"added"},iy={type:"removed"},Gs={type:"childadded",child:null},cd={type:"childremoved",child:null};class gn extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new F,t=new Li,r=new us,a=new F(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ht},normalMatrix:{value:new gt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Gm,e)}rotateY(e){return this.rotateOnAxis(Wm,e)}rotateZ(e){return this.rotateOnAxis(jm,e)}translateOnAxis(e,t){return Vm.copy(e).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gm,e)}translateY(e){return this.translateOnAxis(Wm,e)}translateZ(e){return this.translateOnAxis(jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Rl.copy(e):Rl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ea,Rl,this.up):ji.lookAt(Rl,ea,this.up),this.quaternion.setFromRotationMatrix(ji),a&&(ji.extractRotation(a.matrixWorld),Vs.setFromRotationMatrix(ji),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xm),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iy),cd.child=e,this.dispatchEvent(cd),cd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xm),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,ty),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,ny,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let p=0,m=f.length;p<m;p++){const v=f[p];l(e.shapes,v)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(l(e.materials,this.material[f]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];a.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),p=u(e.textures),m=u(e.images),v=u(e.shapes),x=u(e.skeletons),y=u(e.animations),M=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),m.length>0&&(r.images=m),v.length>0&&(r.shapes=v),x.length>0&&(r.skeletons=x),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=a,r;function u(d){const f=[];for(const p in d){const m=d[p];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}gn.DEFAULT_UP=new F(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new F,Xi=new F,ud=new F,Yi=new F,Ws=new F,js=new F,Ym=new F,dd=new F,hd=new F,fd=new F,pd=new kt,md=new kt,gd=new kt;class li{constructor(e=new F,t=new F,r=new F){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),yi.subVectors(e,t),a.cross(yi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){yi.subVectors(a,t),Xi.subVectors(r,t),ud.subVectors(e,t);const u=yi.dot(yi),d=yi.dot(Xi),f=yi.dot(ud),p=Xi.dot(Xi),m=Xi.dot(ud),v=u*p-d*d;if(v===0)return l.set(0,0,0),null;const x=1/v,y=(p*f-d*m)*x,M=(u*m-d*f)*x;return l.set(1-y-M,M,y)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,r,a,l,u,d,f){return this.getBarycoord(e,t,r,a,Yi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Yi.x),f.addScaledVector(u,Yi.y),f.addScaledVector(d,Yi.z),f)}static getInterpolatedAttribute(e,t,r,a,l,u){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(e,t),md.fromBufferAttribute(e,r),gd.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(pd,l.x),u.addScaledVector(md,l.y),u.addScaledVector(gd,l.z),u}static isFrontFacing(e,t,r,a){return yi.subVectors(r,t),Xi.subVectors(e,t),yi.cross(Xi).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),yi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return li.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;Ws.subVectors(a,r),js.subVectors(l,r),dd.subVectors(e,r);const f=Ws.dot(dd),p=js.dot(dd);if(f<=0&&p<=0)return t.copy(r);hd.subVectors(e,a);const m=Ws.dot(hd),v=js.dot(hd);if(m>=0&&v<=m)return t.copy(a);const x=f*v-m*p;if(x<=0&&f>=0&&m<=0)return u=f/(f-m),t.copy(r).addScaledVector(Ws,u);fd.subVectors(e,l);const y=Ws.dot(fd),M=js.dot(fd);if(M>=0&&y<=M)return t.copy(l);const w=y*p-f*M;if(w<=0&&p>=0&&M<=0)return d=p/(p-M),t.copy(r).addScaledVector(js,d);const S=m*M-y*v;if(S<=0&&v-m>=0&&y-M>=0)return Ym.subVectors(l,a),d=(v-m)/(v-m+(y-M)),t.copy(a).addScaledVector(Ym,d);const _=1/(S+w+x);return u=w*_,d=x*_,t.copy(r).addScaledVector(Ws,u).addScaledVector(js,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function vd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ct{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Pt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Pt.workingColorSpace){if(e=Ih(e,1),t=hn(t,0,1),r=hn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=vd(u,l,e+1/3),this.g=vd(u,l,e),this.b=vd(u,l,e-1/3)}return Pt.toWorkingColorSpace(this,a),this}setStyle(e,t=Zn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){const r=c0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return Pt.fromWorkingColorSpace(wn.copy(this),e),Math.round(hn(wn.r*255,0,255))*65536+Math.round(hn(wn.g*255,0,255))*256+Math.round(hn(wn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(wn.copy(this),t);const r=wn.r,a=wn.g,l=wn.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let f,p;const m=(d+u)/2;if(d===u)f=0,p=0;else{const v=u-d;switch(p=m<=.5?v/(u+d):v/(2-u-d),u){case r:f=(a-l)/v+(a<l?6:0);break;case a:f=(l-r)/v+2;break;case l:f=(r-a)/v+4;break}f/=6}return e.h=f,e.s=p,e.l=m,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Zn){Pt.fromWorkingColorSpace(wn.copy(this),e);const t=wn.r,r=wn.g,a=wn.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(Pl);const r=oa(Cr.h,Pl.h,t),a=oa(Cr.s,Pl.s,t),l=oa(Cr.l,Pl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Ct;Ct.NAMES=c0;let ry=0;class _o extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=go(),this.name="",this.blending=no,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=zd,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(r.blending=this.blending),this.side!==Dr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==kd&&(r.blendSrc=this.blendSrc),this.blendDst!==zd&&(r.blendDst=this.blendDst),this.blendEquation!==ns&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oh extends _o{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=jg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qt=new F,Ll=new qe;class ci{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Pm,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ll.fromBufferAttribute(this,t),Ll.applyMatrix3(e),this.setXY(t,Ll.x,Ll.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Zs(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Pn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),r=Pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),r=Pn(r,this.array),a=Pn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),r=Pn(r,this.array),a=Pn(a,this.array),l=Pn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pm&&(e.usage=this.usage),e}}class u0 extends ci{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class d0 extends ci{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Kt extends ci{constructor(e,t,r){super(new Float32Array(e),t,r)}}let sy=0;const ai=new Ht,_d=new gn,Xs=new F,$n=new vo,ta=new vo,dn=new F;class In extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o0(e)?d0:u0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new gt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,r){return ai.makeTranslation(e,t,r),this.applyMatrix4(ai),this}scale(e,t,r){return ai.makeScale(e,t,r),this.applyMatrix4(ai),this}lookAt(e){return _d.lookAt(e),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Kt(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];$n.setFromBufferAttribute(l),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const r=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];ta.setFromBufferAttribute(d),this.morphTargetsRelative?(dn.addVectors($n.min,ta.min),$n.expandByPoint(dn),dn.addVectors($n.max,ta.max),$n.expandByPoint(dn)):($n.expandByPoint(ta.min),$n.expandByPoint(ta.max))}$n.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)dn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(dn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let p=0,m=d.count;p<m;p++)dn.fromBufferAttribute(d,p),f&&(Xs.fromBufferAttribute(e,p),dn.add(Xs)),a=Math.max(a,r.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],f=[];for(let B=0;B<r.count;B++)d[B]=new F,f[B]=new F;const p=new F,m=new F,v=new F,x=new qe,y=new qe,M=new qe,w=new F,S=new F;function _(B,P,b){p.fromBufferAttribute(r,B),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,b),x.fromBufferAttribute(l,B),y.fromBufferAttribute(l,P),M.fromBufferAttribute(l,b),m.sub(p),v.sub(p),y.sub(x),M.sub(x);const V=1/(y.x*M.y-M.x*y.y);isFinite(V)&&(w.copy(m).multiplyScalar(M.y).addScaledVector(v,-y.y).multiplyScalar(V),S.copy(v).multiplyScalar(y.x).addScaledVector(m,-M.x).multiplyScalar(V),d[B].add(w),d[P].add(w),d[b].add(w),f[B].add(S),f[P].add(S),f[b].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let B=0,P=L.length;B<P;++B){const b=L[B],V=b.start,ee=b.count;for(let X=V,oe=V+ee;X<oe;X+=3)_(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const N=new F,C=new F,Z=new F,z=new F;function k(B){Z.fromBufferAttribute(a,B),z.copy(Z);const P=d[B];N.copy(P),N.sub(Z.multiplyScalar(Z.dot(P))).normalize(),C.crossVectors(z,P);const V=C.dot(f[B])<0?-1:1;u.setXYZW(B,N.x,N.y,N.z,V)}for(let B=0,P=L.length;B<P;++B){const b=L[B],V=b.start,ee=b.count;for(let X=V,oe=V+ee;X<oe;X+=3)k(e.getX(X+0)),k(e.getX(X+1)),k(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,y=r.count;x<y;x++)r.setXYZ(x,0,0,0);const a=new F,l=new F,u=new F,d=new F,f=new F,p=new F,m=new F,v=new F;if(e)for(let x=0,y=e.count;x<y;x+=3){const M=e.getX(x+0),w=e.getX(x+1),S=e.getX(x+2);a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,S),m.subVectors(u,l),v.subVectors(a,l),m.cross(v),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),d.add(m),f.add(m),p.add(m),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let x=0,y=t.count;x<y;x+=3)a.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),m.subVectors(u,l),v.subVectors(a,l),m.cross(v),r.setXYZ(x+0,m.x,m.y,m.z),r.setXYZ(x+1,m.x,m.y,m.z),r.setXYZ(x+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(d,f){const p=d.array,m=d.itemSize,v=d.normalized,x=new p.constructor(f.length*m);let y=0,M=0;for(let w=0,S=f.length;w<S;w++){d.isInterleavedBufferAttribute?y=f[w]*d.data.stride+d.offset:y=f[w]*m;for(let _=0;_<m;_++)x[M++]=p[y++]}return new ci(x,m,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new In,r=this.index.array,a=this.attributes;for(const d in a){const f=a[d],p=e(f,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const f=[],p=l[d];for(let m=0,v=p.length;m<v;m++){const x=p[m],y=e(x,r);f.push(y)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],m=[];for(let v=0,x=p.length;v<x;v++){const y=p[v];m.push(y.toJSON(e.data))}m.length>0&&(a[f]=m,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const p in a){const m=a[p];this.setAttribute(p,m.clone(t))}const l=e.morphAttributes;for(const p in l){const m=[],v=l[p];for(let x=0,y=v.length;x<y;x++)m.push(v[x].clone(t));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,m=u.length;p<m;p++){const v=u[p];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qm=new Ht,Zr=new dc,Nl=new uc,$m=new F,Dl=new F,Il=new F,Ul=new F,xd=new F,Ol=new F,Km=new F,Fl=new F;class Me extends gn{constructor(e=new In,t=new Oh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){Ol.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const m=d[f],v=l[f];m!==0&&(xd.fromBufferAttribute(v,e),u?Ol.addScaledVector(xd,m):Ol.addScaledVector(xd.sub(t),m))}t.add(Ol)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Nl.copy(r.boundingSphere),Nl.applyMatrix4(l),Zr.copy(e.ray).recast(e.near),!(Nl.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Nl,$m)===null||Zr.origin.distanceToSquared($m)>(e.far-e.near)**2))&&(qm.copy(l).invert(),Zr.copy(e.ray).applyMatrix4(qm),!(r.boundingBox!==null&&Zr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,p=l.attributes.uv,m=l.attributes.uv1,v=l.attributes.normal,x=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(u))for(let M=0,w=x.length;M<w;M++){const S=x[M],_=u[S.materialIndex],L=Math.max(S.start,y.start),N=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let C=L,Z=N;C<Z;C+=3){const z=d.getX(C),k=d.getX(C+1),B=d.getX(C+2);a=kl(this,_,e,r,p,m,v,z,k,B),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let S=M,_=w;S<_;S+=3){const L=d.getX(S),N=d.getX(S+1),C=d.getX(S+2);a=kl(this,u,e,r,p,m,v,L,N,C),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(u))for(let M=0,w=x.length;M<w;M++){const S=x[M],_=u[S.materialIndex],L=Math.max(S.start,y.start),N=Math.min(f.count,Math.min(S.start+S.count,y.start+y.count));for(let C=L,Z=N;C<Z;C+=3){const z=C,k=C+1,B=C+2;a=kl(this,_,e,r,p,m,v,z,k,B),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),w=Math.min(f.count,y.start+y.count);for(let S=M,_=w;S<_;S+=3){const L=S,N=S+1,C=S+2;a=kl(this,u,e,r,p,m,v,L,N,C),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}}}function oy(s,e,t,r,a,l,u,d){let f;if(e.side===Nn?f=r.intersectTriangle(u,l,a,!0,d):f=r.intersectTriangle(a,l,u,e.side===Dr,d),f===null)return null;Fl.copy(d),Fl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Fl);return p<t.near||p>t.far?null:{distance:p,point:Fl.clone(),object:s}}function kl(s,e,t,r,a,l,u,d,f,p){s.getVertexPosition(d,Dl),s.getVertexPosition(f,Il),s.getVertexPosition(p,Ul);const m=oy(s,e,t,r,Dl,Il,Ul,Km);if(m){const v=new F;li.getBarycoord(Km,Dl,Il,Ul,v),a&&(m.uv=li.getInterpolatedAttribute(a,d,f,p,v,new qe)),l&&(m.uv1=li.getInterpolatedAttribute(l,d,f,p,v,new qe)),u&&(m.normal=li.getInterpolatedAttribute(u,d,f,p,v,new F),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const x={a:d,b:f,c:p,normal:new F,materialIndex:0};li.getNormal(Dl,Il,Ul,x.normal),m.face=x,m.barycoord=v}return m}class St extends In{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],m=[],v=[];let x=0,y=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,a,u,2),M("x","z","y",1,-1,e,r,-t,a,u,3),M("x","y","z",1,-1,e,t,r,a,l,4),M("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(v,2));function M(w,S,_,L,N,C,Z,z,k,B,P){const b=C/k,V=Z/B,ee=C/2,X=Z/2,oe=z/2,ue=k+1,W=B+1;let H=0,U=0;const q=new F;for(let $=0;$<W;$++){const D=$*V-X;for(let ne=0;ne<ue;ne++){const Re=ne*b-ee;q[w]=Re*L,q[S]=D*N,q[_]=oe,p.push(q.x,q.y,q.z),q[w]=0,q[S]=0,q[_]=z>0?1:-1,m.push(q.x,q.y,q.z),v.push(ne/k),v.push(1-$/B),H+=1}}for(let $=0;$<B;$++)for(let D=0;D<k;D++){const ne=x+D+ue*$,Re=x+D+ue*($+1),ie=x+(D+1)+ue*($+1),he=x+(D+1)+ue*$;f.push(ne,Re,he),f.push(Re,ie,he),U+=6}d.addGroup(y,U,P),y+=U,x+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Ln(s){const e={};for(let t=0;t<s.length;t++){const r=fo(s[t]);for(const a in r)e[a]=r[a]}return e}function ay(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function h0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const ly={clone:fo,merge:Ln};var cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ir extends _o{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cy,this.fragmentShader=uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=ay(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class f0 extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const br=new F,Zm=new qe,Jm=new qe;class Jn extends f0{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Zm,Jm),t.subVectors(Jm,Zm)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ro*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*a/f,t-=u.offsetY*r/p,a*=u.width/f,r*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,qs=1;class dy extends gn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Jn(Ys,qs,e,t);a.layers=this.layers,this.add(a);const l=new Jn(Ys,qs,e,t);l.layers=this.layers,this.add(l);const u=new Jn(Ys,qs,e,t);u.layers=this.layers,this.add(u);const d=new Jn(Ys,qs,e,t);d.layers=this.layers,this.add(d);const f=new Jn(Ys,qs,e,t);f.layers=this.layers,this.add(f);const p=new Jn(Ys,qs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,f]=t;for(const p of t)this.remove(p);if(e===Ji)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===rc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,p,m]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,f),e.setRenderTarget(r,4,a),e.render(t,p),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,m),e.setRenderTarget(v,x,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class p0 extends Dn{constructor(e,t,r,a,l,u,d,f,p,m){e=e!==void 0?e:[],t=t!==void 0?t:lo,super(e,t,r,a,l,u,d,f,p,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hy extends cs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new p0(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new St(5,5,5),l=new Ir({name:"CubemapFromEquirect",uniforms:fo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Nn,blending:Lr});l.uniforms.tEquirect.value=t;const u=new Me(a,l),d=t.minFilter;return t.minFilter===ss&&(t.minFilter=Pi),new dy(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}const yd=new F,fy=new F,py=new gt;class Rr{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=yd.subVectors(r,t).cross(fy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(yd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||py.getNormalMatrix(e),a=this.coplanarPoint(yd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jr=new uc,zl=new F;class Fh{constructor(e=new Rr,t=new Rr,r=new Rr,a=new Rr,l=new Rr,u=new Rr){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ji){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],f=a[3],p=a[4],m=a[5],v=a[6],x=a[7],y=a[8],M=a[9],w=a[10],S=a[11],_=a[12],L=a[13],N=a[14],C=a[15];if(r[0].setComponents(f-l,x-p,S-y,C-_).normalize(),r[1].setComponents(f+l,x+p,S+y,C+_).normalize(),r[2].setComponents(f+u,x+m,S+M,C+L).normalize(),r[3].setComponents(f-u,x-m,S-M,C-L).normalize(),r[4].setComponents(f-d,x-v,S-w,C-N).normalize(),t===Ji)r[5].setComponents(f+d,x+v,S+w,C+N).normalize();else if(t===rc)r[5].setComponents(d,v,w,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){return Jr.center.set(0,0,0),Jr.radius=.7071067811865476,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(zl.x=a.normal.x>0?e.max.x:e.min.x,zl.y=a.normal.y>0?e.max.y:e.min.y,zl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function m0(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function my(s){const e=new WeakMap;function t(d,f){const p=d.array,m=d.usage,v=p.byteLength,x=s.createBuffer();s.bindBuffer(f,x),s.bufferData(f,p,m),d.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,f,p){const m=f.array,v=f.updateRanges;if(s.bindBuffer(p,d),v.length===0)s.bufferSubData(p,0,m);else{v.sort((y,M)=>y.start-M.start);let x=0;for(let y=1;y<v.length;y++){const M=v[x],w=v[y];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++x,v[x]=w)}v.length=x+1;for(let y=0,M=v.length;y<M;y++){const w=v[y];s.bufferSubData(p,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,f),p.version=d.version}}return{get:a,remove:l,update:u}}class ma extends In{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(a),p=d+1,m=f+1,v=e/d,x=t/f,y=[],M=[],w=[],S=[];for(let _=0;_<m;_++){const L=_*x-u;for(let N=0;N<p;N++){const C=N*v-l;M.push(C,-L,0),w.push(0,0,1),S.push(N/d),S.push(1-_/f)}}for(let _=0;_<f;_++)for(let L=0;L<d;L++){const N=L+p*_,C=L+p*(_+1),Z=L+1+p*(_+1),z=L+1+p*_;y.push(N,C,z),y.push(C,Z,z)}this.setIndex(y),this.setAttribute("position",new Kt(M,3)),this.setAttribute("normal",new Kt(w,3)),this.setAttribute("uv",new Kt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.width,e.height,e.widthSegments,e.heightSegments)}}var gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,My=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,by=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ry=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Py=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,By=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ky=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_S=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ES=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,TS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,PS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,NS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,IS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,US=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$S=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,JS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,QS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,eM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,iM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_M=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,MM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,EM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,PM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,IM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,OM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,FM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,BM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,WM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,YM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_t={alphahash_fragment:gy,alphahash_pars_fragment:vy,alphamap_fragment:_y,alphamap_pars_fragment:xy,alphatest_fragment:yy,alphatest_pars_fragment:Sy,aomap_fragment:My,aomap_pars_fragment:Ey,batching_pars_vertex:wy,batching_vertex:Ty,begin_vertex:Ay,beginnormal_vertex:Cy,bsdfs:by,iridescence_fragment:Ry,bumpmap_pars_fragment:Py,clipping_planes_fragment:Ly,clipping_planes_pars_fragment:Ny,clipping_planes_pars_vertex:Dy,clipping_planes_vertex:Iy,color_fragment:Uy,color_pars_fragment:Oy,color_pars_vertex:Fy,color_vertex:ky,common:zy,cube_uv_reflection_fragment:By,defaultnormal_vertex:Hy,displacementmap_pars_vertex:Vy,displacementmap_vertex:Gy,emissivemap_fragment:Wy,emissivemap_pars_fragment:jy,colorspace_fragment:Xy,colorspace_pars_fragment:Yy,envmap_fragment:qy,envmap_common_pars_fragment:$y,envmap_pars_fragment:Ky,envmap_pars_vertex:Zy,envmap_physical_pars_fragment:lS,envmap_vertex:Jy,fog_vertex:Qy,fog_pars_vertex:eS,fog_fragment:tS,fog_pars_fragment:nS,gradientmap_pars_fragment:iS,lightmap_pars_fragment:rS,lights_lambert_fragment:sS,lights_lambert_pars_fragment:oS,lights_pars_begin:aS,lights_toon_fragment:cS,lights_toon_pars_fragment:uS,lights_phong_fragment:dS,lights_phong_pars_fragment:hS,lights_physical_fragment:fS,lights_physical_pars_fragment:pS,lights_fragment_begin:mS,lights_fragment_maps:gS,lights_fragment_end:vS,logdepthbuf_fragment:_S,logdepthbuf_pars_fragment:xS,logdepthbuf_pars_vertex:yS,logdepthbuf_vertex:SS,map_fragment:MS,map_pars_fragment:ES,map_particle_fragment:wS,map_particle_pars_fragment:TS,metalnessmap_fragment:AS,metalnessmap_pars_fragment:CS,morphinstance_vertex:bS,morphcolor_vertex:RS,morphnormal_vertex:PS,morphtarget_pars_vertex:LS,morphtarget_vertex:NS,normal_fragment_begin:DS,normal_fragment_maps:IS,normal_pars_fragment:US,normal_pars_vertex:OS,normal_vertex:FS,normalmap_pars_fragment:kS,clearcoat_normal_fragment_begin:zS,clearcoat_normal_fragment_maps:BS,clearcoat_pars_fragment:HS,iridescence_pars_fragment:VS,opaque_fragment:GS,packing:WS,premultiplied_alpha_fragment:jS,project_vertex:XS,dithering_fragment:YS,dithering_pars_fragment:qS,roughnessmap_fragment:$S,roughnessmap_pars_fragment:KS,shadowmap_pars_fragment:ZS,shadowmap_pars_vertex:JS,shadowmap_vertex:QS,shadowmask_pars_fragment:eM,skinbase_vertex:tM,skinning_pars_vertex:nM,skinning_vertex:iM,skinnormal_vertex:rM,specularmap_fragment:sM,specularmap_pars_fragment:oM,tonemapping_fragment:aM,tonemapping_pars_fragment:lM,transmission_fragment:cM,transmission_pars_fragment:uM,uv_pars_fragment:dM,uv_pars_vertex:hM,uv_vertex:fM,worldpos_vertex:pM,background_vert:mM,background_frag:gM,backgroundCube_vert:vM,backgroundCube_frag:_M,cube_vert:xM,cube_frag:yM,depth_vert:SM,depth_frag:MM,distanceRGBA_vert:EM,distanceRGBA_frag:wM,equirect_vert:TM,equirect_frag:AM,linedashed_vert:CM,linedashed_frag:bM,meshbasic_vert:RM,meshbasic_frag:PM,meshlambert_vert:LM,meshlambert_frag:NM,meshmatcap_vert:DM,meshmatcap_frag:IM,meshnormal_vert:UM,meshnormal_frag:OM,meshphong_vert:FM,meshphong_frag:kM,meshphysical_vert:zM,meshphysical_frag:BM,meshtoon_vert:HM,meshtoon_frag:VM,points_vert:GM,points_frag:WM,shadow_vert:jM,shadow_frag:XM,sprite_vert:YM,sprite_frag:qM},De={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Ri={basic:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ct(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Ln([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Ln([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ct(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Ln([De.points,De.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Ln([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Ln([De.common,De.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Ln([De.sprite,De.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Ln([De.common,De.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Ln([De.lights,De.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ri.physical={uniforms:Ln([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const Bl={r:0,b:0,g:0},Qr=new Li,$M=new Ht;function KM(s,e,t,r,a,l,u){const d=new Ct(0);let f=l===!0?0:1,p,m,v=null,x=0,y=null;function M(L){let N=L.isScene===!0?L.background:null;return N&&N.isTexture&&(N=(L.backgroundBlurriness>0?t:e).get(N)),N}function w(L){let N=!1;const C=M(L);C===null?_(d,f):C&&C.isColor&&(_(C,1),N=!0);const Z=s.xr.getEnvironmentBlendMode();Z==="additive"?r.buffers.color.setClear(0,0,0,1,u):Z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(L,N){const C=M(N);C&&(C.isCubeTexture||C.mapping===lc)?(m===void 0&&(m=new Me(new St(1,1,1),new Ir({name:"BackgroundCubeMaterial",uniforms:fo(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(Z,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),Qr.copy(N.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),m.material.uniforms.envMap.value=C,m.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4($M.makeRotationFromEuler(Qr)),m.material.toneMapped=Pt.getTransfer(C.colorSpace)!==Ot,(v!==C||x!==C.version||y!==s.toneMapping)&&(m.material.needsUpdate=!0,v=C,x=C.version,y=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new Me(new ma(2,2),new Ir({name:"BackgroundMaterial",uniforms:fo(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Pt.getTransfer(C.colorSpace)!==Ot,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||x!==C.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,v=C,x=C.version,y=s.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null))}function _(L,N){L.getRGB(Bl,h0(s)),r.buffers.color.setClear(Bl.r,Bl.g,Bl.b,N,u)}return{getClearColor:function(){return d},setClearColor:function(L,N=1){d.set(L),f=N,_(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(L){f=L,_(d,f)},render:w,addToRenderList:S}}function ZM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=x(null);let l=a,u=!1;function d(b,V,ee,X,oe){let ue=!1;const W=v(X,ee,V);l!==W&&(l=W,p(l.object)),ue=y(b,X,ee,oe),ue&&M(b,X,ee,oe),oe!==null&&e.update(oe,s.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,C(b,V,ee,X),oe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function f(){return s.createVertexArray()}function p(b){return s.bindVertexArray(b)}function m(b){return s.deleteVertexArray(b)}function v(b,V,ee){const X=ee.wireframe===!0;let oe=r[b.id];oe===void 0&&(oe={},r[b.id]=oe);let ue=oe[V.id];ue===void 0&&(ue={},oe[V.id]=ue);let W=ue[X];return W===void 0&&(W=x(f()),ue[X]=W),W}function x(b){const V=[],ee=[],X=[];for(let oe=0;oe<t;oe++)V[oe]=0,ee[oe]=0,X[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:ee,attributeDivisors:X,object:b,attributes:{},index:null}}function y(b,V,ee,X){const oe=l.attributes,ue=V.attributes;let W=0;const H=ee.getAttributes();for(const U in H)if(H[U].location>=0){const $=oe[U];let D=ue[U];if(D===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(D=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(D=b.instanceColor)),$===void 0||$.attribute!==D||D&&$.data!==D.data)return!0;W++}return l.attributesNum!==W||l.index!==X}function M(b,V,ee,X){const oe={},ue=V.attributes;let W=0;const H=ee.getAttributes();for(const U in H)if(H[U].location>=0){let $=ue[U];$===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&($=b.instanceColor));const D={};D.attribute=$,$&&$.data&&(D.data=$.data),oe[U]=D,W++}l.attributes=oe,l.attributesNum=W,l.index=X}function w(){const b=l.newAttributes;for(let V=0,ee=b.length;V<ee;V++)b[V]=0}function S(b){_(b,0)}function _(b,V){const ee=l.newAttributes,X=l.enabledAttributes,oe=l.attributeDivisors;ee[b]=1,X[b]===0&&(s.enableVertexAttribArray(b),X[b]=1),oe[b]!==V&&(s.vertexAttribDivisor(b,V),oe[b]=V)}function L(){const b=l.newAttributes,V=l.enabledAttributes;for(let ee=0,X=V.length;ee<X;ee++)V[ee]!==b[ee]&&(s.disableVertexAttribArray(ee),V[ee]=0)}function N(b,V,ee,X,oe,ue,W){W===!0?s.vertexAttribIPointer(b,V,ee,oe,ue):s.vertexAttribPointer(b,V,ee,X,oe,ue)}function C(b,V,ee,X){w();const oe=X.attributes,ue=ee.getAttributes(),W=V.defaultAttributeValues;for(const H in ue){const U=ue[H];if(U.location>=0){let q=oe[H];if(q===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){const $=q.normalized,D=q.itemSize,ne=e.get(q);if(ne===void 0)continue;const Re=ne.buffer,ie=ne.type,he=ne.bytesPerElement,pe=ie===s.INT||ie===s.UNSIGNED_INT||q.gpuType===bh;if(q.isInterleavedBufferAttribute){const me=q.data,Ce=me.stride,Pe=q.offset;if(me.isInstancedInterleavedBuffer){for(let Qe=0;Qe<U.locationSize;Qe++)_(U.location+Qe,me.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Qe=0;Qe<U.locationSize;Qe++)S(U.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let Qe=0;Qe<U.locationSize;Qe++)N(U.location+Qe,D/U.locationSize,ie,$,Ce*he,(Pe+D/U.locationSize*Qe)*he,pe)}else{if(q.isInstancedBufferAttribute){for(let me=0;me<U.locationSize;me++)_(U.location+me,q.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let me=0;me<U.locationSize;me++)S(U.location+me);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let me=0;me<U.locationSize;me++)N(U.location+me,D/U.locationSize,ie,$,D*he,D/U.locationSize*me*he,pe)}}else if(W!==void 0){const $=W[H];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(U.location,$);break;case 3:s.vertexAttrib3fv(U.location,$);break;case 4:s.vertexAttrib4fv(U.location,$);break;default:s.vertexAttrib1fv(U.location,$)}}}}L()}function Z(){B();for(const b in r){const V=r[b];for(const ee in V){const X=V[ee];for(const oe in X)m(X[oe].object),delete X[oe];delete V[ee]}delete r[b]}}function z(b){if(r[b.id]===void 0)return;const V=r[b.id];for(const ee in V){const X=V[ee];for(const oe in X)m(X[oe].object),delete X[oe];delete V[ee]}delete r[b.id]}function k(b){for(const V in r){const ee=r[V];if(ee[b.id]===void 0)continue;const X=ee[b.id];for(const oe in X)m(X[oe].object),delete X[oe];delete ee[b.id]}}function B(){P(),u=!0,l!==a&&(l=a,p(l.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:B,resetDefaultState:P,dispose:Z,releaseStatesOfGeometry:z,releaseStatesOfProgram:k,initAttributes:w,enableAttribute:S,disableUnusedAttributes:L}}function JM(s,e,t){let r;function a(p){r=p}function l(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,v){v!==0&&(s.drawArraysInstanced(r,p,m,v),t.update(m,r,v))}function d(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,v);let y=0;for(let M=0;M<v;M++)y+=m[M];t.update(y,r,1)}function f(p,m,v,x){if(v===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<p.length;M++)u(p[M],m[M],x[M]);else{y.multiDrawArraysInstancedWEBGL(r,p,0,m,0,x,0,v);let M=0;for(let w=0;w<v;w++)M+=m[w]*x[w];t.update(M,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function QM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(k){return!(k!==Si&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(k){const B=k===pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==er&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Zi&&!B)}function f(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const m=f(p);m!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",m,"instead."),p=m);const v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Z=M>0,z=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:y,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:C,vertexTextures:Z,maxSamples:z}}function e1(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new Rr,d=new gt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const y=v.length!==0||x||r!==0||a;return a=x,r=v.length,y},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,x){t=m(v,x,0)},this.setState=function(v,x,y){const M=v.clippingPlanes,w=v.clipIntersection,S=v.clipShadows,_=s.get(v);if(!a||M===null||M.length===0||l&&!S)l?m(null):p();else{const L=l?0:r,N=L*4;let C=_.clippingState||null;f.value=C,C=m(M,x,N,y);for(let Z=0;Z!==N;++Z)C[Z]=t[Z];_.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(v,x,y,M){const w=v!==null?v.length:0;let S=null;if(w!==0){if(S=f.value,M!==!0||S===null){const _=y+w*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<_)&&(S=new Float32Array(_));for(let N=0,C=y;N!==w;++N,C+=4)u.copy(v[N]).applyMatrix4(L,d),u.normal.toArray(S,C),S[C+3]=u.constant}f.value=S,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function t1(s){let e=new WeakMap;function t(u,d){return d===Yd?u.mapping=lo:d===qd&&(u.mapping=co),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Yd||d===qd)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const p=new hy(f.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",a),t(p.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class g0 extends f0{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=m*this.view.offsetY,f=d-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qs=4,Qm=[.125,.215,.35,.446,.526,.582],is=20,Sd=new g0,eg=new Ct;let Md=null,Ed=0,wd=0,Td=!1;const ts=(1+Math.sqrt(5))/2,$s=1/ts,tg=[new F(-ts,$s,0),new F(ts,$s,0),new F(-$s,0,ts),new F($s,0,ts),new F(0,ts,-$s),new F(0,ts,$s),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Mh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){Md=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),wd=this._renderer.getActiveMipmapLevel(),Td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Md,Ed,wd),this._renderer.xr.enabled=Td,e.scissorTest=!1,Hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lo||e.mapping===co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Md=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),wd=this._renderer.getActiveMipmapLevel(),Td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:pa,format:Si,colorSpace:mo,depthBuffer:!1},a=ng(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ng(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n1(l)),this._blurMaterial=i1(l,e,t)}return a}_compileMaterial(e){const t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,Sd)}_sceneToCubeUV(e,t,r,a){const d=new Jn(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,x=m.toneMapping;m.getClearColor(eg),m.toneMapping=Nr,m.autoClear=!1;const y=new Oh({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),M=new Me(new St,y);let w=!1;const S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,w=!0):(y.color.copy(eg),w=!0);for(let _=0;_<6;_++){const L=_%3;L===0?(d.up.set(0,f[_],0),d.lookAt(p[_],0,0)):L===1?(d.up.set(0,0,f[_]),d.lookAt(0,p[_],0)):(d.up.set(0,f[_],0),d.lookAt(0,0,p[_]));const N=this._cubeSize;Hl(a,L*N,_>2?N:0,N,N),m.setRenderTarget(a),w&&m.render(M,d),m.render(e,d)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=x,m.autoClear=v,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===lo||e.mapping===co;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ig());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Me(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;Hl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,Sd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=tg[(a-l-1)%tg.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,v=new Me(this._lodPlanes[a],p),x=p.uniforms,y=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*is-1),w=l/M,S=isFinite(l)?1+Math.floor(m*w):is;S>is&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${is}`);const _=[];let L=0;for(let k=0;k<is;++k){const B=k/w,P=Math.exp(-B*B/2);_.push(P),k===0?L+=P:k<S&&(L+=2*P)}for(let k=0;k<_.length;k++)_[k]=_[k]/L;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=_,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=M,x.mipInt.value=N-r;const C=this._sizeLods[a],Z=3*C*(a>N-Qs?a-N+Qs:0),z=4*(this._cubeSize-C);Hl(t,Z,z,3*C,2*C),f.setRenderTarget(t),f.render(v,Sd)}}function n1(s){const e=[],t=[],r=[];let a=s;const l=s-Qs+1+Qm.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let f=1/d;u>s-Qs?f=Qm[u-s+Qs-1]:u===0&&(f=0),r.push(f);const p=1/(d-2),m=-p,v=1+p,x=[m,m,v,m,v,v,m,m,v,v,m,v],y=6,M=6,w=3,S=2,_=1,L=new Float32Array(w*M*y),N=new Float32Array(S*M*y),C=new Float32Array(_*M*y);for(let z=0;z<y;z++){const k=z%3*2/3-1,B=z>2?0:-1,P=[k,B,0,k+2/3,B,0,k+2/3,B+1,0,k,B,0,k+2/3,B+1,0,k,B+1,0];L.set(P,w*M*z),N.set(x,S*M*z);const b=[z,z,z,z,z,z];C.set(b,_*M*z)}const Z=new In;Z.setAttribute("position",new ci(L,w)),Z.setAttribute("uv",new ci(N,S)),Z.setAttribute("faceIndex",new ci(C,_)),e.push(Z),a>Qs&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function ng(s,e,t){const r=new cs(s,e,t);return r.texture.mapping=lc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Hl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function i1(s,e,t){const r=new Float32Array(is),a=new F(0,1,0);return new Ir({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function ig(){return new Ir({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function rg(){return new Ir({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function kh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function r1(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,p=f===Yd||f===qd,m=f===lo||f===co;if(p||m){let v=e.get(d);const x=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return t===null&&(t=new Mh(s)),v=p?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const y=d.image;return p&&y&&y.height>0||m&&y&&a(y)?(t===null&&(t=new Mh(s)),v=p?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function a(d){let f=0;const p=6;for(let m=0;m<p;m++)d[m]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function s1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&ra("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function o1(s,e,t,r){const a={},l=new WeakMap;function u(v){const x=v.target;x.index!==null&&e.remove(x.index);for(const M in x.attributes)e.remove(x.attributes[M]);for(const M in x.morphAttributes){const w=x.morphAttributes[M];for(let S=0,_=w.length;S<_;S++)e.remove(w[S])}x.removeEventListener("dispose",u),delete a[x.id];const y=l.get(x);y&&(e.remove(y),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(v,x){return a[x.id]===!0||(x.addEventListener("dispose",u),a[x.id]=!0,t.memory.geometries++),x}function f(v){const x=v.attributes;for(const M in x)e.update(x[M],s.ARRAY_BUFFER);const y=v.morphAttributes;for(const M in y){const w=y[M];for(let S=0,_=w.length;S<_;S++)e.update(w[S],s.ARRAY_BUFFER)}}function p(v){const x=[],y=v.index,M=v.attributes.position;let w=0;if(y!==null){const L=y.array;w=y.version;for(let N=0,C=L.length;N<C;N+=3){const Z=L[N+0],z=L[N+1],k=L[N+2];x.push(Z,z,z,k,k,Z)}}else if(M!==void 0){const L=M.array;w=M.version;for(let N=0,C=L.length/3-1;N<C;N+=3){const Z=N+0,z=N+1,k=N+2;x.push(Z,z,z,k,k,Z)}}else return;const S=new(o0(x)?d0:u0)(x,1);S.version=w;const _=l.get(v);_&&e.remove(_),l.set(v,S)}function m(v){const x=l.get(v);if(x){const y=v.index;y!==null&&x.version<y.version&&p(v)}else p(v);return l.get(v)}return{get:d,update:f,getWireframeAttribute:m}}function a1(s,e,t){let r;function a(x){r=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function f(x,y){s.drawElements(r,y,l,x*u),t.update(y,r,1)}function p(x,y,M){M!==0&&(s.drawElementsInstanced(r,y,l,x*u,M),t.update(y,r,M))}function m(x,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,x,0,M);let S=0;for(let _=0;_<M;_++)S+=y[_];t.update(S,r,1)}function v(x,y,M,w){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<x.length;_++)p(x[_]/u,y[_],w[_]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,l,x,0,w,0,M);let _=0;for(let L=0;L<M;L++)_+=y[L]*w[L];t.update(_,r,1)}}this.setMode=a,this.setIndex=d,this.render=f,this.renderInstances=p,this.renderMultiDraw=m,this.renderMultiDrawInstances=v}function l1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function c1(s,e,t){const r=new WeakMap,a=new kt;function l(u,d,f){const p=u.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=m!==void 0?m.length:0;let x=r.get(d);if(x===void 0||x.count!==v){let b=function(){B.dispose(),r.delete(d),d.removeEventListener("dispose",b)};var y=b;x!==void 0&&x.texture.dispose();const M=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let C=0;M===!0&&(C=1),w===!0&&(C=2),S===!0&&(C=3);let Z=d.attributes.position.count*C,z=1;Z>e.maxTextureSize&&(z=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);const k=new Float32Array(Z*z*4*v),B=new l0(k,Z,z,v);B.type=Zi,B.needsUpdate=!0;const P=C*4;for(let V=0;V<v;V++){const ee=_[V],X=L[V],oe=N[V],ue=Z*z*4*V;for(let W=0;W<ee.count;W++){const H=W*P;M===!0&&(a.fromBufferAttribute(ee,W),k[ue+H+0]=a.x,k[ue+H+1]=a.y,k[ue+H+2]=a.z,k[ue+H+3]=0),w===!0&&(a.fromBufferAttribute(X,W),k[ue+H+4]=a.x,k[ue+H+5]=a.y,k[ue+H+6]=a.z,k[ue+H+7]=0),S===!0&&(a.fromBufferAttribute(oe,W),k[ue+H+8]=a.x,k[ue+H+9]=a.y,k[ue+H+10]=a.z,k[ue+H+11]=oe.itemSize===4?a.w:1)}}x={count:v,texture:B,size:new qe(Z,z)},r.set(d,x),d.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let S=0;S<p.length;S++)M+=p[S];const w=d.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",w),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function u1(s,e,t,r){let a=new WeakMap;function l(f){const p=r.render.frame,m=f.geometry,v=e.get(f,m);if(a.get(v)!==p&&(e.update(v),a.set(v,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),a.set(f,p))),f.isSkinnedMesh){const x=f.skeleton;a.get(x)!==p&&(x.update(),a.set(x,p))}return v}function u(){a=new WeakMap}function d(f){const p=f.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class v0 extends Dn{constructor(e,t,r,a,l,u,d,f,p,m=io){if(m!==io&&m!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===io&&(r=ls),r===void 0&&m===ho&&(r=uo),super(null,a,l,u,d,f,m,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Mi,this.minFilter=f!==void 0?f:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const _0=new Dn,sg=new v0(1,1),x0=new l0,y0=new Kx,S0=new p0,og=[],ag=[],lg=new Float32Array(16),cg=new Float32Array(9),ug=new Float32Array(4);function xo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=og[a];if(l===void 0&&(l=new Float32Array(a),og[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function on(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function hc(s,e){let t=ag[e];t===void 0&&(t=new Int32Array(e),ag[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function d1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function h1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function f1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function p1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function m1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;ug.set(r),s.uniformMatrix2fv(this.addr,!1,ug),an(t,r)}}function g1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;cg.set(r),s.uniformMatrix3fv(this.addr,!1,cg),an(t,r)}}function v1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;lg.set(r),s.uniformMatrix4fv(this.addr,!1,lg),an(t,r)}}function _1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function x1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function y1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function S1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function M1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function E1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function w1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function T1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function A1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(sg.compareFunction=s0,l=sg):l=_0,t.setTexture2D(e||l,a)}function C1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||y0,a)}function b1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||S0,a)}function R1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||x0,a)}function P1(s){switch(s){case 5126:return d1;case 35664:return h1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return x1;case 35668:case 35672:return y1;case 35669:case 35673:return S1;case 5125:return M1;case 36294:return E1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return R1}}function L1(s,e){s.uniform1fv(this.addr,e)}function N1(s,e){const t=xo(e,this.size,2);s.uniform2fv(this.addr,t)}function D1(s,e){const t=xo(e,this.size,3);s.uniform3fv(this.addr,t)}function I1(s,e){const t=xo(e,this.size,4);s.uniform4fv(this.addr,t)}function U1(s,e){const t=xo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function O1(s,e){const t=xo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function F1(s,e){const t=xo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function k1(s,e){s.uniform1iv(this.addr,e)}function z1(s,e){s.uniform2iv(this.addr,e)}function B1(s,e){s.uniform3iv(this.addr,e)}function H1(s,e){s.uniform4iv(this.addr,e)}function V1(s,e){s.uniform1uiv(this.addr,e)}function G1(s,e){s.uniform2uiv(this.addr,e)}function W1(s,e){s.uniform3uiv(this.addr,e)}function j1(s,e){s.uniform4uiv(this.addr,e)}function X1(s,e,t){const r=this.cache,a=e.length,l=hc(t,a);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||_0,l[u])}function Y1(s,e,t){const r=this.cache,a=e.length,l=hc(t,a);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||y0,l[u])}function q1(s,e,t){const r=this.cache,a=e.length,l=hc(t,a);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||S0,l[u])}function $1(s,e,t){const r=this.cache,a=e.length,l=hc(t,a);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||x0,l[u])}function K1(s){switch(s){case 5126:return L1;case 35664:return N1;case 35665:return D1;case 35666:return I1;case 35674:return U1;case 35675:return O1;case 35676:return F1;case 5124:case 35670:return k1;case 35667:case 35671:return z1;case 35668:case 35672:return B1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return G1;case 36295:return W1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return $1}}class Z1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=P1(t.type)}}class J1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K1(t.type)}}class Q1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const Ad=/(\w+)(\])?(\[|\.)?/g;function dg(s,e){s.seq.push(e),s.map[e.id]=e}function eE(s,e,t){const r=s.name,a=r.length;for(Ad.lastIndex=0;;){const l=Ad.exec(r),u=Ad.lastIndex;let d=l[1];const f=l[2]==="]",p=l[3];if(f&&(d=d|0),p===void 0||p==="["&&u+2===a){dg(t,p===void 0?new Z1(d,s,e):new J1(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new Q1(d),dg(t,v)),t=v}}}class ic{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);eE(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function hg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const tE=37297;let nE=0;function iE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const fg=new gt;function rE(s){Pt._getMatrix(fg,Pt.workingColorSpace,s);const e=`mat3( ${fg.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(s)){case cc:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function pg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+iE(s.getShaderSource(e),u)}else return a}function sE(s,e){const t=rE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function oE(s,e){let t;switch(e){case cx:t="Linear";break;case ux:t="Reinhard";break;case dx:t="Cineon";break;case Xg:t="ACESFilmic";break;case fx:t="AgX";break;case px:t="Neutral";break;case hx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vl=new F;function aE(){Pt.getLuminanceCoefficients(Vl);const s=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function cE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function uE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function sa(s){return s!==""}function mg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(s){return s.replace(dE,fE)}const hE=new Map;function fE(s,e){let t=_t[e];if(t===void 0){const r=hE.get(e);if(r!==void 0)t=_t[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}const pE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(s){return s.replace(pE,mE)}function mE(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function _g(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Wg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function vE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case lo:case co:e="ENVMAP_TYPE_CUBE";break;case lc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _E(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case co:e="ENVMAP_MODE_REFRACTION";break}return e}function xE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case jg:e="ENVMAP_BLENDING_MULTIPLY";break;case ax:e="ENVMAP_BLENDING_MIX";break;case lx:e="ENVMAP_BLENDING_ADD";break}return e}function yE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function SE(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=gE(t),p=vE(t),m=_E(t),v=xE(t),x=yE(t),y=lE(t),M=cE(l),w=a.createProgram();let S,_,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(sa).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(sa).join(`
`),_.length>0&&(_+=`
`)):(S=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),_=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nr?"#define TONE_MAPPING":"",t.toneMapping!==Nr?_t.tonemapping_pars_fragment:"",t.toneMapping!==Nr?oE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,sE("linearToOutputTexel",t.outputColorSpace),aE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),u=Eh(u),u=mg(u,t),u=gg(u,t),d=Eh(d),d=mg(d,t),d=gg(d,t),u=vg(u),d=vg(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===Lm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=L+S+u,C=L+_+d,Z=hg(a,a.VERTEX_SHADER,N),z=hg(a,a.FRAGMENT_SHADER,C);a.attachShader(w,Z),a.attachShader(w,z),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function k(V){if(s.debug.checkShaderErrors){const ee=a.getProgramInfoLog(w).trim(),X=a.getShaderInfoLog(Z).trim(),oe=a.getShaderInfoLog(z).trim();let ue=!0,W=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(ue=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,Z,z);else{const H=pg(a,Z,"vertex"),U=pg(a,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ee+`
`+H+`
`+U)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(X===""||oe==="")&&(W=!1);W&&(V.diagnostics={runnable:ue,programLog:ee,vertexShader:{log:X,prefix:S},fragmentShader:{log:oe,prefix:_}})}a.deleteShader(Z),a.deleteShader(z),B=new ic(a,w),P=uE(a,w)}let B;this.getUniforms=function(){return B===void 0&&k(this),B};let P;this.getAttributes=function(){return P===void 0&&k(this),P};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(w,tE)),b},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=Z,this.fragmentShader=z,this}let ME=0;class EE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new wE(e),t.set(e,r)),r}}class wE{constructor(e){this.id=ME++,this.code=e,this.usedTimes=0}}function TE(s,e,t,r,a,l,u){const d=new Uh,f=new EE,p=new Set,m=[],v=a.logarithmicDepthBuffer,x=a.vertexTextures;let y=a.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return p.add(P),P===0?"uv":`uv${P}`}function S(P,b,V,ee,X){const oe=ee.fog,ue=X.geometry,W=P.isMeshStandardMaterial?ee.environment:null,H=(P.isMeshStandardMaterial?t:e).get(P.envMap||W),U=H&&H.mapping===lc?H.image.height:null,q=M[P.type];P.precision!==null&&(y=a.getMaxPrecision(P.precision),y!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",y,"instead."));const $=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,D=$!==void 0?$.length:0;let ne=0;ue.morphAttributes.position!==void 0&&(ne=1),ue.morphAttributes.normal!==void 0&&(ne=2),ue.morphAttributes.color!==void 0&&(ne=3);let Re,ie,he,pe;if(q){const bt=Ri[q];Re=bt.vertexShader,ie=bt.fragmentShader}else Re=P.vertexShader,ie=P.fragmentShader,f.update(P),he=f.getVertexShaderID(P),pe=f.getFragmentShaderID(P);const me=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Pe=X.isInstancedMesh===!0,Qe=X.isBatchedMesh===!0,At=!!P.map,pt=!!P.matcap,xt=!!H,K=!!P.aoMap,ye=!!P.lightMap,Be=!!P.bumpMap,et=!!P.normalMap,He=!!P.displacementMap,Mt=!!P.emissiveMap,Ve=!!P.metalnessMap,I=!!P.roughnessMap,A=P.anisotropy>0,re=P.clearcoat>0,ge=P.dispersion>0,_e=P.iridescence>0,fe=P.sheen>0,We=P.transmission>0,Le=A&&!!P.anisotropyMap,Fe=re&&!!P.clearcoatMap,dt=re&&!!P.clearcoatNormalMap,we=re&&!!P.clearcoatRoughnessMap,ke=_e&&!!P.iridescenceMap,tt=_e&&!!P.iridescenceThicknessMap,st=fe&&!!P.sheenColorMap,ze=fe&&!!P.sheenRoughnessMap,ht=!!P.specularMap,ot=!!P.specularColorMap,Lt=!!P.specularIntensityMap,j=We&&!!P.transmissionMap,Ne=We&&!!P.thicknessMap,de=!!P.gradientMap,ve=!!P.alphaMap,Ue=P.alphaTest>0,Ie=!!P.alphaHash,ut=!!P.extensions;let Gt=Nr;P.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Gt=s.toneMapping);const en={shaderID:q,shaderType:P.type,shaderName:P.name,vertexShader:Re,fragmentShader:ie,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:pe,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:y,batching:Qe,batchingColor:Qe&&X._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&X.instanceColor!==null,instancingMorph:Pe&&X.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:me===null?s.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:mo,alphaToCoverage:!!P.alphaToCoverage,map:At,matcap:pt,envMap:xt,envMapMode:xt&&H.mapping,envMapCubeUVHeight:U,aoMap:K,lightMap:ye,bumpMap:Be,normalMap:et,displacementMap:x&&He,emissiveMap:Mt,normalMapObjectSpace:et&&P.normalMapType===_x,normalMapTangentSpace:et&&P.normalMapType===r0,metalnessMap:Ve,roughnessMap:I,anisotropy:A,anisotropyMap:Le,clearcoat:re,clearcoatMap:Fe,clearcoatNormalMap:dt,clearcoatRoughnessMap:we,dispersion:ge,iridescence:_e,iridescenceMap:ke,iridescenceThicknessMap:tt,sheen:fe,sheenColorMap:st,sheenRoughnessMap:ze,specularMap:ht,specularColorMap:ot,specularIntensityMap:Lt,transmission:We,transmissionMap:j,thicknessMap:Ne,gradientMap:de,opaque:P.transparent===!1&&P.blending===no&&P.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ue,alphaHash:Ie,combine:P.combine,mapUv:At&&w(P.map.channel),aoMapUv:K&&w(P.aoMap.channel),lightMapUv:ye&&w(P.lightMap.channel),bumpMapUv:Be&&w(P.bumpMap.channel),normalMapUv:et&&w(P.normalMap.channel),displacementMapUv:He&&w(P.displacementMap.channel),emissiveMapUv:Mt&&w(P.emissiveMap.channel),metalnessMapUv:Ve&&w(P.metalnessMap.channel),roughnessMapUv:I&&w(P.roughnessMap.channel),anisotropyMapUv:Le&&w(P.anisotropyMap.channel),clearcoatMapUv:Fe&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:dt&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:st&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:ze&&w(P.sheenRoughnessMap.channel),specularMapUv:ht&&w(P.specularMap.channel),specularColorMapUv:ot&&w(P.specularColorMap.channel),specularIntensityMapUv:Lt&&w(P.specularIntensityMap.channel),transmissionMapUv:j&&w(P.transmissionMap.channel),thicknessMapUv:Ne&&w(P.thicknessMap.channel),alphaMapUv:ve&&w(P.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(et||A),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ue.attributes.uv&&(At||ve),fog:!!oe,useFog:P.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ce,skinning:X.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&V.length>0,shadowMapType:s.shadowMap.type,toneMapping:Gt,decodeVideoTexture:At&&P.map.isVideoTexture===!0&&Pt.getTransfer(P.map.colorSpace)===Ot,decodeVideoTextureEmissive:Mt&&P.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(P.emissiveMap.colorSpace)===Ot,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Ki,flipSided:P.side===Nn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ut&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&P.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return en.vertexUv1s=p.has(1),en.vertexUv2s=p.has(2),en.vertexUv3s=p.has(3),p.clear(),en}function _(P){const b=[];if(P.shaderID?b.push(P.shaderID):(b.push(P.customVertexShaderID),b.push(P.customFragmentShaderID)),P.defines!==void 0)for(const V in P.defines)b.push(V),b.push(P.defines[V]);return P.isRawShaderMaterial===!1&&(L(b,P),N(b,P),b.push(s.outputColorSpace)),b.push(P.customProgramCacheKey),b.join()}function L(P,b){P.push(b.precision),P.push(b.outputColorSpace),P.push(b.envMapMode),P.push(b.envMapCubeUVHeight),P.push(b.mapUv),P.push(b.alphaMapUv),P.push(b.lightMapUv),P.push(b.aoMapUv),P.push(b.bumpMapUv),P.push(b.normalMapUv),P.push(b.displacementMapUv),P.push(b.emissiveMapUv),P.push(b.metalnessMapUv),P.push(b.roughnessMapUv),P.push(b.anisotropyMapUv),P.push(b.clearcoatMapUv),P.push(b.clearcoatNormalMapUv),P.push(b.clearcoatRoughnessMapUv),P.push(b.iridescenceMapUv),P.push(b.iridescenceThicknessMapUv),P.push(b.sheenColorMapUv),P.push(b.sheenRoughnessMapUv),P.push(b.specularMapUv),P.push(b.specularColorMapUv),P.push(b.specularIntensityMapUv),P.push(b.transmissionMapUv),P.push(b.thicknessMapUv),P.push(b.combine),P.push(b.fogExp2),P.push(b.sizeAttenuation),P.push(b.morphTargetsCount),P.push(b.morphAttributeCount),P.push(b.numDirLights),P.push(b.numPointLights),P.push(b.numSpotLights),P.push(b.numSpotLightMaps),P.push(b.numHemiLights),P.push(b.numRectAreaLights),P.push(b.numDirLightShadows),P.push(b.numPointLightShadows),P.push(b.numSpotLightShadows),P.push(b.numSpotLightShadowsWithMaps),P.push(b.numLightProbes),P.push(b.shadowMapType),P.push(b.toneMapping),P.push(b.numClippingPlanes),P.push(b.numClipIntersection),P.push(b.depthPacking)}function N(P,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),P.push(d.mask)}function C(P){const b=M[P.type];let V;if(b){const ee=Ri[b];V=ly.clone(ee.uniforms)}else V=P.uniforms;return V}function Z(P,b){let V;for(let ee=0,X=m.length;ee<X;ee++){const oe=m[ee];if(oe.cacheKey===b){V=oe,++V.usedTimes;break}}return V===void 0&&(V=new SE(s,b,P,l),m.push(V)),V}function z(P){if(--P.usedTimes===0){const b=m.indexOf(P);m[b]=m[m.length-1],m.pop(),P.destroy()}}function k(P){f.remove(P)}function B(){f.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:C,acquireProgram:Z,releaseProgram:z,releaseShaderCache:k,programs:m,dispose:B}}function AE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,f){s.get(u)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function CE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function xg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function yg(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(v,x,y,M,w,S){let _=s[e];return _===void 0?(_={id:v.id,object:v,geometry:x,material:y,groupOrder:M,renderOrder:v.renderOrder,z:w,group:S},s[e]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=y,_.groupOrder=M,_.renderOrder=v.renderOrder,_.z=w,_.group=S),e++,_}function d(v,x,y,M,w,S){const _=u(v,x,y,M,w,S);y.transmission>0?r.push(_):y.transparent===!0?a.push(_):t.push(_)}function f(v,x,y,M,w,S){const _=u(v,x,y,M,w,S);y.transmission>0?r.unshift(_):y.transparent===!0?a.unshift(_):t.unshift(_)}function p(v,x){t.length>1&&t.sort(v||CE),r.length>1&&r.sort(x||xg),a.length>1&&a.sort(x||xg)}function m(){for(let v=e,x=s.length;v<x;v++){const y=s[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:f,finish:m,sort:p}}function bE(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new yg,s.set(r,[u])):a>=l.length?(u=new yg,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function RE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ct};break;case"SpotLight":t={position:new F,direction:new F,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function PE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let LE=0;function NE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function DE(s){const e=new RE,t=PE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new F);const a=new F,l=new Ht,u=new Ht;function d(p){let m=0,v=0,x=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let y=0,M=0,w=0,S=0,_=0,L=0,N=0,C=0,Z=0,z=0,k=0;p.sort(NE);for(let P=0,b=p.length;P<b;P++){const V=p[P],ee=V.color,X=V.intensity,oe=V.distance,ue=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)m+=ee.r*X,v+=ee.g*X,x+=ee.b*X;else if(V.isLightProbe){for(let W=0;W<9;W++)r.probe[W].addScaledVector(V.sh.coefficients[W],X);k++}else if(V.isDirectionalLight){const W=e.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const H=V.shadow,U=t.get(V);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,r.directionalShadow[y]=U,r.directionalShadowMap[y]=ue,r.directionalShadowMatrix[y]=V.shadow.matrix,L++}r.directional[y]=W,y++}else if(V.isSpotLight){const W=e.get(V);W.position.setFromMatrixPosition(V.matrixWorld),W.color.copy(ee).multiplyScalar(X),W.distance=oe,W.coneCos=Math.cos(V.angle),W.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),W.decay=V.decay,r.spot[w]=W;const H=V.shadow;if(V.map&&(r.spotLightMap[Z]=V.map,Z++,H.updateMatrices(V),V.castShadow&&z++),r.spotLightMatrix[w]=H.matrix,V.castShadow){const U=t.get(V);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,r.spotShadow[w]=U,r.spotShadowMap[w]=ue,C++}w++}else if(V.isRectAreaLight){const W=e.get(V);W.color.copy(ee).multiplyScalar(X),W.halfWidth.set(V.width*.5,0,0),W.halfHeight.set(0,V.height*.5,0),r.rectArea[S]=W,S++}else if(V.isPointLight){const W=e.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),W.distance=V.distance,W.decay=V.decay,V.castShadow){const H=V.shadow,U=t.get(V);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,U.shadowCameraNear=H.camera.near,U.shadowCameraFar=H.camera.far,r.pointShadow[M]=U,r.pointShadowMap[M]=ue,r.pointShadowMatrix[M]=V.shadow.matrix,N++}r.point[M]=W,M++}else if(V.isHemisphereLight){const W=e.get(V);W.skyColor.copy(V.color).multiplyScalar(X),W.groundColor.copy(V.groundColor).multiplyScalar(X),r.hemi[_]=W,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=x;const B=r.hash;(B.directionalLength!==y||B.pointLength!==M||B.spotLength!==w||B.rectAreaLength!==S||B.hemiLength!==_||B.numDirectionalShadows!==L||B.numPointShadows!==N||B.numSpotShadows!==C||B.numSpotMaps!==Z||B.numLightProbes!==k)&&(r.directional.length=y,r.spot.length=w,r.rectArea.length=S,r.point.length=M,r.hemi.length=_,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=C+Z-z,r.spotLightMap.length=Z,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=k,B.directionalLength=y,B.pointLength=M,B.spotLength=w,B.rectAreaLength=S,B.hemiLength=_,B.numDirectionalShadows=L,B.numPointShadows=N,B.numSpotShadows=C,B.numSpotMaps=Z,B.numLightProbes=k,r.version=LE++)}function f(p,m){let v=0,x=0,y=0,M=0,w=0;const S=m.matrixWorldInverse;for(let _=0,L=p.length;_<L;_++){const N=p[_];if(N.isDirectionalLight){const C=r.directional[v];C.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(S),v++}else if(N.isSpotLight){const C=r.spot[y];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(S),y++}else if(N.isRectAreaLight){const C=r.rectArea[M];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(S),u.identity(),l.copy(N.matrixWorld),l.premultiply(S),u.extractRotation(l),C.halfWidth.set(N.width*.5,0,0),C.halfHeight.set(0,N.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),M++}else if(N.isPointLight){const C=r.point[x];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(S),x++}else if(N.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(N.matrixWorld),C.direction.transformDirection(S),w++}}}return{setup:d,setupView:f,state:r}}function Sg(s){const e=new DE(s),t=[],r=[];function a(m){p.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function d(){e.setup(t)}function f(m){e.setupView(t,m)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:p,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:u}}function IE(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new Sg(s),e.set(a,[d])):l>=u.length?(d=new Sg(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class UE extends _o{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class OE extends _o{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const FE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zE(s,e,t){let r=new Fh;const a=new qe,l=new qe,u=new kt,d=new UE({depthPacking:vx}),f=new OE,p={},m=t.maxTextureSize,v={[Dr]:Nn,[Nn]:Dr,[Ki]:Ki},x=new Ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:FE,fragmentShader:kE}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const M=new In;M.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Me(M,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gg;let _=this.type;this.render=function(z,k,B){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||z.length===0)return;const P=s.getRenderTarget(),b=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),ee=s.state;ee.setBlending(Lr),ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const X=_!==qi&&this.type===qi,oe=_===qi&&this.type!==qi;for(let ue=0,W=z.length;ue<W;ue++){const H=z[ue],U=H.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);const q=U.getFrameExtents();if(a.multiply(q),l.copy(U.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(l.x=Math.floor(m/q.x),a.x=l.x*q.x,U.mapSize.x=l.x),a.y>m&&(l.y=Math.floor(m/q.y),a.y=l.y*q.y,U.mapSize.y=l.y)),U.map===null||X===!0||oe===!0){const D=this.type!==qi?{minFilter:Mi,magFilter:Mi}:{};U.map!==null&&U.map.dispose(),U.map=new cs(a.x,a.y,D),U.map.texture.name=H.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const $=U.getViewportCount();for(let D=0;D<$;D++){const ne=U.getViewport(D);u.set(l.x*ne.x,l.y*ne.y,l.x*ne.z,l.y*ne.w),ee.viewport(u),U.updateMatrices(H,D),r=U.getFrustum(),C(k,B,U.camera,H,this.type)}U.isPointLightShadow!==!0&&this.type===qi&&L(U,B),U.needsUpdate=!1}_=this.type,S.needsUpdate=!1,s.setRenderTarget(P,b,V)};function L(z,k){const B=e.update(w);x.defines.VSM_SAMPLES!==z.blurSamples&&(x.defines.VSM_SAMPLES=z.blurSamples,y.defines.VSM_SAMPLES=z.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new cs(a.x,a.y)),x.uniforms.shadow_pass.value=z.map.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,s.setRenderTarget(z.mapPass),s.clear(),s.renderBufferDirect(k,null,B,x,w,null),y.uniforms.shadow_pass.value=z.mapPass.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,s.setRenderTarget(z.map),s.clear(),s.renderBufferDirect(k,null,B,y,w,null)}function N(z,k,B,P){let b=null;const V=B.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(V!==void 0)b=V;else if(b=B.isPointLight===!0?f:d,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const ee=b.uuid,X=k.uuid;let oe=p[ee];oe===void 0&&(oe={},p[ee]=oe);let ue=oe[X];ue===void 0&&(ue=b.clone(),oe[X]=ue,k.addEventListener("dispose",Z)),b=ue}if(b.visible=k.visible,b.wireframe=k.wireframe,P===qi?b.side=k.shadowSide!==null?k.shadowSide:k.side:b.side=k.shadowSide!==null?k.shadowSide:v[k.side],b.alphaMap=k.alphaMap,b.alphaTest=k.alphaTest,b.map=k.map,b.clipShadows=k.clipShadows,b.clippingPlanes=k.clippingPlanes,b.clipIntersection=k.clipIntersection,b.displacementMap=k.displacementMap,b.displacementScale=k.displacementScale,b.displacementBias=k.displacementBias,b.wireframeLinewidth=k.wireframeLinewidth,b.linewidth=k.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const ee=s.properties.get(b);ee.light=B}return b}function C(z,k,B,P,b){if(z.visible===!1)return;if(z.layers.test(k.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&b===qi)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,z.matrixWorld);const X=e.update(z),oe=z.material;if(Array.isArray(oe)){const ue=X.groups;for(let W=0,H=ue.length;W<H;W++){const U=ue[W],q=oe[U.materialIndex];if(q&&q.visible){const $=N(z,q,P,b);z.onBeforeShadow(s,z,k,B,X,$,U),s.renderBufferDirect(B,null,X,$,z,U),z.onAfterShadow(s,z,k,B,X,$,U)}}}else if(oe.visible){const ue=N(z,oe,P,b);z.onBeforeShadow(s,z,k,B,X,ue,null),s.renderBufferDirect(B,null,X,ue,z,null),z.onAfterShadow(s,z,k,B,X,ue,null)}}const ee=z.children;for(let X=0,oe=ee.length;X<oe;X++)C(ee[X],k,B,P,b)}function Z(z){z.target.removeEventListener("dispose",Z);for(const B in p){const P=p[B],b=z.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}const BE={[Bd]:Hd,[Vd]:jd,[Gd]:Xd,[ao]:Wd,[Hd]:Bd,[jd]:Vd,[Xd]:Gd,[Wd]:ao};function HE(s,e){function t(){let j=!1;const Ne=new kt;let de=null;const ve=new kt(0,0,0,0);return{setMask:function(Ue){de!==Ue&&!j&&(s.colorMask(Ue,Ue,Ue,Ue),de=Ue)},setLocked:function(Ue){j=Ue},setClear:function(Ue,Ie,ut,Gt,en){en===!0&&(Ue*=Gt,Ie*=Gt,ut*=Gt),Ne.set(Ue,Ie,ut,Gt),ve.equals(Ne)===!1&&(s.clearColor(Ue,Ie,ut,Gt),ve.copy(Ne))},reset:function(){j=!1,de=null,ve.set(-1,0,0,0)}}}function r(){let j=!1,Ne=!1,de=null,ve=null,Ue=null;return{setReversed:function(Ie){if(Ne!==Ie){const ut=e.get("EXT_clip_control");Ne?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);const Gt=Ue;Ue=null,this.setClear(Gt)}Ne=Ie},getReversed:function(){return Ne},setTest:function(Ie){Ie?me(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(Ie){de!==Ie&&!j&&(s.depthMask(Ie),de=Ie)},setFunc:function(Ie){if(Ne&&(Ie=BE[Ie]),ve!==Ie){switch(Ie){case Bd:s.depthFunc(s.NEVER);break;case Hd:s.depthFunc(s.ALWAYS);break;case Vd:s.depthFunc(s.LESS);break;case ao:s.depthFunc(s.LEQUAL);break;case Gd:s.depthFunc(s.EQUAL);break;case Wd:s.depthFunc(s.GEQUAL);break;case jd:s.depthFunc(s.GREATER);break;case Xd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=Ie}},setLocked:function(Ie){j=Ie},setClear:function(Ie){Ue!==Ie&&(Ne&&(Ie=1-Ie),s.clearDepth(Ie),Ue=Ie)},reset:function(){j=!1,de=null,ve=null,Ue=null,Ne=!1}}}function a(){let j=!1,Ne=null,de=null,ve=null,Ue=null,Ie=null,ut=null,Gt=null,en=null;return{setTest:function(bt){j||(bt?me(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(bt){Ne!==bt&&!j&&(s.stencilMask(bt),Ne=bt)},setFunc:function(bt,Un,An){(de!==bt||ve!==Un||Ue!==An)&&(s.stencilFunc(bt,Un,An),de=bt,ve=Un,Ue=An)},setOp:function(bt,Un,An){(Ie!==bt||ut!==Un||Gt!==An)&&(s.stencilOp(bt,Un,An),Ie=bt,ut=Un,Gt=An)},setLocked:function(bt){j=bt},setClear:function(bt){en!==bt&&(s.clearStencil(bt),en=bt)},reset:function(){j=!1,Ne=null,de=null,ve=null,Ue=null,Ie=null,ut=null,Gt=null,en=null}}}const l=new t,u=new r,d=new a,f=new WeakMap,p=new WeakMap;let m={},v={},x=new WeakMap,y=[],M=null,w=!1,S=null,_=null,L=null,N=null,C=null,Z=null,z=null,k=new Ct(0,0,0),B=0,P=!1,b=null,V=null,ee=null,X=null,oe=null;const ue=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,H=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),W=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),W=H>=2);let q=null,$={};const D=s.getParameter(s.SCISSOR_BOX),ne=s.getParameter(s.VIEWPORT),Re=new kt().fromArray(D),ie=new kt().fromArray(ne);function he(j,Ne,de,ve){const Ue=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(j,Ie),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<de;ut++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(Ne+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return Ie}const pe={};pe[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),me(s.DEPTH_TEST),u.setFunc(ao),Be(!1),et(Tm),me(s.CULL_FACE),K(Lr);function me(j){m[j]!==!0&&(s.enable(j),m[j]=!0)}function Ce(j){m[j]!==!1&&(s.disable(j),m[j]=!1)}function Pe(j,Ne){return v[j]!==Ne?(s.bindFramebuffer(j,Ne),v[j]=Ne,j===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Ne),j===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Qe(j,Ne){let de=y,ve=!1;if(j){de=x.get(Ne),de===void 0&&(de=[],x.set(Ne,de));const Ue=j.textures;if(de.length!==Ue.length||de[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,ut=Ue.length;Ie<ut;Ie++)de[Ie]=s.COLOR_ATTACHMENT0+Ie;de.length=Ue.length,ve=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,ve=!0);ve&&s.drawBuffers(de)}function At(j){return M!==j?(s.useProgram(j),M=j,!0):!1}const pt={[ns]:s.FUNC_ADD,[W_]:s.FUNC_SUBTRACT,[j_]:s.FUNC_REVERSE_SUBTRACT};pt[X_]=s.MIN,pt[Y_]=s.MAX;const xt={[q_]:s.ZERO,[$_]:s.ONE,[K_]:s.SRC_COLOR,[kd]:s.SRC_ALPHA,[nx]:s.SRC_ALPHA_SATURATE,[ex]:s.DST_COLOR,[J_]:s.DST_ALPHA,[Z_]:s.ONE_MINUS_SRC_COLOR,[zd]:s.ONE_MINUS_SRC_ALPHA,[tx]:s.ONE_MINUS_DST_COLOR,[Q_]:s.ONE_MINUS_DST_ALPHA,[ix]:s.CONSTANT_COLOR,[rx]:s.ONE_MINUS_CONSTANT_COLOR,[sx]:s.CONSTANT_ALPHA,[ox]:s.ONE_MINUS_CONSTANT_ALPHA};function K(j,Ne,de,ve,Ue,Ie,ut,Gt,en,bt){if(j===Lr){w===!0&&(Ce(s.BLEND),w=!1);return}if(w===!1&&(me(s.BLEND),w=!0),j!==G_){if(j!==S||bt!==P){if((_!==ns||C!==ns)&&(s.blendEquation(s.FUNC_ADD),_=ns,C=ns),bt)switch(j){case no:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Am:s.blendFunc(s.ONE,s.ONE);break;case Cm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case no:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Am:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Cm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}L=null,N=null,Z=null,z=null,k.set(0,0,0),B=0,S=j,P=bt}return}Ue=Ue||Ne,Ie=Ie||de,ut=ut||ve,(Ne!==_||Ue!==C)&&(s.blendEquationSeparate(pt[Ne],pt[Ue]),_=Ne,C=Ue),(de!==L||ve!==N||Ie!==Z||ut!==z)&&(s.blendFuncSeparate(xt[de],xt[ve],xt[Ie],xt[ut]),L=de,N=ve,Z=Ie,z=ut),(Gt.equals(k)===!1||en!==B)&&(s.blendColor(Gt.r,Gt.g,Gt.b,en),k.copy(Gt),B=en),S=j,P=!1}function ye(j,Ne){j.side===Ki?Ce(s.CULL_FACE):me(s.CULL_FACE);let de=j.side===Nn;Ne&&(de=!de),Be(de),j.blending===no&&j.transparent===!1?K(Lr):K(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),u.setFunc(j.depthFunc),u.setTest(j.depthTest),u.setMask(j.depthWrite),l.setMask(j.colorWrite);const ve=j.stencilWrite;d.setTest(ve),ve&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Mt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function Be(j){b!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),b=j)}function et(j){j!==H_?(me(s.CULL_FACE),j!==V&&(j===Tm?s.cullFace(s.BACK):j===V_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),V=j}function He(j){j!==ee&&(W&&s.lineWidth(j),ee=j)}function Mt(j,Ne,de){j?(me(s.POLYGON_OFFSET_FILL),(X!==Ne||oe!==de)&&(s.polygonOffset(Ne,de),X=Ne,oe=de)):Ce(s.POLYGON_OFFSET_FILL)}function Ve(j){j?me(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function I(j){j===void 0&&(j=s.TEXTURE0+ue-1),q!==j&&(s.activeTexture(j),q=j)}function A(j,Ne,de){de===void 0&&(q===null?de=s.TEXTURE0+ue-1:de=q);let ve=$[de];ve===void 0&&(ve={type:void 0,texture:void 0},$[de]=ve),(ve.type!==j||ve.texture!==Ne)&&(q!==de&&(s.activeTexture(de),q=de),s.bindTexture(j,Ne||pe[j]),ve.type=j,ve.texture=Ne)}function re(){const j=$[q];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function We(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function dt(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ke(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function tt(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function st(j){Re.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),Re.copy(j))}function ze(j){ie.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),ie.copy(j))}function ht(j,Ne){let de=p.get(Ne);de===void 0&&(de=new WeakMap,p.set(Ne,de));let ve=de.get(j);ve===void 0&&(ve=s.getUniformBlockIndex(Ne,j.name),de.set(j,ve))}function ot(j,Ne){const ve=p.get(Ne).get(j);f.get(Ne)!==ve&&(s.uniformBlockBinding(Ne,ve,j.__bindingPointIndex),f.set(Ne,ve))}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},q=null,$={},v={},x=new WeakMap,y=[],M=null,w=!1,S=null,_=null,L=null,N=null,C=null,Z=null,z=null,k=new Ct(0,0,0),B=0,P=!1,b=null,V=null,ee=null,X=null,oe=null,Re.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:me,disable:Ce,bindFramebuffer:Pe,drawBuffers:Qe,useProgram:At,setBlending:K,setMaterial:ye,setFlipSided:Be,setCullFace:et,setLineWidth:He,setPolygonOffset:Mt,setScissorTest:Ve,activeTexture:I,bindTexture:A,unbindTexture:re,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:ke,texImage3D:tt,updateUBOMapping:ht,uniformBlockBinding:ot,texStorage2D:dt,texStorage3D:we,texSubImage2D:fe,texSubImage3D:We,compressedTexSubImage2D:Le,compressedTexSubImage3D:Fe,scissor:st,viewport:ze,reset:Lt}}function Mg(s,e,t,r){const a=VE(r);switch(t){case Zg:return s*e;case Qg:return s*e;case e0:return s*e*2;case t0:return s*e/a.components*a.byteLength;case Lh:return s*e/a.components*a.byteLength;case n0:return s*e*2/a.components*a.byteLength;case Nh:return s*e*2/a.components*a.byteLength;case Jg:return s*e*3/a.components*a.byteLength;case Si:return s*e*4/a.components*a.byteLength;case Dh:return s*e*4/a.components*a.byteLength;case Jl:case Ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ec:case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zd:case Qd:return Math.max(s,16)*Math.max(e,8)/4;case Kd:case Jd:return Math.max(s,8)*Math.max(e,8)/2;case eh:case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case sh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case oh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case uh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case dh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case fh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nc:case vh:case _h:return Math.ceil(s/4)*Math.ceil(e/4)*16;case i0:case xh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case yh:case Sh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function VE(s){switch(s){case er:case qg:return{byteLength:1,components:1};case da:case $g:case pa:return{byteLength:2,components:1};case Rh:case Ph:return{byteLength:2,components:4};case ls:case bh:case Zi:return{byteLength:4,components:1};case Kg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function GE(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new qe,m=new WeakMap;let v;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,A){return y?new OffscreenCanvas(I,A):sc("canvas")}function w(I,A,re){let ge=1;const _e=Ve(I);if((_e.width>re||_e.height>re)&&(ge=re/Math.max(_e.width,_e.height)),ge<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const fe=Math.floor(ge*_e.width),We=Math.floor(ge*_e.height);v===void 0&&(v=M(fe,We));const Le=A?M(fe,We):v;return Le.width=fe,Le.height=We,Le.getContext("2d").drawImage(I,0,0,fe,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+fe+"x"+We+")."),Le}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),I;return I}function S(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(I,A,re,ge,_e=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe=A;if(A===s.RED&&(re===s.FLOAT&&(fe=s.R32F),re===s.HALF_FLOAT&&(fe=s.R16F),re===s.UNSIGNED_BYTE&&(fe=s.R8)),A===s.RED_INTEGER&&(re===s.UNSIGNED_BYTE&&(fe=s.R8UI),re===s.UNSIGNED_SHORT&&(fe=s.R16UI),re===s.UNSIGNED_INT&&(fe=s.R32UI),re===s.BYTE&&(fe=s.R8I),re===s.SHORT&&(fe=s.R16I),re===s.INT&&(fe=s.R32I)),A===s.RG&&(re===s.FLOAT&&(fe=s.RG32F),re===s.HALF_FLOAT&&(fe=s.RG16F),re===s.UNSIGNED_BYTE&&(fe=s.RG8)),A===s.RG_INTEGER&&(re===s.UNSIGNED_BYTE&&(fe=s.RG8UI),re===s.UNSIGNED_SHORT&&(fe=s.RG16UI),re===s.UNSIGNED_INT&&(fe=s.RG32UI),re===s.BYTE&&(fe=s.RG8I),re===s.SHORT&&(fe=s.RG16I),re===s.INT&&(fe=s.RG32I)),A===s.RGB_INTEGER&&(re===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),re===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),re===s.UNSIGNED_INT&&(fe=s.RGB32UI),re===s.BYTE&&(fe=s.RGB8I),re===s.SHORT&&(fe=s.RGB16I),re===s.INT&&(fe=s.RGB32I)),A===s.RGBA_INTEGER&&(re===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),re===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),re===s.UNSIGNED_INT&&(fe=s.RGBA32UI),re===s.BYTE&&(fe=s.RGBA8I),re===s.SHORT&&(fe=s.RGBA16I),re===s.INT&&(fe=s.RGBA32I)),A===s.RGB&&re===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),A===s.RGBA){const We=_e?cc:Pt.getTransfer(ge);re===s.FLOAT&&(fe=s.RGBA32F),re===s.HALF_FLOAT&&(fe=s.RGBA16F),re===s.UNSIGNED_BYTE&&(fe=We===Ot?s.SRGB8_ALPHA8:s.RGBA8),re===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),re===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function C(I,A){let re;return I?A===null||A===ls||A===uo?re=s.DEPTH24_STENCIL8:A===Zi?re=s.DEPTH32F_STENCIL8:A===da&&(re=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ls||A===uo?re=s.DEPTH_COMPONENT24:A===Zi?re=s.DEPTH_COMPONENT32F:A===da&&(re=s.DEPTH_COMPONENT16),re}function Z(I,A){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mi&&I.minFilter!==Pi?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function z(I){const A=I.target;A.removeEventListener("dispose",z),B(A),A.isVideoTexture&&m.delete(A)}function k(I){const A=I.target;A.removeEventListener("dispose",k),b(A)}function B(I){const A=r.get(I);if(A.__webglInit===void 0)return;const re=I.source,ge=x.get(re);if(ge){const _e=ge[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&P(I),Object.keys(ge).length===0&&x.delete(re)}r.remove(I)}function P(I){const A=r.get(I);s.deleteTexture(A.__webglTexture);const re=I.source,ge=x.get(re);delete ge[A.__cacheKey],u.memory.textures--}function b(I){const A=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let _e=0;_e<A.__webglFramebuffer[ge].length;_e++)s.deleteFramebuffer(A.__webglFramebuffer[ge][_e]);else s.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)s.deleteFramebuffer(A.__webglFramebuffer[ge]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const re=I.textures;for(let ge=0,_e=re.length;ge<_e;ge++){const fe=r.get(re[ge]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),u.memory.textures--),r.remove(re[ge])}r.remove(I)}let V=0;function ee(){V=0}function X(){const I=V;return I>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures),V+=1,I}function oe(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ue(I,A){const re=r.get(I);if(I.isVideoTexture&&He(I),I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){const ge=I.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(re,I,A);return}}t.bindTexture(s.TEXTURE_2D,re.__webglTexture,s.TEXTURE0+A)}function W(I,A){const re=r.get(I);if(I.version>0&&re.__version!==I.version){ie(re,I,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,re.__webglTexture,s.TEXTURE0+A)}function H(I,A){const re=r.get(I);if(I.version>0&&re.__version!==I.version){ie(re,I,A);return}t.bindTexture(s.TEXTURE_3D,re.__webglTexture,s.TEXTURE0+A)}function U(I,A){const re=r.get(I);if(I.version>0&&re.__version!==I.version){he(re,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture,s.TEXTURE0+A)}const q={[$i]:s.REPEAT,[rs]:s.CLAMP_TO_EDGE,[$d]:s.MIRRORED_REPEAT},$={[Mi]:s.NEAREST,[mx]:s.NEAREST_MIPMAP_NEAREST,[Ml]:s.NEAREST_MIPMAP_LINEAR,[Pi]:s.LINEAR,[ed]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},D={[xx]:s.NEVER,[Tx]:s.ALWAYS,[yx]:s.LESS,[s0]:s.LEQUAL,[Sx]:s.EQUAL,[wx]:s.GEQUAL,[Mx]:s.GREATER,[Ex]:s.NOTEQUAL};function ne(I,A){if(A.type===Zi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Pi||A.magFilter===ed||A.magFilter===Ml||A.magFilter===ss||A.minFilter===Pi||A.minFilter===ed||A.minFilter===Ml||A.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,q[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,q[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,q[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,$[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,D[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mi||A.minFilter!==Ml&&A.minFilter!==ss||A.type===Zi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Re(I,A){let re=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",z));const ge=A.source;let _e=x.get(ge);_e===void 0&&(_e={},x.set(ge,_e));const fe=oe(A);if(fe!==I.__cacheKey){_e[fe]===void 0&&(_e[fe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,re=!0),_e[fe].usedTimes++;const We=_e[I.__cacheKey];We!==void 0&&(_e[I.__cacheKey].usedTimes--,We.usedTimes===0&&P(A)),I.__cacheKey=fe,I.__webglTexture=_e[fe].texture}return re}function ie(I,A,re){let ge=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=s.TEXTURE_3D);const _e=Re(I,A),fe=A.source;t.bindTexture(ge,I.__webglTexture,s.TEXTURE0+re);const We=r.get(fe);if(fe.version!==We.__version||_e===!0){t.activeTexture(s.TEXTURE0+re);const Le=Pt.getPrimaries(Pt.workingColorSpace),Fe=A.colorSpace===Pr?null:Pt.getPrimaries(A.colorSpace),dt=A.colorSpace===Pr||Le===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let we=w(A.image,!1,a.maxTextureSize);we=Mt(A,we);const ke=l.convert(A.format,A.colorSpace),tt=l.convert(A.type);let st=N(A.internalFormat,ke,tt,A.colorSpace,A.isVideoTexture);ne(ge,A);let ze;const ht=A.mipmaps,ot=A.isVideoTexture!==!0,Lt=We.__version===void 0||_e===!0,j=fe.dataReady,Ne=Z(A,we);if(A.isDepthTexture)st=C(A.format===ho,A.type),Lt&&(ot?t.texStorage2D(s.TEXTURE_2D,1,st,we.width,we.height):t.texImage2D(s.TEXTURE_2D,0,st,we.width,we.height,0,ke,tt,null));else if(A.isDataTexture)if(ht.length>0){ot&&Lt&&t.texStorage2D(s.TEXTURE_2D,Ne,st,ht[0].width,ht[0].height);for(let de=0,ve=ht.length;de<ve;de++)ze=ht[de],ot?j&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,ze.width,ze.height,ke,tt,ze.data):t.texImage2D(s.TEXTURE_2D,de,st,ze.width,ze.height,0,ke,tt,ze.data);A.generateMipmaps=!1}else ot?(Lt&&t.texStorage2D(s.TEXTURE_2D,Ne,st,we.width,we.height),j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,ke,tt,we.data)):t.texImage2D(s.TEXTURE_2D,0,st,we.width,we.height,0,ke,tt,we.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ot&&Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,st,ht[0].width,ht[0].height,we.depth);for(let de=0,ve=ht.length;de<ve;de++)if(ze=ht[de],A.format!==Si)if(ke!==null)if(ot){if(j)if(A.layerUpdates.size>0){const Ue=Mg(ze.width,ze.height,A.format,A.type);for(const Ie of A.layerUpdates){const ut=ze.data.subarray(Ie*Ue/ze.data.BYTES_PER_ELEMENT,(Ie+1)*Ue/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Ie,ze.width,ze.height,1,ke,ut)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,ze.width,ze.height,we.depth,ke,ze.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,st,ze.width,ze.height,we.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?j&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,ze.width,ze.height,we.depth,ke,tt,ze.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,st,ze.width,ze.height,we.depth,0,ke,tt,ze.data)}else{ot&&Lt&&t.texStorage2D(s.TEXTURE_2D,Ne,st,ht[0].width,ht[0].height);for(let de=0,ve=ht.length;de<ve;de++)ze=ht[de],A.format!==Si?ke!==null?ot?j&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,ze.width,ze.height,ke,ze.data):t.compressedTexImage2D(s.TEXTURE_2D,de,st,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?j&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,ze.width,ze.height,ke,tt,ze.data):t.texImage2D(s.TEXTURE_2D,de,st,ze.width,ze.height,0,ke,tt,ze.data)}else if(A.isDataArrayTexture)if(ot){if(Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,st,we.width,we.height,we.depth),j)if(A.layerUpdates.size>0){const de=Mg(we.width,we.height,A.format,A.type);for(const ve of A.layerUpdates){const Ue=we.data.subarray(ve*de/we.data.BYTES_PER_ELEMENT,(ve+1)*de/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,we.width,we.height,1,ke,tt,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,ke,tt,we.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,st,we.width,we.height,we.depth,0,ke,tt,we.data);else if(A.isData3DTexture)ot?(Lt&&t.texStorage3D(s.TEXTURE_3D,Ne,st,we.width,we.height,we.depth),j&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,ke,tt,we.data)):t.texImage3D(s.TEXTURE_3D,0,st,we.width,we.height,we.depth,0,ke,tt,we.data);else if(A.isFramebufferTexture){if(Lt)if(ot)t.texStorage2D(s.TEXTURE_2D,Ne,st,we.width,we.height);else{let de=we.width,ve=we.height;for(let Ue=0;Ue<Ne;Ue++)t.texImage2D(s.TEXTURE_2D,Ue,st,de,ve,0,ke,tt,null),de>>=1,ve>>=1}}else if(ht.length>0){if(ot&&Lt){const de=Ve(ht[0]);t.texStorage2D(s.TEXTURE_2D,Ne,st,de.width,de.height)}for(let de=0,ve=ht.length;de<ve;de++)ze=ht[de],ot?j&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,ke,tt,ze):t.texImage2D(s.TEXTURE_2D,de,st,ke,tt,ze);A.generateMipmaps=!1}else if(ot){if(Lt){const de=Ve(we);t.texStorage2D(s.TEXTURE_2D,Ne,st,de.width,de.height)}j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,tt,we)}else t.texImage2D(s.TEXTURE_2D,0,st,ke,tt,we);S(A)&&_(ge),We.__version=fe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function he(I,A,re){if(A.image.length!==6)return;const ge=Re(I,A),_e=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+re);const fe=r.get(_e);if(_e.version!==fe.__version||ge===!0){t.activeTexture(s.TEXTURE0+re);const We=Pt.getPrimaries(Pt.workingColorSpace),Le=A.colorSpace===Pr?null:Pt.getPrimaries(A.colorSpace),Fe=A.colorSpace===Pr||We===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const dt=A.isCompressedTexture||A.image[0].isCompressedTexture,we=A.image[0]&&A.image[0].isDataTexture,ke=[];for(let ve=0;ve<6;ve++)!dt&&!we?ke[ve]=w(A.image[ve],!0,a.maxCubemapSize):ke[ve]=we?A.image[ve].image:A.image[ve],ke[ve]=Mt(A,ke[ve]);const tt=ke[0],st=l.convert(A.format,A.colorSpace),ze=l.convert(A.type),ht=N(A.internalFormat,st,ze,A.colorSpace),ot=A.isVideoTexture!==!0,Lt=fe.__version===void 0||ge===!0,j=_e.dataReady;let Ne=Z(A,tt);ne(s.TEXTURE_CUBE_MAP,A);let de;if(dt){ot&&Lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,ht,tt.width,tt.height);for(let ve=0;ve<6;ve++){de=ke[ve].mipmaps;for(let Ue=0;Ue<de.length;Ue++){const Ie=de[Ue];A.format!==Si?st!==null?ot?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,Ie.width,Ie.height,st,Ie.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,ht,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,Ie.width,Ie.height,st,ze,Ie.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,ht,Ie.width,Ie.height,0,st,ze,Ie.data)}}}else{if(de=A.mipmaps,ot&&Lt){de.length>0&&Ne++;const ve=Ve(ke[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,ht,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ke[ve].width,ke[ve].height,st,ze,ke[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ht,ke[ve].width,ke[ve].height,0,st,ze,ke[ve].data);for(let Ue=0;Ue<de.length;Ue++){const ut=de[Ue].image[ve].image;ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,ut.width,ut.height,st,ze,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,ht,ut.width,ut.height,0,st,ze,ut.data)}}else{ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,st,ze,ke[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ht,st,ze,ke[ve]);for(let Ue=0;Ue<de.length;Ue++){const Ie=de[Ue];ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,st,ze,Ie.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,ht,st,ze,Ie.image[ve])}}}S(A)&&_(s.TEXTURE_CUBE_MAP),fe.__version=_e.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function pe(I,A,re,ge,_e,fe){const We=l.convert(re.format,re.colorSpace),Le=l.convert(re.type),Fe=N(re.internalFormat,We,Le,re.colorSpace),dt=r.get(A),we=r.get(re);if(we.__renderTarget=A,!dt.__hasExternalTextures){const ke=Math.max(1,A.width>>fe),tt=Math.max(1,A.height>>fe);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,fe,Fe,ke,tt,A.depth,0,We,Le,null):t.texImage2D(_e,fe,Fe,ke,tt,0,We,Le,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),et(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,_e,we.__webglTexture,0,Be(A)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,_e,we.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(I,A,re){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const ge=A.depthTexture,_e=ge&&ge.isDepthTexture?ge.type:null,fe=C(A.stencilBuffer,_e),We=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=Be(A);et(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,fe,A.width,A.height):re?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,fe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,We,s.RENDERBUFFER,I)}else{const ge=A.textures;for(let _e=0;_e<ge.length;_e++){const fe=ge[_e],We=l.convert(fe.format,fe.colorSpace),Le=l.convert(fe.type),Fe=N(fe.internalFormat,We,Le,fe.colorSpace),dt=Be(A);re&&et(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Fe,A.width,A.height):et(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,Fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=r.get(A.depthTexture);ge.__renderTarget=A,(!ge.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ue(A.depthTexture,0);const _e=ge.__webglTexture,fe=Be(A);if(A.depthTexture.format===io)et(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(A.depthTexture.format===ho)et(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Pe(I){const A=r.get(I),re=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ge=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){const _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",_e)};ge.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=ge}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Ce(A.__webglFramebuffer,I)}else if(re){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=s.createRenderbuffer(),me(A.__webglDepthbuffer[ge],I,!1);else{const _e=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),me(A.__webglDepthbuffer,I,!1);else{const ge=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(I,A,re){const ge=r.get(I);A!==void 0&&pe(ge.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),re!==void 0&&Pe(I)}function At(I){const A=I.texture,re=r.get(I),ge=r.get(A);I.addEventListener("dispose",k);const _e=I.textures,fe=I.isWebGLCubeRenderTarget===!0,We=_e.length>1;if(We||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=A.version,u.memory.textures++),fe){re.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(A.mipmaps&&A.mipmaps.length>0){re.__webglFramebuffer[Le]=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)re.__webglFramebuffer[Le][Fe]=s.createFramebuffer()}else re.__webglFramebuffer[Le]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){re.__webglFramebuffer=[];for(let Le=0;Le<A.mipmaps.length;Le++)re.__webglFramebuffer[Le]=s.createFramebuffer()}else re.__webglFramebuffer=s.createFramebuffer();if(We)for(let Le=0,Fe=_e.length;Le<Fe;Le++){const dt=r.get(_e[Le]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&et(I)===!1){re.__webglMultisampledFramebuffer=s.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Le=0;Le<_e.length;Le++){const Fe=_e[Le];re.__webglColorRenderbuffer[Le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,re.__webglColorRenderbuffer[Le]);const dt=l.convert(Fe.format,Fe.colorSpace),we=l.convert(Fe.type),ke=N(Fe.internalFormat,dt,we,Fe.colorSpace,I.isXRRenderTarget===!0),tt=Be(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,ke,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,re.__webglColorRenderbuffer[Le])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(re.__webglDepthRenderbuffer=s.createRenderbuffer(),me(re.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),ne(s.TEXTURE_CUBE_MAP,A);for(let Le=0;Le<6;Le++)if(A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)pe(re.__webglFramebuffer[Le][Fe],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Fe);else pe(re.__webglFramebuffer[Le],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);S(A)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Le=0,Fe=_e.length;Le<Fe;Le++){const dt=_e[Le],we=r.get(dt);t.bindTexture(s.TEXTURE_2D,we.__webglTexture),ne(s.TEXTURE_2D,dt),pe(re.__webglFramebuffer,I,dt,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,0),S(dt)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let Le=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Le=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Le,ge.__webglTexture),ne(Le,A),A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)pe(re.__webglFramebuffer[Fe],I,A,s.COLOR_ATTACHMENT0,Le,Fe);else pe(re.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,Le,0);S(A)&&_(Le),t.unbindTexture()}I.depthBuffer&&Pe(I)}function pt(I){const A=I.textures;for(let re=0,ge=A.length;re<ge;re++){const _e=A[re];if(S(_e)){const fe=L(I),We=r.get(_e).__webglTexture;t.bindTexture(fe,We),_(fe),t.unbindTexture()}}}const xt=[],K=[];function ye(I){if(I.samples>0){if(et(I)===!1){const A=I.textures,re=I.width,ge=I.height;let _e=s.COLOR_BUFFER_BIT;const fe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=r.get(I),Le=A.length>1;if(Le)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,We.__webglColorRenderbuffer[Fe]);const dt=r.get(A[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,re,ge,0,0,re,ge,_e,s.NEAREST),f===!0&&(xt.length=0,K.length=0,xt.push(s.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xt.push(fe),K.push(fe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Le)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,We.__webglColorRenderbuffer[Fe]);const dt=r.get(A[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,dt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&f){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Be(I){return Math.min(a.maxSamples,I.samples)}function et(I){const A=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(I){const A=u.render.frame;m.get(I)!==A&&(m.set(I,A),I.update())}function Mt(I,A){const re=I.colorSpace,ge=I.format,_e=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||re!==mo&&re!==Pr&&(Pt.getTransfer(re)===Ot?(ge!==Si||_e!==er)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),A}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=X,this.resetTextureUnits=ee,this.setTexture2D=ue,this.setTexture2DArray=W,this.setTexture3D=H,this.setTextureCube=U,this.rebindTextures=Qe,this.setupRenderTarget=At,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=et}function WE(s,e){function t(r,a=Pr){let l;const u=Pt.getTransfer(a);if(r===er)return s.UNSIGNED_BYTE;if(r===Rh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ph)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Kg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===qg)return s.BYTE;if(r===$g)return s.SHORT;if(r===da)return s.UNSIGNED_SHORT;if(r===bh)return s.INT;if(r===ls)return s.UNSIGNED_INT;if(r===Zi)return s.FLOAT;if(r===pa)return s.HALF_FLOAT;if(r===Zg)return s.ALPHA;if(r===Jg)return s.RGB;if(r===Si)return s.RGBA;if(r===Qg)return s.LUMINANCE;if(r===e0)return s.LUMINANCE_ALPHA;if(r===io)return s.DEPTH_COMPONENT;if(r===ho)return s.DEPTH_STENCIL;if(r===t0)return s.RED;if(r===Lh)return s.RED_INTEGER;if(r===n0)return s.RG;if(r===Nh)return s.RG_INTEGER;if(r===Dh)return s.RGBA_INTEGER;if(r===Jl||r===Ql||r===ec||r===tc)if(u===Ot)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Jl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ec)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Jl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ec)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===tc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Kd||r===Zd||r===Jd||r===Qd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Kd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===eh||r===th||r===nh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===eh||r===th)return u===Ot?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===nh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ih||r===rh||r===sh||r===oh||r===ah||r===lh||r===ch||r===uh||r===dh||r===hh||r===fh||r===ph||r===mh||r===gh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===ih)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===sh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===oh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ah)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===lh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ch)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===uh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===dh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===fh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ph)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===gh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nc||r===vh||r===_h)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===nc)return u===Ot?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===_h)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===i0||r===xh||r===yh||r===Sh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===nc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===xh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===uo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class jE extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class mn extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const XE={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const w of e.hand.values()){const S=t.getJointPose(w,r),_=this._getHandJoint(p,w);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const m=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],x=m.position.distanceTo(v.position),y=.02,M=.005;p.inputState.pinching&&x>y+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=y-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(XE)))}return d!==null&&(d.visible=a!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new mn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const YE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $E{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new Dn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Ir({vertexShader:YE,fragmentShader:qE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new ma(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KE extends ds{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",f=1,p=null,m=null,v=null,x=null,y=null,M=null;const w=new $E,S=t.getContextAttributes();let _=null,L=null;const N=[],C=[],Z=new qe;let z=null;const k=new Jn;k.viewport=new kt;const B=new Jn;B.viewport=new kt;const P=[k,B],b=new jE;let V=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let he=N[ie];return he===void 0&&(he=new Cd,N[ie]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ie){let he=N[ie];return he===void 0&&(he=new Cd,N[ie]=he),he.getGripSpace()},this.getHand=function(ie){let he=N[ie];return he===void 0&&(he=new Cd,N[ie]=he),he.getHandSpace()};function X(ie){const he=C.indexOf(ie.inputSource);if(he===-1)return;const pe=N[he];pe!==void 0&&(pe.update(ie.inputSource,ie.frame,p||u),pe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function oe(){a.removeEventListener("select",X),a.removeEventListener("selectstart",X),a.removeEventListener("selectend",X),a.removeEventListener("squeeze",X),a.removeEventListener("squeezestart",X),a.removeEventListener("squeezeend",X),a.removeEventListener("end",oe),a.removeEventListener("inputsourceschange",ue);for(let ie=0;ie<N.length;ie++){const he=C[ie];he!==null&&(C[ie]=null,N[ie].disconnect(he))}V=null,ee=null,w.reset(),e.setRenderTarget(_),y=null,x=null,v=null,a=null,L=null,Re.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(Z.width,Z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){l=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){d=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ie){p=ie},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return v},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(ie){if(a=ie,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",X),a.addEventListener("selectstart",X),a.addEventListener("selectend",X),a.addEventListener("squeeze",X),a.addEventListener("squeezestart",X),a.addEventListener("squeezeend",X),a.addEventListener("end",oe),a.addEventListener("inputsourceschange",ue),S.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(Z),a.renderState.layers===void 0){const he={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,he),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),L=new cs(y.framebufferWidth,y.framebufferHeight,{format:Si,type:er,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let he=null,pe=null,me=null;S.depth&&(me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=S.stencil?ho:io,pe=S.stencil?uo:ls);const Ce={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:l};v=new XRWebGLBinding(a,t),x=v.createProjectionLayer(Ce),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new cs(x.textureWidth,x.textureHeight,{format:Si,type:er,depthTexture:new v0(x.textureWidth,x.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await a.requestReferenceSpace(d),Re.setContext(a),Re.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ue(ie){for(let he=0;he<ie.removed.length;he++){const pe=ie.removed[he],me=C.indexOf(pe);me>=0&&(C[me]=null,N[me].disconnect(pe))}for(let he=0;he<ie.added.length;he++){const pe=ie.added[he];let me=C.indexOf(pe);if(me===-1){for(let Pe=0;Pe<N.length;Pe++)if(Pe>=C.length){C.push(pe),me=Pe;break}else if(C[Pe]===null){C[Pe]=pe,me=Pe;break}if(me===-1)break}const Ce=N[me];Ce&&Ce.connect(pe)}}const W=new F,H=new F;function U(ie,he,pe){W.setFromMatrixPosition(he.matrixWorld),H.setFromMatrixPosition(pe.matrixWorld);const me=W.distanceTo(H),Ce=he.projectionMatrix.elements,Pe=pe.projectionMatrix.elements,Qe=Ce[14]/(Ce[10]-1),At=Ce[14]/(Ce[10]+1),pt=(Ce[9]+1)/Ce[5],xt=(Ce[9]-1)/Ce[5],K=(Ce[8]-1)/Ce[0],ye=(Pe[8]+1)/Pe[0],Be=Qe*K,et=Qe*ye,He=me/(-K+ye),Mt=He*-K;if(he.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Mt),ie.translateZ(He),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Ce[10]===-1)ie.projectionMatrix.copy(he.projectionMatrix),ie.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Ve=Qe+He,I=At+He,A=Be-Mt,re=et+(me-Mt),ge=pt*At/I*Ve,_e=xt*At/I*Ve;ie.projectionMatrix.makePerspective(A,re,ge,_e,Ve,I),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function q(ie,he){he===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(he.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(a===null)return;let he=ie.near,pe=ie.far;w.texture!==null&&(w.depthNear>0&&(he=w.depthNear),w.depthFar>0&&(pe=w.depthFar)),b.near=B.near=k.near=he,b.far=B.far=k.far=pe,(V!==b.near||ee!==b.far)&&(a.updateRenderState({depthNear:b.near,depthFar:b.far}),V=b.near,ee=b.far),k.layers.mask=ie.layers.mask|2,B.layers.mask=ie.layers.mask|4,b.layers.mask=k.layers.mask|B.layers.mask;const me=ie.parent,Ce=b.cameras;q(b,me);for(let Pe=0;Pe<Ce.length;Pe++)q(Ce[Pe],me);Ce.length===2?U(b,k,B):b.projectionMatrix.copy(k.projectionMatrix),$(ie,b,me)};function $(ie,he,pe){pe===null?ie.matrix.copy(he.matrixWorld):(ie.matrix.copy(pe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(he.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(he.projectionMatrix),ie.projectionMatrixInverse.copy(he.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ha*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(x===null&&y===null))return f},this.setFoveation=function(ie){f=ie,x!==null&&(x.fixedFoveation=ie),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ie)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(b)};let D=null;function ne(ie,he){if(m=he.getViewerPose(p||u),M=he,m!==null){const pe=m.views;y!==null&&(e.setRenderTargetFramebuffer(L,y.framebuffer),e.setRenderTarget(L));let me=!1;pe.length!==b.cameras.length&&(b.cameras.length=0,me=!0);for(let Pe=0;Pe<pe.length;Pe++){const Qe=pe[Pe];let At=null;if(y!==null)At=y.getViewport(Qe);else{const xt=v.getViewSubImage(x,Qe);At=xt.viewport,Pe===0&&(e.setRenderTargetTextures(L,xt.colorTexture,x.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(L))}let pt=P[Pe];pt===void 0&&(pt=new Jn,pt.layers.enable(Pe),pt.viewport=new kt,P[Pe]=pt),pt.matrix.fromArray(Qe.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Qe.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(At.x,At.y,At.width,At.height),Pe===0&&(b.matrix.copy(pt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),me===!0&&b.cameras.push(pt)}const Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Pe=v.getDepthInformation(pe[0]);Pe&&Pe.isValid&&Pe.texture&&w.init(e,Pe,a.renderState)}}for(let pe=0;pe<N.length;pe++){const me=C[pe],Ce=N[pe];me!==null&&Ce!==void 0&&Ce.update(me,he,p||u)}D&&D(ie,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),M=null}const Re=new m0;Re.setAnimationLoop(ne),this.setAnimationLoop=function(ie){D=ie},this.dispose=function(){}}}const es=new Li,ZE=new Ht;function JE(s,e){function t(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,h0(s)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function a(S,_,L,N,C){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(S,_):_.isMeshToonMaterial?(l(S,_),v(S,_)):_.isMeshPhongMaterial?(l(S,_),m(S,_)):_.isMeshStandardMaterial?(l(S,_),x(S,_),_.isMeshPhysicalMaterial&&y(S,_,C)):_.isMeshMatcapMaterial?(l(S,_),M(S,_)):_.isMeshDepthMaterial?l(S,_):_.isMeshDistanceMaterial?(l(S,_),w(S,_)):_.isMeshNormalMaterial?l(S,_):_.isLineBasicMaterial?(u(S,_),_.isLineDashedMaterial&&d(S,_)):_.isPointsMaterial?f(S,_,L,N):_.isSpriteMaterial?p(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,t(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===Nn&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,t(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===Nn&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,t(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,t(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const L=e.get(_),N=L.envMap,C=L.envMapRotation;N&&(S.envMap.value=N,es.copy(C),es.x*=-1,es.y*=-1,es.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),S.envMapRotation.value.setFromMatrix4(ZE.makeRotationFromEuler(es)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,S.aoMapTransform))}function u(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform))}function d(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function f(S,_,L,N){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*L,S.scale.value=N*.5,_.map&&(S.map.value=_.map,t(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function m(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function v(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function x(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function y(S,_,L){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Nn&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,_){_.matcap&&(S.matcap.value=_.matcap)}function w(S,_){const L=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function QE(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(L,N){const C=N.program;r.uniformBlockBinding(L,C)}function p(L,N){let C=a[L.id];C===void 0&&(M(L),C=m(L),a[L.id]=C,L.addEventListener("dispose",S));const Z=N.program;r.updateUBOMapping(L,Z);const z=e.render.frame;l[L.id]!==z&&(x(L),l[L.id]=z)}function m(L){const N=v();L.__bindingPointIndex=N;const C=s.createBuffer(),Z=L.__size,z=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,Z,z),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,C),C}function v(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const N=a[L.id],C=L.uniforms,Z=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let z=0,k=C.length;z<k;z++){const B=Array.isArray(C[z])?C[z]:[C[z]];for(let P=0,b=B.length;P<b;P++){const V=B[P];if(y(V,z,P,Z)===!0){const ee=V.__offset,X=Array.isArray(V.value)?V.value:[V.value];let oe=0;for(let ue=0;ue<X.length;ue++){const W=X[ue],H=w(W);typeof W=="number"||typeof W=="boolean"?(V.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,ee+oe,V.__data)):W.isMatrix3?(V.__data[0]=W.elements[0],V.__data[1]=W.elements[1],V.__data[2]=W.elements[2],V.__data[3]=0,V.__data[4]=W.elements[3],V.__data[5]=W.elements[4],V.__data[6]=W.elements[5],V.__data[7]=0,V.__data[8]=W.elements[6],V.__data[9]=W.elements[7],V.__data[10]=W.elements[8],V.__data[11]=0):(W.toArray(V.__data,oe),oe+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ee,V.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(L,N,C,Z){const z=L.value,k=N+"_"+C;if(Z[k]===void 0)return typeof z=="number"||typeof z=="boolean"?Z[k]=z:Z[k]=z.clone(),!0;{const B=Z[k];if(typeof z=="number"||typeof z=="boolean"){if(B!==z)return Z[k]=z,!0}else if(B.equals(z)===!1)return B.copy(z),!0}return!1}function M(L){const N=L.uniforms;let C=0;const Z=16;for(let k=0,B=N.length;k<B;k++){const P=Array.isArray(N[k])?N[k]:[N[k]];for(let b=0,V=P.length;b<V;b++){const ee=P[b],X=Array.isArray(ee.value)?ee.value:[ee.value];for(let oe=0,ue=X.length;oe<ue;oe++){const W=X[oe],H=w(W),U=C%Z,q=U%H.boundary,$=U+q;C+=q,$!==0&&Z-$<H.storage&&(C+=Z-$),ee.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=C,C+=H.storage}}}const z=C%Z;return z>0&&(C+=Z-z),L.__size=C,L.__cache={},this}function w(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function S(L){const N=L.target;N.removeEventListener("dispose",S);const C=u.indexOf(N.__bindingPointIndex);u.splice(C,1),s.deleteBuffer(a[N.id]),delete a[N.id],delete l[N.id]}function _(){for(const L in a)s.deleteBuffer(a[L]);u=[],a={},l={}}return{bind:f,update:p,dispose:_}}class ew{constructor(e={}){const{canvas:t=Vx(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=u;const M=new Uint32Array(4),w=new Int32Array(4);let S=null,_=null;const L=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zn,this.toneMapping=Nr,this.toneMappingExposure=1;const C=this;let Z=!1,z=0,k=0,B=null,P=-1,b=null;const V=new kt,ee=new kt;let X=null;const oe=new Ct(0);let ue=0,W=t.width,H=t.height,U=1,q=null,$=null;const D=new kt(0,0,W,H),ne=new kt(0,0,W,H);let Re=!1;const ie=new Fh;let he=!1,pe=!1;const me=new Ht,Ce=new Ht,Pe=new F,Qe=new kt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function xt(){return B===null?U:1}let K=r;function ye(R,J){return t.getContext(R,J)}try{const R={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ch}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),K===null){const J="webgl2";if(K=ye(J,R),K===null)throw ye(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Be,et,He,Mt,Ve,I,A,re,ge,_e,fe,We,Le,Fe,dt,we,ke,tt,st,ze,ht,ot,Lt,j;function Ne(){Be=new s1(K),Be.init(),ot=new WE(K,Be),et=new QM(K,Be,e,ot),He=new HE(K,Be),et.reverseDepthBuffer&&x&&He.buffers.depth.setReversed(!0),Mt=new l1(K),Ve=new AE,I=new GE(K,Be,He,Ve,et,ot,Mt),A=new t1(C),re=new r1(C),ge=new my(K),Lt=new ZM(K,ge),_e=new o1(K,ge,Mt,Lt),fe=new u1(K,_e,ge,Mt),st=new c1(K,et,I),we=new e1(Ve),We=new TE(C,A,re,Be,et,Lt,we),Le=new JE(C,Ve),Fe=new bE,dt=new IE(Be),tt=new KM(C,A,re,He,fe,y,f),ke=new zE(C,fe,et),j=new QE(K,Mt,et,He),ze=new JM(K,Be,Mt),ht=new a1(K,Be,Mt),Mt.programs=We.programs,C.capabilities=et,C.extensions=Be,C.properties=Ve,C.renderLists=Fe,C.shadowMap=ke,C.state=He,C.info=Mt}Ne();const de=new KE(C,K);this.xr=de,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const R=Be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(W,H,!1))},this.getSize=function(R){return R.set(W,H)},this.setSize=function(R,J,le=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,H=J,t.width=Math.floor(R*U),t.height=Math.floor(J*U),le===!0&&(t.style.width=R+"px",t.style.height=J+"px"),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(W*U,H*U).floor()},this.setDrawingBufferSize=function(R,J,le){W=R,H=J,U=le,t.width=Math.floor(R*le),t.height=Math.floor(J*le),this.setViewport(0,0,R,J)},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(D)},this.setViewport=function(R,J,le,ce){R.isVector4?D.set(R.x,R.y,R.z,R.w):D.set(R,J,le,ce),He.viewport(V.copy(D).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,J,le,ce){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,J,le,ce),He.scissor(ee.copy(ne).multiplyScalar(U).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){He.setScissorTest(Re=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(R=!0,J=!0,le=!0){let ce=0;if(R){let Q=!1;if(B!==null){const be=B.texture.format;Q=be===Dh||be===Nh||be===Lh}if(Q){const be=B.texture.type,Te=be===er||be===ls||be===da||be===uo||be===Rh||be===Ph,$e=tt.getClearColor(),Xe=tt.getClearAlpha(),at=$e.r,ct=$e.g,Ke=$e.b;Te?(M[0]=at,M[1]=ct,M[2]=Ke,M[3]=Xe,K.clearBufferuiv(K.COLOR,0,M)):(w[0]=at,w[1]=ct,w[2]=Ke,w[3]=Xe,K.clearBufferiv(K.COLOR,0,w))}else ce|=K.COLOR_BUFFER_BIT}J&&(ce|=K.DEPTH_BUFFER_BIT),le&&(ce|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Fe.dispose(),dt.dispose(),Ve.dispose(),A.dispose(),re.dispose(),fe.dispose(),Lt.dispose(),j.dispose(),We.dispose(),de.dispose(),de.removeEventListener("sessionstart",hs),de.removeEventListener("sessionend",nr),Ni.stop()};function ve(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;const R=Mt.autoReset,J=ke.enabled,le=ke.autoUpdate,ce=ke.needsUpdate,Q=ke.type;Ne(),Mt.autoReset=R,ke.enabled=J,ke.autoUpdate=le,ke.needsUpdate=ce,ke.type=Q}function Ie(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){const J=R.target;J.removeEventListener("dispose",ut),Gt(J)}function Gt(R){en(R),Ve.remove(R)}function en(R){const J=Ve.get(R).programs;J!==void 0&&(J.forEach(function(le){We.releaseProgram(le)}),R.isShaderMaterial&&We.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,le,ce,Q,be){J===null&&(J=At);const Te=Q.isMesh&&Q.matrixWorld.determinant()<0,$e=_a(R,J,le,ce,Q);He.setMaterial(ce,Te);let Xe=le.index,at=1;if(ce.wireframe===!0){if(Xe=_e.getWireframeAttribute(le),Xe===void 0)return;at=2}const ct=le.drawRange,Ke=le.attributes.position;let wt=ct.start*at,It=(ct.start+ct.count)*at;be!==null&&(wt=Math.max(wt,be.start*at),It=Math.min(It,(be.start+be.count)*at)),Xe!==null?(wt=Math.max(wt,0),It=Math.min(It,Xe.count)):Ke!=null&&(wt=Math.max(wt,0),It=Math.min(It,Ke.count));const Et=It-wt;if(Et<0||Et===1/0)return;Lt.setup(Q,ce,$e,le,Xe);let vn,ft=ze;if(Xe!==null&&(vn=ge.get(Xe),ft=ht,ft.setIndex(vn)),Q.isMesh)ce.wireframe===!0?(He.setLineWidth(ce.wireframeLinewidth*xt()),ft.setMode(K.LINES)):ft.setMode(K.TRIANGLES);else if(Q.isLine){let Je=ce.linewidth;Je===void 0&&(Je=1),He.setLineWidth(Je*xt()),Q.isLineSegments?ft.setMode(K.LINES):Q.isLineLoop?ft.setMode(K.LINE_LOOP):ft.setMode(K.LINE_STRIP)}else Q.isPoints?ft.setMode(K.POINTS):Q.isSprite&&ft.setMode(K.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)ft.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))ft.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Je=Q._multiDrawStarts,ui=Q._multiDrawCounts,Nt=Q._multiDrawCount,_n=Xe?ge.get(Xe).bytesPerElement:1,di=Ve.get(ce).currentProgram.getUniforms();for(let tn=0;tn<Nt;tn++)di.setValue(K,"_gl_DrawID",tn),ft.render(Je[tn]/_n,ui[tn])}else if(Q.isInstancedMesh)ft.renderInstances(wt,Et,Q.count);else if(le.isInstancedBufferGeometry){const Je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,ui=Math.min(le.instanceCount,Je);ft.renderInstances(wt,Et,ui)}else ft.render(wt,Et)};function bt(R,J,le){R.transparent===!0&&R.side===Ki&&R.forceSinglePass===!1?(R.side=Nn,R.needsUpdate=!0,fs(R,J,le),R.side=Dr,R.needsUpdate=!0,fs(R,J,le),R.side=Ki):fs(R,J,le)}this.compile=function(R,J,le=null){le===null&&(le=R),_=dt.get(le),_.init(J),N.push(_),le.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(_.pushLight(Q),Q.castShadow&&_.pushShadow(Q))}),R!==le&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(_.pushLight(Q),Q.castShadow&&_.pushShadow(Q))}),_.setupLights();const ce=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const be=Q.material;if(be)if(Array.isArray(be))for(let Te=0;Te<be.length;Te++){const $e=be[Te];bt($e,le,Q),ce.add($e)}else bt(be,le,Q),ce.add(be)}),N.pop(),_=null,ce},this.compileAsync=function(R,J,le=null){const ce=this.compile(R,J,le);return new Promise(Q=>{function be(){if(ce.forEach(function(Te){Ve.get(Te).currentProgram.isReady()&&ce.delete(Te)}),ce.size===0){Q(R);return}setTimeout(be,10)}Be.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Un=null;function An(R){Un&&Un(R)}function hs(){Ni.stop()}function nr(){Ni.start()}const Ni=new m0;Ni.setAnimationLoop(An),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){Un=R,de.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},de.addEventListener("sessionstart",hs),de.addEventListener("sessionend",nr),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(J),J=de.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,J,B),_=dt.get(R,N.length),_.init(J),N.push(_),Ce.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ie.setFromProjectionMatrix(Ce),pe=this.localClippingEnabled,he=we.init(this.clippingPlanes,pe),S=Fe.get(R,L.length),S.init(),L.push(S),de.enabled===!0&&de.isPresenting===!0){const be=C.xr.getDepthSensingMesh();be!==null&&Di(be,J,-1/0,C.sortObjects)}Di(R,J,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(q,$),pt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,pt&&tt.addToRenderList(S,R),this.info.render.frame++,he===!0&&we.beginShadows();const le=_.state.shadowsArray;ke.render(le,R,J),he===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const ce=S.opaque,Q=S.transmissive;if(_.setupLights(),J.isArrayCamera){const be=J.cameras;if(Q.length>0)for(let Te=0,$e=be.length;Te<$e;Te++){const Xe=be[Te];Or(ce,Q,R,Xe)}pt&&tt.render(R);for(let Te=0,$e=be.length;Te<$e;Te++){const Xe=be[Te];Ur(S,R,Xe,Xe.viewport)}}else Q.length>0&&Or(ce,Q,R,J),pt&&tt.render(R),Ur(S,R,J);B!==null&&(I.updateMultisampleRenderTarget(B),I.updateRenderTargetMipmap(B)),R.isScene===!0&&R.onAfterRender(C,R,J),Lt.resetDefaultState(),P=-1,b=null,N.pop(),N.length>0?(_=N[N.length-1],he===!0&&we.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Di(R,J,le,ce){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ie.intersectsSprite(R)){ce&&Qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);const Te=fe.update(R),$e=R.material;$e.visible&&S.push(R,Te,$e,le,Qe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ie.intersectsObject(R))){const Te=fe.update(R),$e=R.material;if(ce&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qe.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Qe.copy(Te.boundingSphere.center)),Qe.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray($e)){const Xe=Te.groups;for(let at=0,ct=Xe.length;at<ct;at++){const Ke=Xe[at],wt=$e[Ke.materialIndex];wt&&wt.visible&&S.push(R,Te,wt,le,Qe.z,Ke)}}else $e.visible&&S.push(R,Te,$e,le,Qe.z,null)}}const be=R.children;for(let Te=0,$e=be.length;Te<$e;Te++)Di(be[Te],J,le,ce)}function Ur(R,J,le,ce){const Q=R.opaque,be=R.transmissive,Te=R.transparent;_.setupLightsView(le),he===!0&&we.setGlobalState(C.clippingPlanes,le),ce&&He.viewport(V.copy(ce)),Q.length>0&&ir(Q,J,le),be.length>0&&ir(be,J,le),Te.length>0&&ir(Te,J,le),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Or(R,J,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ce.id]===void 0&&(_.state.transmissionRenderTarget[ce.id]=new cs(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?pa:er,minFilter:ss,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const be=_.state.transmissionRenderTarget[ce.id],Te=ce.viewport||V;be.setSize(Te.z,Te.w);const $e=C.getRenderTarget();C.setRenderTarget(be),C.getClearColor(oe),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),pt&&tt.render(le);const Xe=C.toneMapping;C.toneMapping=Nr;const at=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),_.setupLightsView(ce),he===!0&&we.setGlobalState(C.clippingPlanes,ce),ir(R,le,ce),I.updateMultisampleRenderTarget(be),I.updateRenderTargetMipmap(be),Be.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ke=0,wt=J.length;Ke<wt;Ke++){const It=J[Ke],Et=It.object,vn=It.geometry,ft=It.material,Je=It.group;if(ft.side===Ki&&Et.layers.test(ce.layers)){const ui=ft.side;ft.side=Nn,ft.needsUpdate=!0,ga(Et,le,ce,vn,ft,Je),ft.side=ui,ft.needsUpdate=!0,ct=!0}}ct===!0&&(I.updateMultisampleRenderTarget(be),I.updateRenderTargetMipmap(be))}C.setRenderTarget($e),C.setClearColor(oe,ue),at!==void 0&&(ce.viewport=at),C.toneMapping=Xe}function ir(R,J,le){const ce=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,be=R.length;Q<be;Q++){const Te=R[Q],$e=Te.object,Xe=Te.geometry,at=ce===null?Te.material:ce,ct=Te.group;$e.layers.test(le.layers)&&ga($e,J,le,Xe,at,ct)}}function ga(R,J,le,ce,Q,be){R.onBeforeRender(C,J,le,ce,Q,be),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(C,J,le,ce,R,be),Q.transparent===!0&&Q.side===Ki&&Q.forceSinglePass===!1?(Q.side=Nn,Q.needsUpdate=!0,C.renderBufferDirect(le,J,ce,Q,R,be),Q.side=Dr,Q.needsUpdate=!0,C.renderBufferDirect(le,J,ce,Q,R,be),Q.side=Ki):C.renderBufferDirect(le,J,ce,Q,R,be),R.onAfterRender(C,J,le,ce,Q,be)}function fs(R,J,le){J.isScene!==!0&&(J=At);const ce=Ve.get(R),Q=_.state.lights,be=_.state.shadowsArray,Te=Q.state.version,$e=We.getParameters(R,Q.state,be,J,le),Xe=We.getProgramCacheKey($e);let at=ce.programs;ce.environment=R.isMeshStandardMaterial?J.environment:null,ce.fog=J.fog,ce.envMap=(R.isMeshStandardMaterial?re:A).get(R.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,at===void 0&&(R.addEventListener("dispose",ut),at=new Map,ce.programs=at);let ct=at.get(Xe);if(ct!==void 0){if(ce.currentProgram===ct&&ce.lightsStateVersion===Te)return Ei(R,$e),ct}else $e.uniforms=We.getUniforms(R),R.onBeforeCompile($e,C),ct=We.acquireProgram($e,Xe),at.set(Xe,ct),ce.uniforms=$e.uniforms;const Ke=ce.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=we.uniform),Ei(R,$e),ce.needsLights=pc(R),ce.lightsStateVersion=Te,ce.needsLights&&(Ke.ambientLightColor.value=Q.state.ambient,Ke.lightProbe.value=Q.state.probe,Ke.directionalLights.value=Q.state.directional,Ke.directionalLightShadows.value=Q.state.directionalShadow,Ke.spotLights.value=Q.state.spot,Ke.spotLightShadows.value=Q.state.spotShadow,Ke.rectAreaLights.value=Q.state.rectArea,Ke.ltc_1.value=Q.state.rectAreaLTC1,Ke.ltc_2.value=Q.state.rectAreaLTC2,Ke.pointLights.value=Q.state.point,Ke.pointLightShadows.value=Q.state.pointShadow,Ke.hemisphereLights.value=Q.state.hemi,Ke.directionalShadowMap.value=Q.state.directionalShadowMap,Ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ke.spotShadowMap.value=Q.state.spotShadowMap,Ke.spotLightMatrix.value=Q.state.spotLightMatrix,Ke.spotLightMap.value=Q.state.spotLightMap,Ke.pointShadowMap.value=Q.state.pointShadowMap,Ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),ce.currentProgram=ct,ce.uniformsList=null,ct}function va(R){if(R.uniformsList===null){const J=R.currentProgram.getUniforms();R.uniformsList=ic.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Ei(R,J){const le=Ve.get(R);le.outputColorSpace=J.outputColorSpace,le.batching=J.batching,le.batchingColor=J.batchingColor,le.instancing=J.instancing,le.instancingColor=J.instancingColor,le.instancingMorph=J.instancingMorph,le.skinning=J.skinning,le.morphTargets=J.morphTargets,le.morphNormals=J.morphNormals,le.morphColors=J.morphColors,le.morphTargetsCount=J.morphTargetsCount,le.numClippingPlanes=J.numClippingPlanes,le.numIntersection=J.numClipIntersection,le.vertexAlphas=J.vertexAlphas,le.vertexTangents=J.vertexTangents,le.toneMapping=J.toneMapping}function _a(R,J,le,ce,Q){J.isScene!==!0&&(J=At),I.resetTextureUnits();const be=J.fog,Te=ce.isMeshStandardMaterial?J.environment:null,$e=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:mo,Xe=(ce.isMeshStandardMaterial?re:A).get(ce.envMap||Te),at=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ct=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ke=!!le.morphAttributes.position,wt=!!le.morphAttributes.normal,It=!!le.morphAttributes.color;let Et=Nr;ce.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Et=C.toneMapping);const vn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,ft=vn!==void 0?vn.length:0,Je=Ve.get(ce),ui=_.state.lights;if(he===!0&&(pe===!0||R!==b)){const Cn=R===b&&ce.id===P;we.setState(ce,R,Cn)}let Nt=!1;ce.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==ui.state.version||Je.outputColorSpace!==$e||Q.isBatchedMesh&&Je.batching===!1||!Q.isBatchedMesh&&Je.batching===!0||Q.isBatchedMesh&&Je.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Je.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Je.instancing===!1||!Q.isInstancedMesh&&Je.instancing===!0||Q.isSkinnedMesh&&Je.skinning===!1||!Q.isSkinnedMesh&&Je.skinning===!0||Q.isInstancedMesh&&Je.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Je.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Je.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Je.instancingMorph===!1&&Q.morphTexture!==null||Je.envMap!==Xe||ce.fog===!0&&Je.fog!==be||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==we.numPlanes||Je.numIntersection!==we.numIntersection)||Je.vertexAlphas!==at||Je.vertexTangents!==ct||Je.morphTargets!==Ke||Je.morphNormals!==wt||Je.morphColors!==It||Je.toneMapping!==Et||Je.morphTargetsCount!==ft)&&(Nt=!0):(Nt=!0,Je.__version=ce.version);let _n=Je.currentProgram;Nt===!0&&(_n=fs(ce,J,Q));let di=!1,tn=!1,wi=!1;const zt=_n.getUniforms(),Qn=Je.uniforms;if(He.useProgram(_n.program)&&(di=!0,tn=!0,wi=!0),ce.id!==P&&(P=ce.id,tn=!0),di||b!==R){He.buffers.depth.getReversed()?(me.copy(R.projectionMatrix),Wx(me),jx(me),zt.setValue(K,"projectionMatrix",me)):zt.setValue(K,"projectionMatrix",R.projectionMatrix),zt.setValue(K,"viewMatrix",R.matrixWorldInverse);const ei=zt.map.cameraPosition;ei!==void 0&&ei.setValue(K,Pe.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&zt.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&zt.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,tn=!0,wi=!0)}if(Q.isSkinnedMesh){zt.setOptional(K,Q,"bindMatrix"),zt.setOptional(K,Q,"bindMatrixInverse");const Cn=Q.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),zt.setValue(K,"boneTexture",Cn.boneTexture,I))}Q.isBatchedMesh&&(zt.setOptional(K,Q,"batchingTexture"),zt.setValue(K,"batchingTexture",Q._matricesTexture,I),zt.setOptional(K,Q,"batchingIdTexture"),zt.setValue(K,"batchingIdTexture",Q._indirectTexture,I),zt.setOptional(K,Q,"batchingColorTexture"),Q._colorsTexture!==null&&zt.setValue(K,"batchingColorTexture",Q._colorsTexture,I));const Ii=le.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&st.update(Q,le,_n),(tn||Je.receiveShadow!==Q.receiveShadow)&&(Je.receiveShadow=Q.receiveShadow,zt.setValue(K,"receiveShadow",Q.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Qn.envMap.value=Xe,Qn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&J.environment!==null&&(Qn.envMapIntensity.value=J.environmentIntensity),tn&&(zt.setValue(K,"toneMappingExposure",C.toneMappingExposure),Je.needsLights&&xa(Qn,wi),be&&ce.fog===!0&&Le.refreshFogUniforms(Qn,be),Le.refreshMaterialUniforms(Qn,ce,U,H,_.state.transmissionRenderTarget[R.id]),ic.upload(K,va(Je),Qn,I)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(ic.upload(K,va(Je),Qn,I),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&zt.setValue(K,"center",Q.center),zt.setValue(K,"modelViewMatrix",Q.modelViewMatrix),zt.setValue(K,"normalMatrix",Q.normalMatrix),zt.setValue(K,"modelMatrix",Q.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const Cn=ce.uniformsGroups;for(let ei=0,On=Cn.length;ei<On;ei++){const ya=Cn[ei];j.update(ya,_n),j.bind(ya,_n)}}return _n}function xa(R,J){R.ambientLightColor.needsUpdate=J,R.lightProbe.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function pc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,J,le){Ve.get(R.texture).__webglTexture=J,Ve.get(R.depthTexture).__webglTexture=le;const ce=Ve.get(R);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,J){const le=Ve.get(R);le.__webglFramebuffer=J,le.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(R,J=0,le=0){B=R,z=J,k=le;let ce=!0,Q=null,be=!1,Te=!1;if(R){const Xe=Ve.get(R);if(Xe.__useDefaultFramebuffer!==void 0)He.bindFramebuffer(K.FRAMEBUFFER,null),ce=!1;else if(Xe.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Xe.__hasExternalTextures)I.rebindTextures(R,Ve.get(R.texture).__webglTexture,Ve.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ke=R.depthTexture;if(Xe.__boundDepthTexture!==Ke){if(Ke!==null&&Ve.has(Ke)&&(R.width!==Ke.image.width||R.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const at=R.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Te=!0);const ct=Ve.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ct[J])?Q=ct[J][le]:Q=ct[J],be=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?Q=Ve.get(R).__webglMultisampledFramebuffer:Array.isArray(ct)?Q=ct[le]:Q=ct,V.copy(R.viewport),ee.copy(R.scissor),X=R.scissorTest}else V.copy(D).multiplyScalar(U).floor(),ee.copy(ne).multiplyScalar(U).floor(),X=Re;if(He.bindFramebuffer(K.FRAMEBUFFER,Q)&&ce&&He.drawBuffers(R,Q),He.viewport(V),He.scissor(ee),He.setScissorTest(X),be){const Xe=Ve.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,Xe.__webglTexture,le)}else if(Te){const Xe=Ve.get(R.texture),at=J||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Xe.__webglTexture,le||0,at)}P=-1},this.readRenderTargetPixels=function(R,J,le,ce,Q,be,Te){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&($e=$e[Te]),$e){He.bindFramebuffer(K.FRAMEBUFFER,$e);try{const Xe=R.texture,at=Xe.format,ct=Xe.type;if(!et.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-ce&&le>=0&&le<=R.height-Q&&K.readPixels(J,le,ce,Q,ot.convert(at),ot.convert(ct),be)}finally{const Xe=B!==null?Ve.get(B).__webglFramebuffer:null;He.bindFramebuffer(K.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,J,le,ce,Q,be,Te){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&($e=$e[Te]),$e){const Xe=R.texture,at=Xe.format,ct=Xe.type;if(!et.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=R.width-ce&&le>=0&&le<=R.height-Q){He.bindFramebuffer(K.FRAMEBUFFER,$e);const Ke=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ke),K.bufferData(K.PIXEL_PACK_BUFFER,be.byteLength,K.STREAM_READ),K.readPixels(J,le,ce,Q,ot.convert(at),ot.convert(ct),0);const wt=B!==null?Ve.get(B).__webglFramebuffer:null;He.bindFramebuffer(K.FRAMEBUFFER,wt);const It=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Gx(K,It,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ke),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,be),K.deleteBuffer(Ke),K.deleteSync(It),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,J=null,le=0){R.isTexture!==!0&&(ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1]);const ce=Math.pow(2,-le),Q=Math.floor(R.image.width*ce),be=Math.floor(R.image.height*ce),Te=J!==null?J.x:0,$e=J!==null?J.y:0;I.setTexture2D(R,0),K.copyTexSubImage2D(K.TEXTURE_2D,le,0,0,Te,$e,Q,be),He.unbindTexture()},this.copyTextureToTexture=function(R,J,le=null,ce=null,Q=0){R.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,R=arguments[1],J=arguments[2],Q=arguments[3]||0,le=null);let be,Te,$e,Xe,at,ct,Ke,wt,It;const Et=R.isCompressedTexture?R.mipmaps[Q]:R.image;le!==null?(be=le.max.x-le.min.x,Te=le.max.y-le.min.y,$e=le.isBox3?le.max.z-le.min.z:1,Xe=le.min.x,at=le.min.y,ct=le.isBox3?le.min.z:0):(be=Et.width,Te=Et.height,$e=Et.depth||1,Xe=0,at=0,ct=0),ce!==null?(Ke=ce.x,wt=ce.y,It=ce.z):(Ke=0,wt=0,It=0);const vn=ot.convert(J.format),ft=ot.convert(J.type);let Je;J.isData3DTexture?(I.setTexture3D(J,0),Je=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(I.setTexture2DArray(J,0),Je=K.TEXTURE_2D_ARRAY):(I.setTexture2D(J,0),Je=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);const ui=K.getParameter(K.UNPACK_ROW_LENGTH),Nt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),_n=K.getParameter(K.UNPACK_SKIP_PIXELS),di=K.getParameter(K.UNPACK_SKIP_ROWS),tn=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Et.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Et.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Xe),K.pixelStorei(K.UNPACK_SKIP_ROWS,at),K.pixelStorei(K.UNPACK_SKIP_IMAGES,ct);const wi=R.isDataArrayTexture||R.isData3DTexture,zt=J.isDataArrayTexture||J.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Qn=Ve.get(R),Ii=Ve.get(J),Cn=Ve.get(Qn.__renderTarget),ei=Ve.get(Ii.__renderTarget);He.bindFramebuffer(K.READ_FRAMEBUFFER,Cn.__webglFramebuffer),He.bindFramebuffer(K.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let On=0;On<$e;On++)wi&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ve.get(R).__webglTexture,Q,ct+On),R.isDepthTexture?(zt&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ve.get(J).__webglTexture,Q,It+On),K.blitFramebuffer(Xe,at,be,Te,Ke,wt,be,Te,K.DEPTH_BUFFER_BIT,K.NEAREST)):zt?K.copyTexSubImage3D(Je,Q,Ke,wt,It+On,Xe,at,be,Te):K.copyTexSubImage2D(Je,Q,Ke,wt,It+On,Xe,at,be,Te);He.bindFramebuffer(K.READ_FRAMEBUFFER,null),He.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else zt?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(Je,Q,Ke,wt,It,be,Te,$e,vn,ft,Et.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(Je,Q,Ke,wt,It,be,Te,$e,vn,Et.data):K.texSubImage3D(Je,Q,Ke,wt,It,be,Te,$e,vn,ft,Et):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Q,Ke,wt,be,Te,vn,ft,Et.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Q,Ke,wt,Et.width,Et.height,vn,Et.data):K.texSubImage2D(K.TEXTURE_2D,Q,Ke,wt,be,Te,vn,ft,Et);K.pixelStorei(K.UNPACK_ROW_LENGTH,ui),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Nt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,_n),K.pixelStorei(K.UNPACK_SKIP_ROWS,di),K.pixelStorei(K.UNPACK_SKIP_IMAGES,tn),Q===0&&J.generateMipmaps&&K.generateMipmap(Je),He.unbindTexture()},this.copyTextureToTexture3D=function(R,J,le=null,ce=null,Q=0){return R.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,R=arguments[2],J=arguments[3],Q=arguments[4]||0),ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,J,le,ce,Q)},this.initRenderTarget=function(R){Ve.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),He.unbindTexture()},this.resetState=function(){z=0,k=0,B=null,He.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}}class zh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(e),this.density=t}clone(){return new zh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class M0 extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fa extends _o{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const oc=new F,ac=new F,Eg=new Ht,na=new dc,Gl=new uc,bd=new F,wg=new F;class tw extends gn{constructor(e=new In,t=new fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)oc.fromBufferAttribute(t,a-1),ac.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=oc.distanceTo(ac);e.setAttribute("lineDistance",new Kt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Gl.copy(r.boundingSphere),Gl.applyMatrix4(a),Gl.radius+=l,e.ray.intersectsSphere(Gl)===!1)return;Eg.copy(a).invert(),na.copy(e.ray).applyMatrix4(Eg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=this.isLineSegments?2:1,m=r.index,x=r.attributes.position;if(m!==null){const y=Math.max(0,u.start),M=Math.min(m.count,u.start+u.count);for(let w=y,S=M-1;w<S;w+=p){const _=m.getX(w),L=m.getX(w+1),N=Wl(this,e,na,f,_,L);N&&t.push(N)}if(this.isLineLoop){const w=m.getX(M-1),S=m.getX(y),_=Wl(this,e,na,f,w,S);_&&t.push(_)}}else{const y=Math.max(0,u.start),M=Math.min(x.count,u.start+u.count);for(let w=y,S=M-1;w<S;w+=p){const _=Wl(this,e,na,f,w,w+1);_&&t.push(_)}if(this.isLineLoop){const w=Wl(this,e,na,f,M-1,y);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Wl(s,e,t,r,a,l){const u=s.geometry.attributes.position;if(oc.fromBufferAttribute(u,a),ac.fromBufferAttribute(u,l),t.distanceSqToSegment(oc,ac,bd,wg)>r)return;bd.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(bd);if(!(f<e.near||f>e.far))return{distance:f,point:wg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Tg=new F,Ag=new F;class fc extends tw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)Tg.fromBufferAttribute(t,a),Ag.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Tg.distanceTo(Ag);e.setAttribute("lineDistance",new Kt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jl extends Dn{constructor(e,t,r,a,l,u,d,f,p){super(e,t,r,a,l,u,d,f,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tr{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let d=0,f=l-1,p;for(;d<=f;)if(a=Math.floor(d+(f-d)/2),p=r[a]-u,p<0)d=a+1;else if(p>0)f=a-1;else{f=a;break}if(a=f,r[a]===u)return a/(l-1);const m=r[a],x=r[a+1]-m,y=(u-m)/x;return(a+y)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const u=this.getPoint(a),d=this.getPoint(l),f=t||(u.isVector2?new qe:new F);return f.copy(d).sub(u).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new F,a=[],l=[],u=[],d=new F,f=new Ht;for(let y=0;y<=e;y++){const M=y/e;a[y]=this.getTangentAt(M,new F)}l[0]=new F,u[0]=new F;let p=Number.MAX_VALUE;const m=Math.abs(a[0].x),v=Math.abs(a[0].y),x=Math.abs(a[0].z);m<=p&&(p=m,r.set(1,0,0)),v<=p&&(p=v,r.set(0,1,0)),x<=p&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),u[0].crossVectors(a[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),u[y]=u[y-1].clone(),d.crossVectors(a[y-1],a[y]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(hn(a[y-1].dot(a[y]),-1,1));l[y].applyMatrix4(f.makeRotationAxis(d,M))}u[y].crossVectors(a[y],l[y])}if(t===!0){let y=Math.acos(hn(l[0].dot(l[e]),-1,1));y/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(y=-y);for(let M=1;M<=e;M++)l[M].applyMatrix4(f.makeRotationAxis(a[M],y*M)),u[M].crossVectors(a[M],l[M])}return{tangents:a,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class E0 extends tr{constructor(e=0,t=0,r=1,a=1,l=0,u=Math.PI*2,d=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=d,this.aRotation=f}getPoint(e,t=new qe){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(u?l=0:l=a),this.aClockwise===!0&&!u&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const m=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=f-this.aX,y=p-this.aY;f=x*m-y*v+this.aX,p=x*v+y*m+this.aY}return r.set(f,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class nw extends E0{constructor(e,t,r,a,l,u){super(e,t,r,r,a,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Bh(){let s=0,e=0,t=0,r=0;function a(l,u,d,f){s=l,e=d,t=-3*l+3*u-2*d-f,r=2*l-2*u+d+f}return{initCatmullRom:function(l,u,d,f,p){a(u,d,p*(d-l),p*(f-u))},initNonuniformCatmullRom:function(l,u,d,f,p,m,v){let x=(u-l)/p-(d-l)/(p+m)+(d-u)/m,y=(d-u)/m-(f-u)/(m+v)+(f-d)/v;x*=m,y*=m,a(u,d,x,y)},calc:function(l){const u=l*l,d=u*l;return s+e*l+t*u+r*d}}}const Xl=new F,Rd=new Bh,Pd=new Bh,Ld=new Bh;class oo extends tr{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new F){const r=t,a=this.points,l=a.length,u=(l-(this.closed?0:1))*e;let d=Math.floor(u),f=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:f===0&&d===l-1&&(d=l-2,f=1);let p,m;this.closed||d>0?p=a[(d-1)%l]:(Xl.subVectors(a[0],a[1]).add(a[0]),p=Xl);const v=a[d%l],x=a[(d+1)%l];if(this.closed||d+2<l?m=a[(d+2)%l]:(Xl.subVectors(a[l-1],a[l-2]).add(a[l-1]),m=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(v),y),w=Math.pow(v.distanceToSquared(x),y),S=Math.pow(x.distanceToSquared(m),y);w<1e-4&&(w=1),M<1e-4&&(M=w),S<1e-4&&(S=w),Rd.initNonuniformCatmullRom(p.x,v.x,x.x,m.x,M,w,S),Pd.initNonuniformCatmullRom(p.y,v.y,x.y,m.y,M,w,S),Ld.initNonuniformCatmullRom(p.z,v.z,x.z,m.z,M,w,S)}else this.curveType==="catmullrom"&&(Rd.initCatmullRom(p.x,v.x,x.x,m.x,this.tension),Pd.initCatmullRom(p.y,v.y,x.y,m.y,this.tension),Ld.initCatmullRom(p.z,v.z,x.z,m.z,this.tension));return r.set(Rd.calc(f),Pd.calc(f),Ld.calc(f)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new F().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Cg(s,e,t,r,a){const l=(r-e)*.5,u=(a-t)*.5,d=s*s,f=s*d;return(2*t-2*r+l+u)*f+(-3*t+3*r-2*l-u)*d+l*s+t}function iw(s,e){const t=1-s;return t*t*e}function rw(s,e){return 2*(1-s)*s*e}function sw(s,e){return s*s*e}function aa(s,e,t,r){return iw(s,e)+rw(s,t)+sw(s,r)}function ow(s,e){const t=1-s;return t*t*t*e}function aw(s,e){const t=1-s;return 3*t*t*s*e}function lw(s,e){return 3*(1-s)*s*s*e}function cw(s,e){return s*s*s*e}function la(s,e,t,r,a){return ow(s,e)+aw(s,t)+lw(s,r)+cw(s,a)}class uw extends tr{constructor(e=new qe,t=new qe,r=new qe,a=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new qe){const r=t,a=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(la(e,a.x,l.x,u.x,d.x),la(e,a.y,l.y,u.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dw extends tr{constructor(e=new F,t=new F,r=new F,a=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new F){const r=t,a=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(la(e,a.x,l.x,u.x,d.x),la(e,a.y,l.y,u.y,d.y),la(e,a.z,l.z,u.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hw extends tr{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fw extends tr{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pw extends tr{constructor(e=new qe,t=new qe,r=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new qe){const r=t,a=this.v0,l=this.v1,u=this.v2;return r.set(aa(e,a.x,l.x,u.x),aa(e,a.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class w0 extends tr{constructor(e=new F,t=new F,r=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new F){const r=t,a=this.v0,l=this.v1,u=this.v2;return r.set(aa(e,a.x,l.x,u.x),aa(e,a.y,l.y,u.y),aa(e,a.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mw extends tr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){const r=t,a=this.points,l=(a.length-1)*e,u=Math.floor(l),d=l-u,f=a[u===0?u:u-1],p=a[u],m=a[u>a.length-2?a.length-1:u+1],v=a[u>a.length-3?a.length-1:u+2];return r.set(Cg(d,f.x,p.x,m.x,v.x),Cg(d,f.y,p.y,m.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new qe().fromArray(a))}return this}}var gw=Object.freeze({__proto__:null,ArcCurve:nw,CatmullRomCurve3:oo,CubicBezierCurve:uw,CubicBezierCurve3:dw,EllipseCurve:E0,LineCurve:hw,LineCurve3:fw,QuadraticBezierCurve:pw,QuadraticBezierCurve3:w0,SplineCurve:mw});class Tt extends In{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:f};const p=this;a=Math.floor(a),l=Math.floor(l);const m=[],v=[],x=[],y=[];let M=0;const w=[],S=r/2;let _=0;L(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(m),this.setAttribute("position",new Kt(v,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(y,2));function L(){const C=new F,Z=new F;let z=0;const k=(t-e)/r;for(let B=0;B<=l;B++){const P=[],b=B/l,V=b*(t-e)+e;for(let ee=0;ee<=a;ee++){const X=ee/a,oe=X*f+d,ue=Math.sin(oe),W=Math.cos(oe);Z.x=V*ue,Z.y=-b*r+S,Z.z=V*W,v.push(Z.x,Z.y,Z.z),C.set(ue,k,W).normalize(),x.push(C.x,C.y,C.z),y.push(X,1-b),P.push(M++)}w.push(P)}for(let B=0;B<a;B++)for(let P=0;P<l;P++){const b=w[P][B],V=w[P+1][B],ee=w[P+1][B+1],X=w[P][B+1];(e>0||P!==0)&&(m.push(b,V,X),z+=3),(t>0||P!==l-1)&&(m.push(V,ee,X),z+=3)}p.addGroup(_,z,0),_+=z}function N(C){const Z=M,z=new qe,k=new F;let B=0;const P=C===!0?e:t,b=C===!0?1:-1;for(let ee=1;ee<=a;ee++)v.push(0,S*b,0),x.push(0,b,0),y.push(.5,.5),M++;const V=M;for(let ee=0;ee<=a;ee++){const oe=ee/a*f+d,ue=Math.cos(oe),W=Math.sin(oe);k.x=P*W,k.y=S*b,k.z=P*ue,v.push(k.x,k.y,k.z),x.push(0,b,0),z.x=ue*.5+.5,z.y=W*.5*b+.5,y.push(z.x,z.y),M++}for(let ee=0;ee<a;ee++){const X=Z+ee,oe=V+ee;C===!0?m.push(oe,oe+1,X):m.push(oe+1,oe,X),B+=3}p.addGroup(_,B,C===!0?1:2),_+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Yl=new F,ql=new F,Nd=new F,$l=new li;class T0 extends In{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const a=Math.pow(10,4),l=Math.cos(ro*t),u=e.getIndex(),d=e.getAttribute("position"),f=u?u.count:d.count,p=[0,0,0],m=["a","b","c"],v=new Array(3),x={},y=[];for(let M=0;M<f;M+=3){u?(p[0]=u.getX(M),p[1]=u.getX(M+1),p[2]=u.getX(M+2)):(p[0]=M,p[1]=M+1,p[2]=M+2);const{a:w,b:S,c:_}=$l;if(w.fromBufferAttribute(d,p[0]),S.fromBufferAttribute(d,p[1]),_.fromBufferAttribute(d,p[2]),$l.getNormal(Nd),v[0]=`${Math.round(w.x*a)},${Math.round(w.y*a)},${Math.round(w.z*a)}`,v[1]=`${Math.round(S.x*a)},${Math.round(S.y*a)},${Math.round(S.z*a)}`,v[2]=`${Math.round(_.x*a)},${Math.round(_.y*a)},${Math.round(_.z*a)}`,!(v[0]===v[1]||v[1]===v[2]||v[2]===v[0]))for(let L=0;L<3;L++){const N=(L+1)%3,C=v[L],Z=v[N],z=$l[m[L]],k=$l[m[N]],B=`${C}_${Z}`,P=`${Z}_${C}`;P in x&&x[P]?(Nd.dot(x[P].normal)<=l&&(y.push(z.x,z.y,z.z),y.push(k.x,k.y,k.z)),x[P]=null):B in x||(x[B]={index0:p[L],index1:p[N],normal:Nd.clone()})}}for(const M in x)if(x[M]){const{index0:w,index1:S}=x[M];Yl.fromBufferAttribute(d,w),ql.fromBufferAttribute(d,S),y.push(Yl.x,Yl.y,Yl.z),y.push(ql.x,ql.y,ql.z)}this.setAttribute("position",new Kt(y,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class po extends In{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+d,Math.PI);let p=0;const m=[],v=new F,x=new F,y=[],M=[],w=[],S=[];for(let _=0;_<=r;_++){const L=[],N=_/r;let C=0;_===0&&u===0?C=.5/t:_===r&&f===Math.PI&&(C=-.5/t);for(let Z=0;Z<=t;Z++){const z=Z/t;v.x=-e*Math.cos(a+z*l)*Math.sin(u+N*d),v.y=e*Math.cos(u+N*d),v.z=e*Math.sin(a+z*l)*Math.sin(u+N*d),M.push(v.x,v.y,v.z),x.copy(v).normalize(),w.push(x.x,x.y,x.z),S.push(z+C,1-N),L.push(p++)}m.push(L)}for(let _=0;_<r;_++)for(let L=0;L<t;L++){const N=m[_][L+1],C=m[_][L],Z=m[_+1][L],z=m[_+1][L+1];(_!==0||u>0)&&y.push(N,C,z),(_!==r-1||f<Math.PI)&&y.push(C,Z,z)}this.setIndex(y),this.setAttribute("position",new Kt(M,3)),this.setAttribute("normal",new Kt(w,3)),this.setAttribute("uv",new Kt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ca extends In{constructor(e=1,t=.4,r=12,a=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:a,arc:l},r=Math.floor(r),a=Math.floor(a);const u=[],d=[],f=[],p=[],m=new F,v=new F,x=new F;for(let y=0;y<=r;y++)for(let M=0;M<=a;M++){const w=M/a*l,S=y/r*Math.PI*2;v.x=(e+t*Math.cos(S))*Math.cos(w),v.y=(e+t*Math.cos(S))*Math.sin(w),v.z=t*Math.sin(S),d.push(v.x,v.y,v.z),m.x=e*Math.cos(w),m.y=e*Math.sin(w),x.subVectors(v,m).normalize(),f.push(x.x,x.y,x.z),p.push(M/a),p.push(y/r)}for(let y=1;y<=r;y++)for(let M=1;M<=a;M++){const w=(a+1)*y+M-1,S=(a+1)*(y-1)+M-1,_=(a+1)*(y-1)+M,L=(a+1)*y+M;u.push(w,S,L),u.push(S,_,L)}this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class as extends In{constructor(e=new w0(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,r=1,a=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:a,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const d=new F,f=new F,p=new qe;let m=new F;const v=[],x=[],y=[],M=[];w(),this.setIndex(M),this.setAttribute("position",new Kt(v,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(y,2));function w(){for(let N=0;N<t;N++)S(N);S(l===!1?t:0),L(),_()}function S(N){m=e.getPointAt(N/t,m);const C=u.normals[N],Z=u.binormals[N];for(let z=0;z<=a;z++){const k=z/a*Math.PI*2,B=Math.sin(k),P=-Math.cos(k);f.x=P*C.x+B*Z.x,f.y=P*C.y+B*Z.y,f.z=P*C.z+B*Z.z,f.normalize(),x.push(f.x,f.y,f.z),d.x=m.x+r*f.x,d.y=m.y+r*f.y,d.z=m.z+r*f.z,v.push(d.x,d.y,d.z)}}function _(){for(let N=1;N<=t;N++)for(let C=1;C<=a;C++){const Z=(a+1)*(N-1)+(C-1),z=(a+1)*N+(C-1),k=(a+1)*N+C,B=(a+1)*(N-1)+C;M.push(Z,z,B),M.push(z,k,B)}}function L(){for(let N=0;N<=t;N++)for(let C=0;C<=a;C++)p.x=N/t,p.y=C/a,y.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new as(new gw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Tn extends _o{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=r0,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hh extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Dd=new Ht,bg=new F,Rg=new F;class A0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fh,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;bg.setFromMatrixPosition(e.matrixWorld),t.position.copy(bg),Rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rg),t.updateMatrixWorld(),Dd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Dd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pg=new Ht,ia=new F,Id=new F;class vw extends A0{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,a=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),ia.setFromMatrixPosition(e.matrixWorld),r.position.copy(ia),Id.copy(r.position),Id.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Id),r.updateMatrixWorld(),a.makeTranslation(-ia.x,-ia.y,-ia.z),Pg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pg)}}class _w extends Hh{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new vw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xw extends A0{constructor(){super(new g0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ud extends Hh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new xw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class yw extends Hh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Lg=new Ht;class Sw{constructor(e,t,r=0,a=1/0){this.ray=new dc(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new Uh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lg),this}intersectObject(e,t=!0,r=[]){return wh(e,this,r,t),r.sort(Ng),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)wh(e[a],this,r,t);return r.sort(Ng),r}}function Ng(s,e){return s.distance-e.distance}function wh(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)wh(l[u],e,t,!0)}}class Dg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(hn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Mw extends ds{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ch}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ch);const Ig={type:"change"},Vh={type:"start"},C0={type:"end"},Kl=new dc,Ug=new Rr,Ew=Math.cos(70*os.DEG2RAD),sn=new F,Gn=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Od=1e-6;class ww extends Mw{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:to.ROTATE,MIDDLE:to.DOLLY,RIGHT:to.PAN},this.touches={ONE:Js.ROTATE,TWO:Js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new us,this._lastTargetPosition=new F,this._quat=new us().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dg,this._sphericalDelta=new Dg,this._scale=1,this._panOffset=new F,this._rotateStart=new qe,this._rotateEnd=new qe,this._rotateDelta=new qe,this._panStart=new qe,this._panEnd=new qe,this._panDelta=new qe,this._dollyStart=new qe,this._dollyEnd=new qe,this._dollyDelta=new qe,this._dollyDirection=new F,this._mouse=new qe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Aw.bind(this),this._onPointerDown=Tw.bind(this),this._onPointerUp=Cw.bind(this),this._onContextMenu=Iw.bind(this),this._onMouseWheel=Pw.bind(this),this._onKeyDown=Lw.bind(this),this._onTouchStart=Nw.bind(this),this._onTouchMove=Dw.bind(this),this._onMouseDown=bw.bind(this),this._onMouseMove=Rw.bind(this),this._interceptControlDown=Uw.bind(this),this._interceptControlUp=Ow.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ig),this.update(),this.state=Ft.NONE}update(e=null){const t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=Gn:r>Math.PI&&(r-=Gn),a<-Math.PI?a+=Gn:a>Math.PI&&(a-=Gn),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=sn.length();u=this._clampDistance(d*this._scale);const f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const d=new F(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const p=new F(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Kl.origin.copy(this.object.position),Kl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kl.direction))<Ew?this.object.lookAt(this.target):(Ug.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kl.intersectPlane(Ug,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Od||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Od||this._lastTargetPosition.distanceToSquared(this.target)>Od?(this.dispatchEvent(Ig),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;sn.copy(a).sub(this.target);let l=sn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=a/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Gn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Gn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Gn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Gn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new qe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Tw(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Aw(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Cw(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(C0),this.state=Ft.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function bw(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ft.DOLLY;break;case to.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}break;case to.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(Vh)}function Rw(s){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Pw(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(s.preventDefault(),this.dispatchEvent(Vh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(C0))}function Lw(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Nw(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Js.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ft.TOUCH_ROTATE;break;case Js.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case Js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ft.TOUCH_DOLLY_PAN;break;case Js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(Vh)}function Dw(s){switch(this._trackPointer(s),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ft.NONE}}function Iw(s){this.enabled!==!1&&s.preventDefault()}function Uw(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ow(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Fw extends M0{constructor(){super();const e=new St;e.deleteAttribute("uv");const t=new Tn({side:Nn}),r=new Tn,a=new _w(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const l=new Me(e,t);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);const u=new Me(e,r);u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),this.add(u);const d=new Me(e,r);d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),this.add(d);const f=new Me(e,r);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);const p=new Me(e,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);const m=new Me(e,r);m.position.set(2.291,-.756,-2.621),m.rotation.set(0,-.286,0),m.scale.set(1.546,1.552,1.496),this.add(m);const v=new Me(e,r);v.position.set(-2.193,-.369,-5.547),v.rotation.set(0,.516,0),v.scale.set(3.875,3.487,2.986),this.add(v);const x=new Me(e,Ks(50));x.position.set(-16.116,14.37,8.208),x.scale.set(.1,2.428,2.739),this.add(x);const y=new Me(e,Ks(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);const M=new Me(e,Ks(17));M.position.set(14.904,12.198,-1.832),M.scale.set(.15,4.265,6.331),this.add(M);const w=new Me(e,Ks(43));w.position.set(-.462,8.89,14.52),w.scale.set(4.38,5.441,.088),this.add(w);const S=new Me(e,Ks(20));S.position.set(3.235,11.486,-12.541),S.scale.set(2.5,2,.1),this.add(S);const _=new Me(e,Ks(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ks(s){const e=new Oh;return e.color.setScalar(s),e}function kw(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");if(e){const x=e.createImageData(256,256),y=x.data;let M=1337;const w=()=>(M=M*16807%2147483647,(M-1)/2147483646);for(let S=0;S<y.length;S+=4){const _=Math.floor(118+w()*24);y[S]=_,y[S+1]=_,y[S+2]=_,y[S+3]=255}e.putImageData(x,0,0)}const t=new jl(s);t.wrapS=$i,t.wrapT=$i,t.repeat.set(3,3);const r=document.createElement("canvas");r.width=256,r.height=128;const a=r.getContext("2d");if(a){a.fillStyle="#606060",a.fillRect(0,0,256,128),a.strokeStyle="#e8e8e8",a.lineWidth=2;const x=8;for(let y=-128;y<384;y+=x)a.beginPath(),a.moveTo(y,0),a.lineTo(y+128,128),a.stroke(),a.beginPath(),a.moveTo(y+128,0),a.lineTo(y,128),a.stroke()}const l=new jl(r);l.wrapS=$i,l.wrapT=$i,l.repeat.set(4,1);const u=document.createElement("canvas");u.width=1024,u.height=1024;const d=u.getContext("2d");if(d){d.fillStyle="#050507",d.fillRect(0,0,1024,1024),d.strokeStyle="rgba(255, 255, 255, 0.045)",d.lineWidth=1;const x=32;for(let _=0;_<=1024;_+=x)d.beginPath(),d.moveTo(_,0),d.lineTo(_,1024),d.stroke(),d.beginPath(),d.moveTo(0,_),d.lineTo(1024,_),d.stroke();const y=512,M=512;[90,180,290,410].forEach((_,L)=>{d.strokeStyle=L===1?"rgba(255, 255, 255, 0.14)":"rgba(255, 255, 255, 0.07)",d.lineWidth=L===1?1.5:1,d.beginPath(),d.arc(y,M,_,0,Math.PI*2),d.stroke()}),d.strokeStyle="rgba(255, 255, 255, 0.09)",d.beginPath(),d.moveTo(y-440,M),d.lineTo(y+440,M),d.moveTo(y,M-440),d.lineTo(y,M+440),d.stroke();const S=d.createRadialGradient(y,M,120,y,M,500);S.addColorStop(0,"rgba(5, 5, 7, 0)"),S.addColorStop(.65,"rgba(5, 5, 7, 0.35)"),S.addColorStop(1,"rgba(5, 5, 7, 1)"),d.fillStyle=S,d.fillRect(0,0,1024,1024)}const f=new jl(u);f.colorSpace=Zn,f.anisotropy=8;const p=document.createElement("canvas");p.width=256,p.height=256;const m=p.getContext("2d");if(m){const x=m.createImageData(256,256),y=x.data;for(let M=0;M<256;M++)for(let w=0;w<256;w++){const S=Math.sin(w/256*Math.PI*6)*.5+Math.cos(M/256*Math.PI*8+w*.05)*.5,_=Math.floor(128+S*64),L=(M*256+w)*4;y[L]=_,y[L+1]=_,y[L+2]=_,y[L+3]=255}m.putImageData(x,0,0)}const v=new jl(p);return v.wrapS=$i,v.wrapT=$i,v.repeat.set(2,4),{anodizedBump:t,knurlBump:l,floorGrid:f,mptmNormal:v,dispose:()=>{t.dispose(),l.dispose(),f.dispose(),v.dispose()}}}function Kn(s,e){s.userData.componentId=e,s.traverse(t=>{t.userData.componentId=e,t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)})}function mt(s,e,t=30){const r=new T0(s.geometry,t),a=new fc(r,e);a.raycast=()=>{},s.add(a)}function zw(s){const e=new mn;e.name="THE_STAND_ASSEMBLY";const t={ceramicWhite:new Tn({color:15856630,roughness:.34,metalness:.22,bumpMap:s.anodizedBump,bumpScale:.004}),matteWhite:new Tn({color:14869995,roughness:.46,metalness:.14,bumpMap:s.knurlBump,bumpScale:.012}),brushedSteel:new Tn({color:14015460,roughness:.22,metalness:.88,bumpMap:s.anodizedBump,bumpScale:.002}),darkRecess:new Tn({color:1447967,roughness:.62,metalness:.45}),siliconeWhite:new Tn({color:16251388,roughness:.56,metalness:.04,transparent:!0,opacity:.94}),puttyMat:new Tn({color:14146530,roughness:.72,metalness:.02}),tapeMat:new Tn({color:16777215,roughness:.28,metalness:.1}),edgeLine:new fa({color:16777215,transparent:!0,opacity:.16}),guideLine:new fa({color:16777215,transparent:!0,opacity:0})},r=new Map,a=W=>{const H=new mn;return H.name=W,r.set(W,H),H},l=a("alloy-core");{const W=new Tt(.115,.115,1.88,8),H=new Me(W,t.brushedSteel);mt(H,t.edgeLine,26),l.add(H);const U=new St(.32,1.62,.048),q=new Me(U,t.brushedSteel);mt(q,t.edgeLine),l.add(q);const $=new St(.048,1.62,.32),D=new Me($,t.brushedSteel);mt(D,t.edgeLine),l.add(D),[-.76,0,.76].forEach(ne=>{const Re=new Me(new St(.37,.065,.37),t.ceramicWhite);Re.position.y=ne,mt(Re,t.edgeLine),l.add(Re)})}Kn(l,"alloy-core"),e.add(l);const u=1.72,d=a("bar-face-slide");{const W=new Me(new St(.46,u,.042),t.ceramicWhite);W.position.z=.21,mt(W,t.edgeLine),d.add(W),[-.145,.145].forEach($=>{const D=new Me(new St(.11,u-.04,.036),t.ceramicWhite);D.position.set($,0,.244),mt(D,t.edgeLine),d.add(D)});const H=new Me(new St(.18,u-.04,.012),t.darkRecess);H.position.set(0,0,.232),d.add(H),[-.55,0,.55].forEach($=>{const D=new Me(new St(.16,.03,.016),t.brushedSteel);D.position.set(0,$,.242),d.add(D)});const U=new Me(new St(.17,.22,.045),t.ceramicWhite);U.position.set(0,.26,.262),mt(U,t.edgeLine),d.add(U);const q=new Me(new St(.08,.09,.025),t.brushedSteel);q.position.set(0,.26,.292),d.add(q)}Kn(d,"bar-face-slide"),e.add(d);const f=a("bar-face-screw");{const W=new Me(new St(.042,u,.46),t.ceramicWhite);W.position.x=.21,mt(W,t.edgeLine),f.add(W);const H=new Me(new St(.014,u-.14,.14),t.darkRecess);H.position.x=.232,f.add(H),[-.64,-.32,0,.32,.64].forEach(U=>{const q=new Me(new Tt(.072,.072,.032,20),t.brushedSteel);q.rotation.z=Math.PI/2,q.position.set(.232,U,0),mt(q,t.edgeLine,35),f.add(q);const $=new Me(new Tt(.038,.038,.036,16),t.darkRecess);$.rotation.z=Math.PI/2,$.position.set(.234,U,0),f.add($)})}Kn(f,"bar-face-screw"),e.add(f);const p=a("bar-face-flat");{const W=new Me(new St(.46,u,.042),t.ceramicWhite);W.position.z=-.21,mt(W,t.edgeLine),p.add(W);const H=new Me(new St(.41,u-.08,.02),new Tn({color:16382715,roughness:.14,metalness:.15}));H.position.z=-.236,mt(H,t.edgeLine),p.add(H),[-.48,.48].forEach(U=>{const q=new Me(new St(.26,.012,.004),t.brushedSteel);q.position.set(0,U,-.246),p.add(q)})}Kn(p,"bar-face-flat"),e.add(p);const m=a("bar-face-nail");{const W=new Me(new St(.042,u,.46),t.ceramicWhite);W.position.x=-.21,mt(W,t.edgeLine),m.add(W),[-.48,0,.48].forEach((H,U)=>{const q=new Me(new St(.03,.24,.26),t.brushedSteel);q.position.set(-.232,H,0),mt(q,t.edgeLine),m.add(q);const $=new Me(new Tt(.036,.036,.034,16),t.darkRecess);$.rotation.z=Math.PI/2,$.position.set(-.236,H+.045,0),m.add($);const D=new Me(new St(.022,.12,.04),t.darkRecess);if(D.rotation.x=.58,D.position.set(-.238,H-.025,.042),m.add(D),U===1){const ne=new Me(new Tt(.048,.048,.018,16),t.brushedSteel);ne.rotation.z=Math.PI/2,ne.position.set(-.268,H+.045,0),m.add(ne);const Re=new oo([new F(-.268,H+.045,0),new F(-.24,H+.035,.005),new F(-.242,H-.055,.085)]),ie=new Me(new as(Re,12,.015,8,!1),t.brushedSteel);m.add(ie)}})}Kn(m,"bar-face-nail"),e.add(m);const v=a("joint-360");{const W=new Me(new Tt(.24,.25,.07,24),t.brushedSteel);W.position.y=-.11,mt(W,t.edgeLine,32),v.add(W);const H=new Me(new Tt(.265,.265,.14,32),t.matteWhite);H.position.y=0,mt(H,t.edgeLine,35),v.add(H);for(let q=0;q<18;q++){const $=q/18*Math.PI*2,D=new Me(new St(.022,.145,.024),t.darkRecess);D.position.set(Math.cos($)*.262,0,Math.sin($)*.262),D.rotation.y=-$,v.add(D)}const U=new Me(new Tt(.21,.24,.08,24),t.ceramicWhite);U.position.y=.11,mt(U,t.edgeLine,32),v.add(U)}Kn(v,"joint-360"),e.add(v);const x=a("joint-180");{const W=new Me(new Tt(.2,.21,.07,24),t.ceramicWhite);W.position.y=-.13,mt(W,t.edgeLine),x.add(W),[-.125,.125].forEach($=>{const D=new Me(new St(.065,.24,.26),t.ceramicWhite);D.position.set($,-.01,0),mt(D,t.edgeLine),x.add(D);const ne=new Me(new Tt(.13,.13,.065,24),t.ceramicWhite);ne.rotation.z=Math.PI/2,ne.position.set($,.11,0),mt(ne,t.edgeLine,35),x.add(ne)});const H=new Me(new Tt(.072,.072,.36,20),t.brushedSteel);H.rotation.z=Math.PI/2,H.position.set(0,.11,0),mt(H,t.edgeLine,35),x.add(H);const U=new Me(new Tt(.11,.11,.06,24),t.matteWhite);U.rotation.z=Math.PI/2,U.position.set(.21,.11,0),mt(U,t.edgeLine,35),x.add(U);const q=new Me(new Tt(.045,.045,.068,16),t.darkRecess);q.rotation.z=Math.PI/2,q.position.set(.212,.11,0),x.add(q)}Kn(x,"joint-180"),e.add(x);const y=new mn;y.name="upper-arm-pivot",e.add(y);const M=new mn;{const W=new Me(new Tt(.11,.11,.16,24),t.brushedSteel);W.rotation.z=Math.PI/2,mt(W,t.edgeLine,35),M.add(W);const H=new Me(new St(.24,.16,.24),t.ceramicWhite);H.position.y=.12,mt(H,t.edgeLine),M.add(H)}Kn(M,"joint-180"),y.add(M);const w=a("section-4-bar");{const H=new Me(new St(.32,.92,.32),t.ceramicWhite);mt(H,t.edgeLine),w.add(H);const U=new Me(new St(.11,.92-.12,.025),t.darkRecess);U.position.z=.158,w.add(U),[-.25,.25].forEach($=>{const D=new Me(new Tt(.048,.048,.024,16),t.brushedSteel);D.rotation.z=Math.PI/2,D.position.set(.165,$,0),w.add(D)});const q=new Me(new Tt(.195,.195,.09,24),t.brushedSteel);q.position.y=-.92/2+.045,mt(q,t.edgeLine,35),w.add(q)}Kn(w,"section-4-bar"),y.add(w);const S=a("upper-3prong");{const W=new Me(new Tt(.21,.18,.11,24),t.ceramicWhite);mt(W,t.edgeLine,32),S.add(W);for(let U=0;U<3;U++){const q=U*Math.PI*2/3,$=new Me(new St(.08,.14,.24),t.brushedSteel);$.position.set(Math.sin(q)*.16,.09,Math.cos(q)*.16),$.rotation.y=q,mt($,t.edgeLine),S.add($)}const H=new Me(new Tt(.055,.055,.15,16),t.darkRecess);H.position.y=.09,S.add(H)}Kn(S,"upper-3prong"),y.add(S);const _=a("accessory-mount"),L=new mn,N=new mn;{const W=new Me(new Tt(.075,.09,.14,20),t.brushedSteel);W.position.y=.07,mt(W,t.edgeLine,35),L.add(W);const H=new Me(new St(.56,.2,.065),t.ceramicWhite);H.position.y=.24,mt(H,t.edgeLine),L.add(H),[-.25,.25].forEach(q=>{const $=new Me(new St(.065,.26,.19),t.ceramicWhite);$.position.set(q,.28,.065),mt($,t.edgeLine),L.add($);const D=new Me(new St(.02,.2,.12),t.darkRecess);D.position.set(q-Math.sign(q)*.032,.29,.07),L.add(D)});const U=new Me(new Tt(.06,.06,.05,18),t.matteWhite);U.rotation.x=Math.PI/2,U.position.set(0,.24,-.055),L.add(U)}{const W=new Me(new Tt(.075,.09,.14,20),t.brushedSteel);W.position.y=.07,mt(W,t.edgeLine,35),N.add(W);const H=new oo([new F(0,.14,0),new F(0,.34,0),new F(0,.44,.16),new F(0,.34,.32),new F(0,.18,.26)]),U=new Me(new as(H,24,.046,12,!1),t.ceramicWhite);mt(U,t.edgeLine,35),N.add(U);const q=new Me(new po(.052,16,16),t.brushedSteel);q.position.set(0,.18,.26),N.add(q)}_.add(L),_.add(N),Kn(_,"accessory-mount"),y.add(_);const C=a("lower-3prong");{const W=new Me(new Tt(.22,.26,.18,24),t.ceramicWhite);mt(W,t.edgeLine,32),C.add(W);const H=new Me(new Tt(.29,.27,.08,24),t.brushedSteel);H.position.y=-.11,mt(H,t.edgeLine,32),C.add(H);for(let U=0;U<3;U++){const q=U*Math.PI*2/3,$=new Me(new St(.18,.15,.12),t.ceramicWhite);$.position.set(Math.cos(q)*.24,-.05,Math.sin(q)*.24),$.rotation.y=-q,mt($,t.edgeLine),C.add($)}}Kn(C,"lower-3prong"),e.add(C);const Z=a("tripod-mounts"),z=[],k=[],B=[],P=[];for(let W=0;W<3;W++){const H=W*Math.PI*2/3,U=new mn;U.rotation.y=-H;const q=new mn;q.position.set(.22,-1.14,0);const $=new Me(new Tt(.058,.058,.12,16),t.brushedSteel);$.rotation.x=Math.PI/2,mt($,t.edgeLine,35),q.add($);const D=.92,ne=-.58,Re=new mn;Re.rotation.z=ne;const ie=new Me(new St(D,.085,.095),t.ceramicWhite);ie.position.x=D/2,mt(ie,t.edgeLine),Re.add(ie);const he=new Me(new St(D-.14,.025,.045),t.brushedSteel);he.position.set(D/2,.052,0),Re.add(he),q.add(Re);const pe=new mn,me=Math.cos(ne)*D,Ce=Math.sin(ne)*D;pe.position.set(me,Ce,0);const Pe=new Me(new po(.055,16,16),t.brushedSteel);pe.add(Pe);const Qe=new Me(new Tt(.09,.14,.08,24),t.ceramicWhite);Qe.position.y=-.07,mt(Qe,t.edgeLine,35),pe.add(Qe);const At=new Me(new Tt(.14,.25,.09,28),t.siliconeWhite);At.position.y=-.15,mt(At,t.edgeLine,40),pe.add(At);const pt=new Me(new St(.07,.018,.06),t.siliconeWhite);pt.position.set(.25,-.18,0),pe.add(pt),q.add(pe);const xt=new mn;xt.position.set(me,Ce-.14,0);const K=new Me(new St(.28,.026,.28),t.tapeMat);mt(K,t.edgeLine,35),xt.add(K);const ye=new Me(new St(.08,.012,.09),t.brushedSteel);ye.position.set(.15,.012,.11),xt.add(ye);const Be=new Me(new Tt(.16,.175,.058,12),t.puttyMat);Be.position.y=-.068,mt(Be,t.edgeLine,35),xt.add(Be),q.add(xt),U.add(q),Z.add(U),z.push(U),k.push(q),B.push(pe),P.push(xt)}Kn(Z,"tripod-mounts"),e.add(Z);const b=[{group:d,originLocal:new F(0,0,.21)},{group:f,originLocal:new F(.21,0,0)},{group:p,originLocal:new F(0,0,-.21)},{group:m,originLocal:new F(-.21,0,0)},{group:v,originLocal:new F(0,1.03,0)},{group:x,originLocal:new F(0,1.41,0)},{group:C,originLocal:new F(0,-1.03,0)}],V=new Float32Array(b.length*2*3),ee=new In;ee.setAttribute("position",new ci(V,3));const X=new fc(ee,t.guideLine);X.raycast=()=>{},e.add(X);function oe(W){const H=os.clamp(W.explode,0,1),U=os.clamp(W.fold,0,1),q=W.sections===4,$=W.kit==="pro",D=H*.72;d.position.set(0,0,D),f.position.set(D,0,0),p.position.set(0,0,-D),m.position.set(-D,0,0),v.position.set(0,1.03+H*.45,0);const ne=1.41+H*.85;x.position.set(0,ne,0),C.position.set(0,-1.03-H*.48,0),y.position.set(-U*.24,ne+.11,0),y.rotation.z=U*2.86,w.visible=q;const Re=.62+H*.42;w.position.set(0,Re,0);const he=(q?1.13:.23)+H*(q?.82:.48);if(S.position.set(0,he,0),_.visible=$,L.visible=W.accessory==="clamp",N.visible=W.accessory==="hook",_.position.set(0,he+.14+H*.48,0),z.forEach((pe,me)=>{const Ce=me*Math.PI*2/3;pe.position.set(Math.cos(Ce)*H*.68,-H*.12,Math.sin(Ce)*H*.68)}),k.forEach(pe=>{pe.rotation.z=U*2.1}),B.forEach(pe=>{pe.visible=$,pe.rotation.z=-U*2.1,pe.position.y=-.504-H*.18}),P.forEach(pe=>{pe.visible=H>.05||!$;const me=$?-.82-H*.24:-.62-H*.24;pe.position.y=me,pe.rotation.z=-U*2.1}),t.guideLine.opacity=H*.3,X.visible=H>.01,X.visible){const pe=ee.getAttribute("position");b.forEach((me,Ce)=>{const Pe=Ce*6;V[Pe]=me.originLocal.x*.15,V[Pe+1]=me.originLocal.y,V[Pe+2]=me.originLocal.z*.15,V[Pe+3]=me.group.position.x+me.originLocal.x,V[Pe+4]=me.group.position.y,V[Pe+5]=me.group.position.z+me.originLocal.z}),pe.needsUpdate=!0}}oe({explode:0,fold:0,sections:4,accessory:"clamp",kit:"pro"});function ue(){e.traverse(W=>{var H;(W.isMesh||W.isLineSegments)&&((H=W.geometry)==null||H.dispose())}),Object.values(t).forEach(W=>W.dispose())}return{root:e,componentGroups:r,materials:t,updateKinematics:oe,dispose:ue}}function Zl(s,e){s.userData.componentId=e,s.traverse(t=>{t.userData.componentId=e,t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)})}function Og(s,e,t=32){const r=new T0(s.geometry,t),a=new fc(r,e);a.raycast=()=>{},s.add(a)}function Bw(s){const e=new mn;e.name="STAND_PLUS_MPTM_ASSEMBLY";const t=new Tn({color:15790838,roughness:.34,metalness:.25,bumpMap:s.anodizedBump,bumpScale:.004}),r=new Tn({color:13949924,roughness:.2,metalness:.88}),a=new Tn({color:1250587,roughness:.6,metalness:.35}),l=new Tn({color:16054268,roughness:.1,metalness:.94,bumpMap:s.mptmNormal,bumpScale:.018}),u=new Tn({color:16777215,emissive:16777215,emissiveIntensity:.9,roughness:.15,metalness:.1}),d=new fa({color:16777215,transparent:!0,opacity:.18}),f=new Map,p=ee=>{const X=new mn;return X.name=ee,f.set(ee,X),X},m=p("mptm-dock");{const ee=new Me(new Tt(.95,1.06,.22,48),t);ee.position.y=-.04,Og(ee,d,36),m.add(ee);const X=new Me(new Tt(.62,.68,.08,36),a);X.position.y=.08,m.add(X);const oe=new Me(new ca(.68,.018,12,48),u);oe.rotation.x=Math.PI/2,oe.position.y=.08,m.add(oe);const ue=new oo([new F(0,-.04,-.98),new F(0,-.09,-1.36),new F(.28,-.14,-1.72)]),W=new Me(new as(ue,16,.042,10,!1),a);m.add(W);const H=new Me(new Tt(.068,.068,.14,16),r);H.rotation.x=Math.PI/2,H.position.set(0,-.04,-.96),m.add(H)}Zl(m,"mptm-dock"),e.add(m);const v=p("mptm-actuator");{const ee=new Me(new Tt(.36,.44,.24,36),r);Og(ee,d,35),v.add(ee);const X=new Me(new ca(.38,.03,14,48),u);X.rotation.x=Math.PI/2,X.position.y=.03,v.add(X);const oe=new Me(new Tt(.075,.075,.05,24),u);oe.rotation.x=Math.PI/2,oe.position.set(0,.02,.39),v.add(oe)}Zl(v,"mptm-actuator"),e.add(v);const x=p("mptm-body"),y=[new F(0,0,0),new F(.06,.65,.18),new F(-.22,1.35,.24),new F(-.14,2.1,-.14),new F(.18,2.75,.08),new F(.02,3.22,.14)],M=new oo(y),w=new as(M,64,.185,24,!1),S=new Float32Array(w.attributes.position.array),_=new Me(w,l);x.add(_),[.2,.55,.85].forEach(ee=>{const X=M.getPoint(ee),oe=new Me(new po(.215,24,24),l);oe.position.copy(X),oe.scale.set(1.06,.85,1.06),x.add(oe)});const L=new Me(new ca(.28,.018,12,36),u);L.rotation.x=Math.PI/2,x.add(L),Zl(x,"mptm-body"),e.add(x);const N=p("mptm-head");{const ee=new Me(new Tt(.14,.18,.18,24),l);N.add(ee);for(let X=0;X<3;X++){const oe=X*Math.PI*2/3+Math.PI/6,ue=new oo([new F(Math.cos(oe)*.08,.06,Math.sin(oe)*.08),new F(Math.cos(oe)*.28,.2,Math.sin(oe)*.28),new F(Math.cos(oe)*.26,.42,Math.sin(oe)*.26),new F(Math.cos(oe)*.16,.52,Math.sin(oe)*.16)]),W=new Me(new as(ue,18,.055,14,!1),l);N.add(W);const H=new Me(new po(.062,16,16),l);H.position.set(Math.cos(oe)*.16,.52,Math.sin(oe)*.16),N.add(H)}}Zl(N,"mptm-head"),e.add(N);const C=new Float32Array(18),Z=new In;Z.setAttribute("position",new ci(C,3));const z=new fa({color:16777215,transparent:!0,opacity:0}),k=new fc(Z,z);k.raycast=()=>{},e.add(k);let B=0,P=!1;function b(ee){const X=os.clamp(ee.explode,0,1);if(ee.solidified!==P&&(P=ee.solidified,B=ee.time),m.position.set(0,-1.65-X*.5,0),v.position.set(0,-1.42-X*.15,0),x.position.set(0,-1.32+X*.25,0),N.position.set(.02,1.92+X*.82,.14),ee.solidified){l.roughness=.34,l.metalness=.32,l.bumpScale=.004,u.emissiveIntensity=1.4;const H=ee.time-B;if(L.visible=H<1.1,L.visible){const U=H/1.1;L.position.set(0,U*3.2,0)}}else l.roughness=.08,l.metalness=.94,l.bumpScale=.022,s.mptmNormal.offset.y=ee.time*.08,u.emissiveIntensity=.55+Math.sin(ee.time*2.5)*.25,L.visible=!1;const oe=w.attributes.position,ue=oe.array,W=ee.solidified?0:.024;for(let H=0;H<ue.length;H+=3){const U=S[H],q=S[H+1],$=S[H+2];if(W===0)ue[H]=U,ue[H+1]=q,ue[H+2]=$;else{const D=Math.sin(q*3.2-ee.time*2.2)*W;ue[H]=U+D,ue[H+1]=q,ue[H+2]=$+Math.cos(q*2.6-ee.time*1.8)*W}}oe.needsUpdate=!0,z.opacity=X*.32,k.visible=X>.01,k.visible&&(C[0]=0,C[1]=-1.65-X*.5,C[2]=0,C[3]=0,C[4]=2.15+X*.82,C[5]=.14,Z.attributes.position.needsUpdate=!0)}b({explode:0,solidified:!1,time:0});function V(){e.traverse(ee=>{var X;(ee.isMesh||ee.isLineSegments)&&((X=ee.geometry)==null||X.dispose())}),t.dispose(),r.dispose(),a.dispose(),l.dispose(),u.dispose(),d.dispose(),z.dispose()}return{root:e,componentGroups:f,updateKinematics:b,dispose:V}}function Fg(s){const e=new Map;return s.forEach((t,r)=>{const a=[],l=[],u=new Map,d=new Map;t.traverse(f=>{if(f.isMesh){const p=f,m=p.material;if(!m)return;let v=u.get(m);v||(v=m.clone(),u.set(m,v)),p.material=v,a.push({material:v,baseColor:v.color.clone(),baseOpacity:v.opacity,baseTransparent:v.transparent,baseDepthWrite:v.depthWrite})}else if(f.isLineSegments){const p=f,m=p.material;if(!m)return;let v=d.get(m);v||(v=m.clone(),d.set(m,v)),p.material=v,l.push(v)}}),e.set(r,{meshes:a,edges:l})}),e}class Hw{constructor(e,t,r){vt(this,"container");vt(this,"callbacks");vt(this,"renderer");vt(this,"scene");vt(this,"camera");vt(this,"controls");vt(this,"pmremGenerator");vt(this,"envRenderTarget");vt(this,"textures");vt(this,"standRig");vt(this,"standPlusRig");vt(this,"standMaterialMeta");vt(this,"plusMaterialMeta");vt(this,"floorMesh");vt(this,"raycaster",new Sw);vt(this,"pointerNdc",new qe(-99,-99));vt(this,"pointerInside",!1);vt(this,"pointerDownPos",{x:0,y:0});vt(this,"isDragging",!1);vt(this,"lastHoveredFromRay",null);vt(this,"hoverCooldownUntil",0);vt(this,"currentExplode",0);vt(this,"currentFold",0);vt(this,"state");vt(this,"cameraLerpActive",!1);vt(this,"desiredCamPos",new F(6.6,2.9,7.6));vt(this,"desiredTarget",new F(0,.72,0));vt(this,"animFrameId",0);vt(this,"startTime",performance.now());vt(this,"lastFrameTime",performance.now());vt(this,"resizeObserver");vt(this,"disposed",!1);vt(this,"tmpBox",new vo);vt(this,"tmpCenter",new F);vt(this,"tmpProj",new F);vt(this,"yAxis",new F(0,1,0));vt(this,"tmpOrbitOffset",new F);vt(this,"cleanupListeners");vt(this,"animate",()=>{if(this.disposed)return;this.animFrameId=requestAnimationFrame(this.animate);const e=(performance.now()-this.startTime)*.001;if(this.currentExplode=os.lerp(this.currentExplode,this.state.explode,.12),this.currentFold=os.lerp(this.currentFold,this.state.fold,.11),this.state.edition==="stand-plus")this.standPlusRig.updateKinematics({explode:this.currentExplode,solidified:this.state.solidified,time:e}),this.floorMesh.position.y=-1.86-this.currentExplode*.56;else{const p=this.state.kit==="base"?"base":"pro";this.standRig.updateKinematics({explode:this.currentExplode,fold:this.currentFold,sections:this.state.sections,accessory:this.state.accessory,kit:p}),this.floorMesh.position.y=-1.88-this.currentExplode*.64}this.cameraLerpActive&&(this.camera.position.lerp(this.desiredCamPos,.09),this.controls.target.lerp(this.desiredTarget,.09),this.camera.position.distanceToSquared(this.desiredCamPos)<5e-4&&this.controls.target.distanceToSquared(this.desiredTarget)<5e-4&&(this.cameraLerpActive=!1));const t=performance.now(),r=Math.min((t-this.lastFrameTime)*.001,.05);if(this.lastFrameTime=t,!this.isDragging&&this.pointerInside){const p=this.pickComponentId();p!==this.lastHoveredFromRay&&(this.lastHoveredFromRay=p,this.callbacks.onHoverChange(p)),this.renderer.domElement.style.cursor=p?"pointer":"grab"}const a=this.lastHoveredFromRay??this.state.hoveredId;a!==null&&(this.hoverCooldownUntil=t+450);const l=a!==null||t<this.hoverCooldownUntil;this.state.autoRotate&&!l&&!this.state.isolatedId&&!this.isDragging&&!this.cameraLerpActive&&(this.tmpOrbitOffset.copy(this.camera.position).sub(this.controls.target),this.tmpOrbitOffset.applyAxisAngle(this.yAxis,-r*.14),this.camera.position.copy(this.controls.target).add(this.tmpOrbitOffset)),this.controls.update();const u=a??this.state.isolatedId;this.applyComponentVisualFocus(u,this.state.isolatedId),this.renderer.render(this.scene,this.camera);const d=this.container.clientWidth,f=this.container.clientHeight;if(u&&d>0&&f>0){const m=(this.state.edition==="stand-plus"?this.standPlusRig.componentGroups:this.standRig.componentGroups).get(u);if(m&&m.visible&&(this.tmpBox.setFromObject(m),!this.tmpBox.isEmpty()&&(this.tmpBox.getCenter(this.tmpCenter),this.tmpProj.copy(this.tmpCenter).project(this.camera),this.tmpProj.z<=1))){const v=(this.tmpProj.x*.5+.5)*d,x=(-this.tmpProj.y*.5+.5)*f;this.callbacks.onAnchorFrame({visible:!0,x:v,y:x,width:d,height:f,componentId:u});return}}this.callbacks.onAnchorFrame({visible:!1,x:0,y:0,width:d,height:f,componentId:null})});this.container=e,this.state={...t},this.currentExplode=t.explode,this.currentFold=t.fold,this.callbacks=r,this.init()}init(){var v,x;const e=Math.max(this.container.clientWidth,320),t=Math.max(this.container.clientHeight,320);try{this.renderer=new ew({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(y){(x=(v=this.callbacks).onWebGLError)==null||x.call(v,y instanceof Error?y.message:"Unable to initialize WebGL context.");return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t),this.renderer.setClearColor(328967,1),this.renderer.toneMapping=Xg,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wg,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.outline="none",this.container.appendChild(this.renderer.domElement),this.scene=new M0,this.scene.background=new Ct(328967),this.scene.fog=new zh(328967,.042);const r=e/t,a=r<1.1?47:40;this.camera=new Jn(a,r,.1,60),this.camera.position.copy(this.desiredCamPos);try{this.pmremGenerator=new Mh(this.renderer);const y=new Fw;this.envRenderTarget=this.pmremGenerator.fromScene(y,.04),this.scene.environment=this.envRenderTarget.texture,this.scene.environmentIntensity=.55,y.dispose()}catch{}const l=new yw(14476016,.45);this.scene.add(l);const u=new Ud(16777215,2.1);u.position.set(4.5,7.5,5.2),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.camera.near=1,u.shadow.camera.far=20,u.shadow.camera.left=-4,u.shadow.camera.right=4,u.shadow.camera.top=5,u.shadow.camera.bottom=-4,u.shadow.bias=-5e-4,this.scene.add(u);const d=new Ud(15988479,2.3);d.position.set(-5,4.2,-4.5),this.scene.add(d);const f=new Ud(13226723,.75);f.position.set(0,-3.5,4),this.scene.add(f),this.textures=kw();const p=new ma(14,14),m=new Tn({map:this.textures.floorGrid,roughness:.92,metalness:.05});this.floorMesh=new Me(p,m),this.floorMesh.rotation.x=-Math.PI/2,this.floorMesh.position.y=-1.94,this.floorMesh.receiveShadow=!0,this.floorMesh.raycast=()=>{},this.scene.add(this.floorMesh),this.standRig=zw(this.textures),this.standMaterialMeta=Fg(this.standRig.componentGroups),this.scene.add(this.standRig.root),this.standPlusRig=Bw(this.textures),this.plusMaterialMeta=Fg(this.standPlusRig.componentGroups),this.scene.add(this.standPlusRig.root),this.controls=new ww(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.autoRotate=!1,this.controls.enablePan=!0,this.controls.minDistance=2,this.controls.maxDistance=22,this.controls.maxPolarAngle=Math.PI*.88,this.controls.target.copy(this.desiredTarget),this.controls.update(),this.controls.addEventListener("start",()=>{this.cameraLerpActive=!1}),this.bindEvents(),this.syncVisibility(),this.animate()}bindEvents(){const e=this.renderer.domElement,t=u=>{const d=e.getBoundingClientRect();if(this.pointerNdc.x=(u.clientX-d.left)/d.width*2-1,this.pointerNdc.y=-((u.clientY-d.top)/d.height)*2+1,this.pointerInside=!0,this.isDragging){const f=u.clientX-this.pointerDownPos.x,p=u.clientY-this.pointerDownPos.y;f*f+p*p>25&&(e.style.cursor="grabbing")}},r=u=>{this.isDragging=!0,this.pointerDownPos={x:u.clientX,y:u.clientY}},a=u=>{const d=u.clientX-this.pointerDownPos.x,f=u.clientY-this.pointerDownPos.y,p=d*d+f*f<=25;if(this.isDragging=!1,p){const m=e.getBoundingClientRect();this.pointerNdc.x=(u.clientX-m.left)/m.width*2-1,this.pointerNdc.y=-((u.clientY-m.top)/m.height)*2+1;const v=this.pickComponentId();this.callbacks.onSelectComponent(v)}},l=()=>{this.pointerInside=!1,this.isDragging=!1,this.lastHoveredFromRay!==null&&(this.lastHoveredFromRay=null,this.callbacks.onHoverChange(null)),e.style.cursor="grab"};e.addEventListener("pointermove",t),e.addEventListener("pointerdown",r),e.addEventListener("pointerup",a),e.addEventListener("pointerleave",l),this.resizeObserver=new ResizeObserver(()=>{if(this.disposed)return;const u=Math.max(this.container.clientWidth,320),d=Math.max(this.container.clientHeight,320),f=u/d;this.camera.fov=f<1.1?47:40,this.camera.aspect=f,this.camera.updateProjectionMatrix(),this.renderer.setSize(u,d)}),this.resizeObserver.observe(this.container),this.cleanupListeners=()=>{e.removeEventListener("pointermove",t),e.removeEventListener("pointerdown",r),e.removeEventListener("pointerup",a),e.removeEventListener("pointerleave",l)}}updateState(e){this.state={...this.state,...e},this.syncVisibility()}syncVisibility(){if(!this.standRig||!this.standPlusRig)return;const e=this.state.edition==="stand-plus";this.standRig.root.visible=!e,this.standPlusRig.root.visible=e}setCameraPreset(e,t){const r=t!==void 0?t:this.state.explode;if(this.state.edition==="stand-plus"){e==="reset"||e==="iso"?(this.desiredCamPos.set(5.8+r*1.4,2.2+r*.5,6.4+r*1.4),this.desiredTarget.set(0,.35+r*.2,0)):(this.desiredCamPos.set(5.4+r*1.2,2+r*.4,6+r*1.2),this.desiredTarget.set(0,.3+r*.15,0)),this.cameraLerpActive=!0;return}switch(e){case"iso":case"reset":this.desiredCamPos.set(6.6+r*2.2,2.9+r*.7,7.6+r*2.4),this.desiredTarget.set(0,.72+r*.25,0);break;case"four-sides":this.desiredCamPos.set(3.4+r*1.1,.75,3.6+r*1.1),this.desiredTarget.set(0,.1,0);break;case"joints":this.desiredCamPos.set(2.9,1.85+r*.75,3.2),this.desiredTarget.set(0,1.25+r*.6,0);break;case"tripod":this.desiredCamPos.set(3.9+r*1,-.35,4.1+r*1),this.desiredTarget.set(0,-1.35-r*.15,0);break;case"folded":this.desiredCamPos.set(4.5,1.2,5.2),this.desiredTarget.set(-.08,.05,0);break}this.cameraLerpActive=!0}focusComponent(e){const r=(this.state.edition==="stand-plus"?Vg:Hg).find(d=>d.id===e);if(!r)return;const a=this.state.explode>.35,l=a?r.cameraFocus.explodedPos:r.cameraFocus.assembledPos,u=a&&r.cameraFocus.explodedTarget?r.cameraFocus.explodedTarget:r.cameraFocus.target;this.desiredCamPos.set(l[0],l[1],l[2]),this.desiredTarget.set(u[0],u[1],u[2]),this.cameraLerpActive=!0}zoomByFactor(e){if(!this.camera||!this.controls)return;this.cameraLerpActive=!1;const t=this.camera.position.clone().sub(this.controls.target),r=t.length(),a=os.clamp(r*e,2,22);t.setLength(a),this.camera.position.copy(this.controls.target).add(t),this.controls.update()}pickComponentId(){if(!this.pointerInside)return null;const e=this.state.edition==="stand-plus"?this.standPlusRig.root:this.standRig.root;this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObject(e,!0);for(const r of t){let a=r.object;for(;a;){if(a.userData&&typeof a.userData.componentId=="string"&&a.visible)return a.userData.componentId;a=a.parent}}return null}applyComponentVisualFocus(e,t){const r=this.state.edition==="stand-plus"?this.plusMaterialMeta:this.standMaterialMeta,a=t!==null;r.forEach(({meshes:l,edges:u},d)=>{const f=d===e,p=a&&d!==t&&d!==e;for(const m of l)f?(m.material.emissive.setHex(16777215),m.material.emissiveIntensity=.2,m.material.opacity=m.baseOpacity,m.material.transparent=m.baseTransparent,m.material.depthWrite=m.baseDepthWrite):p?(m.material.emissive.setHex(0),m.material.emissiveIntensity=0,m.material.transparent=!0,m.material.opacity=.16,m.material.depthWrite=!1):(m.material.emissive.setHex(0),m.material.emissiveIntensity=0,m.material.opacity=m.baseOpacity,m.material.transparent=m.baseTransparent,m.material.depthWrite=m.baseDepthWrite);for(const m of u)f?m.opacity=.78:p?m.opacity=.04:m.opacity=.17})}dispose(){var e,t,r,a,l,u,d,f,p,m,v,x,y;this.disposed=!0,cancelAnimationFrame(this.animFrameId),(e=this.resizeObserver)==null||e.disconnect(),(t=this.cleanupListeners)==null||t.call(this),(r=this.controls)==null||r.dispose(),(a=this.standRig)==null||a.dispose(),(l=this.standPlusRig)==null||l.dispose(),(u=this.textures)==null||u.dispose(),(d=this.floorMesh)==null||d.geometry.dispose(),(p=(f=this.floorMesh)==null?void 0:f.material)==null||p.dispose(),(m=this.envRenderTarget)==null||m.dispose(),(v=this.pmremGenerator)==null||v.dispose(),(x=this.renderer)==null||x.dispose(),(y=this.renderer)!=null&&y.domElement&&this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}const Vw=({edition:s,onEditionChange:e,explode:t,onExplodeChange:r,fold:a,onFoldChange:l,sections:u,onSectionsChange:d,accessory:f,onAccessoryChange:p,kit:m,onKitChange:v,solidified:x,onSolidifiedChange:y,isolatedId:M,onIsolatedIdChange:w,presetRequest:S})=>{const _=rt.useRef(null),L=rt.useRef(null),N=rt.useRef(null),C=rt.useRef(null),Z=rt.useRef(null),z=rt.useRef(null),[k,B]=rt.useState(null),[P,b]=rt.useState(null),[V,ee]=rt.useState(!0),[X,oe]=rt.useState(!0),[ue,W]=rt.useState(null),[H,U]=rt.useState(!1),q=rt.useMemo(()=>s==="stand-plus"?Vg:Hg,[s]),$=k??P??M,D=rt.useMemo(()=>{const ye=q.find(Be=>Be.id===$)??null;return!ye||ye.id!=="tripod-mounts"||m!=="base"?ye:{...ye,name:"Tripod Legs, Mounting Tape & Reusable Putty",whatItIs:"Three folding alloy tripod legs paired with Base Kit double-sided mounting tape pads and reusable mounting putty for painted, textured, or rougher walls (Pro Kit adds 3x vacuum suction cups).",specs:[{label:"INCLUDED MOUNTS",value:"Tape + Reusable Putty"},{label:"PRO UPGRADE",value:"Adds 3x Suction Cups"},{label:"STOWAGE",value:"Folds Upward Along Spine"}]}},[q,$,m]),ne=!!(M&&$===M&&!k&&!P),Re=rt.useRef(M);Re.current=M;const ie=rt.useRef(X);ie.current=X;const he=rt.useRef({componentId:null,placeOnLeft:!0}),pe=rt.useRef({componentId:null,x:-999,y:-999}),me=ye=>{const Be=z.current,et=N.current,He=C.current,Mt=Z.current;if(!ye.visible||!ye.componentId){he.current.componentId=null,pe.current.componentId=null,U(j=>j&&!1);return}if(U(j=>j||!0),!Be||!et||!He||!Mt)return;const Ve=ye.width,I=ye.height,A=Math.max(24,Math.min(Ve-24,ye.x)),re=Math.max(84,Math.min(I-90,ye.y)),ge=pe.current;if(ge.componentId===ye.componentId&&Math.hypot(A-ge.x,re-ge.y)<.75)return;pe.current={componentId:ye.componentId,x:A,y:re};const _e=Math.min(340,Math.max(260,Ve*.28)),fe=Be.offsetHeight||220,We=24,Le=ie.current&&Ve>1080?Ve-310:Ve-24,Fe=Le-_e;if(he.current.componentId!==ye.componentId){const j=A-We,Ne=Le-A;he.current={componentId:ye.componentId,placeOnLeft:j>=Ne}}else A<Ve*.3?he.current.placeOnLeft=!1:A>Ve*.7&&(he.current.placeOnLeft=!0);const dt=he.current.placeOnLeft,we=dt?A-_e-58:A+58,ke=Math.max(We,Math.min(Math.max(We,Fe),we)),tt=92,st=Math.max(tt,I-fe-96),ze=Math.max(tt,Math.min(st,re-fe*.44));Be.style.transform=`translate3d(${Math.round(ke)}px, ${Math.round(ze)}px, 0)`;const ht=dt?ke+_e:ke,ot=ze+34,Lt=dt?Math.max(ht+18,A-24):Math.min(ht-18,A+24);et.setAttribute("points",`${A},${re} ${Lt},${ot} ${ht},${ot}`),He.setAttribute("cx",String(A)),He.setAttribute("cy",String(re)),Mt.setAttribute("cx",String(A)),Mt.setAttribute("cy",String(re))};rt.useEffect(()=>{const ye=_.current;if(!ye)return;const Be=new Hw(ye,{edition:s,explode:t,fold:a,sections:u,accessory:f,kit:m,solidified:x,autoRotate:V,hoveredId:null,isolatedId:M},{onHoverChange:et=>{B(et)},onSelectComponent:et=>{if(!et){w(null);return}const He=Re.current===et?null:et;w(He),He&&Be.focusComponent(He)},onAnchorFrame:et=>{me(et)},onWebGLError:et=>W(et)});return L.current=Be,()=>{Be.dispose(),L.current=null}},[]),rt.useEffect(()=>{var ye;(ye=L.current)==null||ye.updateState({edition:s,explode:t,fold:a,sections:u,accessory:f,kit:m,solidified:x,autoRotate:V,hoveredId:k??P,isolatedId:M})},[s,t,a,u,f,m,x,V,k,P,M]),rt.useEffect(()=>{!S||!L.current||(S.focusComponentId?L.current.focusComponent(S.focusComponentId):L.current.setCameraPreset(S.preset))},[S]),rt.useEffect(()=>{const ye=Be=>{Be.key==="Escape"&&M&&w(null)};return window.addEventListener("keydown",ye),()=>window.removeEventListener("keydown",ye)},[M,w]);const Ce=ye=>{var Be;if(M===ye){w(null);return}w(ye),(Be=L.current)==null||Be.focusComponent(ye)},Pe=ye=>{var Mt;const Be=q.findIndex(Ve=>Ve.id===M),et=Be===-1?0:(Be+ye+q.length)%q.length,He=q[et];He&&(w(He.id),(Mt=L.current)==null||Mt.focusComponent(He.id))},Qe=()=>{var ye;r(0),l(0),w(null),(ye=L.current)==null||ye.setCameraPreset("iso",0)},At=()=>{var ye;l(0),r(1),(ye=L.current)==null||ye.setCameraPreset("iso",1)},pt=()=>{var ye;r(0),l(1),w(null),(ye=L.current)==null||ye.setCameraPreset("folded",0)},xt=t>.5,K=a>.5;return E.jsx("section",{id:"viewport-3d",className:"viewport-section","aria-label":"Interactive 3D Product Lab",children:E.jsxs("div",{className:"viewport-stage",children:[E.jsx("div",{ref:_,className:"webgl-canvas-host"}),E.jsx("div",{className:"hud-corner hud-corner-tl","aria-hidden":"true"}),E.jsx("div",{className:"hud-corner hud-corner-tr","aria-hidden":"true"}),E.jsx("div",{className:"hud-corner hud-corner-bl","aria-hidden":"true"}),E.jsx("div",{className:"hud-corner hud-corner-br","aria-hidden":"true"}),ue&&E.jsxs("div",{className:"webgl-fallback",children:[E.jsx("h3",{children:"Interactive 3D Viewport Unavailable"}),E.jsx("p",{children:ue})]}),E.jsxs("div",{className:"hud-top-left",children:[E.jsxs("div",{className:"hud-eyebrow",children:[E.jsx("span",{className:"status-dot"}),E.jsx("span",{children:s==="stand-plus"?"STAND+ // MPTM LIQUID-SOLID EDITION":"THE STAND // MODULAR PERSONAL ASSISTANT"})]}),E.jsx("h1",{className:"hud-title",children:s==="stand-plus"?"Pinnacle Phase-Transition Adaptability.":"Always There to Support You When You Need It Most."}),E.jsx("p",{className:"hud-subtitle",children:s==="stand-plus"?"Crafted from liquid-solid transitional MPTM metal—shape freely, solidify at a touch. Requires access to electricity.":"Engineered from lightweight aluminum & steel alloy to replace disposable single-use gadgets for life."}),E.jsxs("div",{className:"hud-cues",children:[E.jsxs("span",{children:[E.jsx(Em,{size:12})," Drag to Rotate 360°"]}),E.jsxs("span",{children:[E.jsx(wm,{size:12})," Scroll to Zoom"]}),E.jsxs("span",{children:[E.jsx(N_,{size:12})," Hover Parts for Specs · Click to Isolate"]})]})]}),E.jsxs("div",{className:"hud-top-right",children:[E.jsxs("div",{className:"hud-control-row",children:[E.jsxs("button",{type:"button",className:`hud-btn ${s==="stand"?"active":""}`,onClick:()=>e("stand"),children:[E.jsx(Ah,{size:13}),E.jsx("span",{children:"THE STAND"})]}),E.jsxs("button",{type:"button",className:`hud-btn ${s==="stand-plus"?"active":""}`,onClick:()=>e("stand-plus"),children:[E.jsx(ua,{size:13}),E.jsx("span",{children:"STAND+ ($149.99)"})]})]}),s==="stand"?E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"hud-control-row",children:[E.jsxs("button",{type:"button",className:`hud-btn ${!xt&&!K?"active":""}`,onClick:Qe,children:[E.jsx(L_,{size:13}),E.jsx("span",{children:"Assembled"})]}),E.jsxs("button",{type:"button",className:`hud-btn ${xt?"active":""}`,onClick:At,children:[E.jsx(Mm,{size:13}),E.jsx("span",{children:"Split Apart"})]}),E.jsxs("button",{type:"button",className:`hud-btn ${K?"active":""}`,onClick:pt,children:[E.jsx(b_,{size:13}),E.jsx("span",{children:"Folded"})]})]}),E.jsxs("div",{className:"hud-control-row compact",children:[E.jsxs("div",{className:"hud-segmented",children:[E.jsx("button",{type:"button",className:`hud-seg-btn ${u===3?"active":""}`,onClick:()=>d(3),title:"3-Section Compact Configuration",children:"3-SEC"}),E.jsx("button",{type:"button",className:`hud-seg-btn ${u===4?"active":""}`,onClick:()=>d(4),title:"4-Section Extended Configuration",children:"4-SEC"})]}),E.jsxs("div",{className:"hud-segmented",children:[E.jsx("button",{type:"button",className:`hud-seg-btn ${f==="clamp"?"active":""}`,onClick:()=>{m==="base"&&v("pro"),p("clamp")},children:"PHONE CLAMP"}),E.jsx("button",{type:"button",className:`hud-seg-btn ${f==="hook"?"active":""}`,onClick:()=>{m==="base"&&v("pro"),p("hook")},children:"HANGER HOOK"})]}),E.jsxs("div",{className:"hud-segmented",children:[E.jsx("button",{type:"button",className:`hud-seg-btn ${m==="base"?"active":""}`,onClick:()=>v("base"),children:"BASE KIT"}),E.jsx("button",{type:"button",className:`hud-seg-btn ${m!=="base"?"active":""}`,onClick:()=>v("pro"),children:"PRO KIT"})]})]})]}):E.jsxs("div",{className:"hud-control-row",children:[E.jsxs("button",{type:"button",className:`hud-btn ${x?"":"active"}`,onClick:()=>y(!1),children:[E.jsx(ua,{size:13}),E.jsx("span",{children:"Liquid Form"})]}),E.jsxs("button",{type:"button",className:`hud-btn ${x?"active":""}`,onClick:()=>y(!0),children:[E.jsx(Fd,{size:13}),E.jsx("span",{children:"Solidify Lock"})]}),E.jsxs("button",{type:"button",className:`hud-btn ${xt?"active":""}`,onClick:()=>{var Be;const ye=xt?0:1;r(ye),(Be=L.current)==null||Be.setCameraPreset("iso",ye)},children:[E.jsx(Mm,{size:13}),E.jsx("span",{children:"Split Apart"})]})]})]}),M&&D&&E.jsxs("div",{className:"isolate-banner",role:"status",children:[E.jsxs("span",{className:"isolate-tag",children:["ISOLATED // ",D.code]}),E.jsx("span",{className:"isolate-name",children:D.shortName}),E.jsxs("div",{className:"isolate-nav",children:[E.jsx("button",{type:"button",className:"isolate-icon-btn",onClick:()=>Pe(-1),title:"Previous Component",children:E.jsx(w_,{size:14})}),E.jsx("button",{type:"button",className:"isolate-icon-btn",onClick:()=>Pe(1),title:"Next Component",children:E.jsx(Sm,{size:14})}),E.jsxs("button",{type:"button",className:"isolate-exit-btn",onClick:()=>w(null),children:[E.jsx(Bg,{size:13}),E.jsx("span",{children:"Show All (ESC)"})]})]})]}),E.jsxs("aside",{className:`hud-manifest ${X?"open":"collapsed"}`,children:[E.jsxs("button",{type:"button",className:"manifest-toggle",onClick:()=>oe(ye=>!ye),children:[E.jsx(P_,{size:14}),E.jsxs("span",{children:["COMPONENTS (",q.length,")"]}),E.jsx(Sm,{size:14,className:`manifest-chevron ${X?"rot":""}`})]}),X&&E.jsx("div",{className:"manifest-list",children:q.map(ye=>{const Be=M===ye.id,et=$===ye.id,He=ye.id==="section-4-bar"&&u===3&&s==="stand";return E.jsxs("button",{type:"button",className:`manifest-item ${et?"hovered":""} ${Be?"selected":""} ${He?"muted":""}`,onMouseEnter:()=>b(ye.id),onMouseLeave:()=>b(null),onClick:()=>{He&&d(4),Ce(ye.id)},children:[E.jsx("span",{className:"manifest-code",children:ye.code}),E.jsx("span",{className:"manifest-title",children:ye.shortName})]},ye.id)})})]}),E.jsxs("div",{className:"hud-bottom-bar",children:[E.jsxs("div",{className:"explode-slider-wrap",children:[E.jsx(U_,{size:14,className:"slider-icon"}),E.jsx("label",{htmlFor:"split-apart-range",className:"slider-label",children:"SPLIT APART"}),E.jsx("input",{id:"split-apart-range",type:"range",min:0,max:100,value:Math.round(t*100),onChange:ye=>{const Be=Number(ye.target.value)/100;Be>.05&&a>0&&l(0),r(Be)},className:"explode-range"}),E.jsxs("span",{className:"slider-readout",children:[Math.round(t*100),"%"]})]}),s==="stand"&&E.jsxs("div",{className:"preset-pills",role:"group","aria-label":"Camera presets",children:[E.jsx("button",{type:"button",className:"preset-btn",onClick:()=>{var ye;return(ye=L.current)==null?void 0:ye.setCameraPreset("iso")},children:"ISO"}),E.jsx("button",{type:"button",className:"preset-btn",onClick:()=>{var ye;return(ye=L.current)==null?void 0:ye.setCameraPreset("four-sides")},children:"4-SIDES"}),E.jsx("button",{type:"button",className:"preset-btn",onClick:()=>{var ye;return(ye=L.current)==null?void 0:ye.setCameraPreset("joints")},children:"JOINTS"}),E.jsx("button",{type:"button",className:"preset-btn",onClick:()=>{var ye;return(ye=L.current)==null?void 0:ye.setCameraPreset("tripod")},children:"BASE"})]}),E.jsxs("div",{className:"camera-actions",children:[E.jsx("button",{type:"button",className:"cam-icon-btn",onClick:()=>{var ye;return(ye=L.current)==null?void 0:ye.zoomByFactor(.8)},title:"Zoom In","aria-label":"Zoom In",children:E.jsx(wm,{size:15})}),E.jsx("button",{type:"button",className:"cam-icon-btn",onClick:()=>{var ye;return(ye=L.current)==null?void 0:ye.zoomByFactor(1.25)},title:"Zoom Out","aria-label":"Zoom Out",children:E.jsx(F_,{size:15})}),E.jsx("button",{type:"button",className:`cam-icon-btn ${V?"active":""}`,onClick:()=>ee(ye=>!ye),title:V?"Pause Auto-Rotation":"Resume Auto-Rotation","aria-label":"Toggle Auto-Rotation",children:E.jsx(Em,{size:15})}),E.jsx("button",{type:"button",className:"cam-icon-btn",onClick:()=>{var ye;w(null),(ye=L.current)==null||ye.setCameraPreset("reset")},title:"Reset Camera View","aria-label":"Reset Camera View",children:E.jsx(D_,{size:15})})]})]}),E.jsxs("div",{className:`callout-overlay ${D&&H?"visible":"hidden"}`,"aria-live":"polite",children:[E.jsxs("svg",{className:"callout-svg",width:"100%",height:"100%",children:[E.jsx("circle",{ref:Z,className:"callout-pulse",r:"10",cx:"0",cy:"0"}),E.jsx("polyline",{ref:N,className:"callout-leader",points:"0,0 0,0 0,0"}),E.jsx("circle",{ref:C,className:"callout-dot",r:"4",cx:"0",cy:"0"})]}),D&&E.jsxs("div",{ref:z,className:`callout-card ${ne?"interactive":""}`,children:[E.jsxs("div",{className:"callout-header",children:[E.jsxs("div",{className:"callout-meta",children:[E.jsx("span",{className:"callout-code",children:D.code}),E.jsx("span",{className:"callout-cat",children:D.category})]}),E.jsx("span",{className:"callout-kit-badge",children:D.kitAvailability})]}),E.jsx("h3",{className:"callout-title",children:D.name}),E.jsxs("div",{className:"callout-block",children:[E.jsx("span",{className:"callout-block-label",children:"WHAT IT IS"}),E.jsx("p",{children:D.whatItIs})]}),E.jsxs("div",{className:"callout-block",children:[E.jsx("span",{className:"callout-block-label",children:"WHY IT WAS CHOSEN"}),E.jsx("p",{children:D.whyChosen})]}),E.jsx("div",{className:"callout-specs",children:D.specs.map(ye=>E.jsxs("div",{className:"callout-spec-item",children:[E.jsx("span",{className:"spec-k",children:ye.label}),E.jsx("span",{className:"spec-v",children:ye.value})]},ye.label))}),E.jsxs("div",{className:"callout-footer-hint",children:[E.jsx(A_,{size:11}),E.jsx("span",{children:ne?"Isolated component locked · Click canvas or ESC to show all":"Click component to isolate & lock inspection"})]})]})]})]})})},Gw=({id:s})=>{switch(s){case"alloy":return E.jsxs("svg",{viewBox:"0 0 180 76",className:"pillar-svg","aria-hidden":"true",children:[E.jsx("rect",{x:"20",y:"16",width:"140",height:"44",rx:"2",fill:"none",stroke:"rgba(255,255,255,0.28)",strokeWidth:"1.2"}),E.jsx("rect",{x:"30",y:"24",width:"120",height:"28",fill:"none",stroke:"rgba(255,255,255,0.8)",strokeWidth:"1.5"}),E.jsx("line",{x1:"30",y1:"38",x2:"150",y2:"38",stroke:"rgba(255,255,255,0.45)",strokeDasharray:"4 3"}),E.jsx("circle",{cx:"48",cy:"38",r:"5",fill:"#ffffff"}),E.jsx("circle",{cx:"132",cy:"38",r:"5",fill:"#ffffff"})]});case"kinematics":return E.jsxs("svg",{viewBox:"0 0 180 76",className:"pillar-svg","aria-hidden":"true",children:[E.jsx("circle",{cx:"90",cy:"38",r:"24",fill:"none",stroke:"rgba(255,255,255,0.3)",strokeDasharray:"3 3"}),E.jsx("path",{d:"M 60 54 A 34 34 0 0 1 120 22",fill:"none",stroke:"#ffffff",strokeWidth:"1.6"}),E.jsx("line",{x1:"90",y1:"38",x2:"122",y2:"20",stroke:"#ffffff",strokeWidth:"1.8"}),E.jsx("circle",{cx:"90",cy:"38",r:"5",fill:"#ffffff"}),E.jsx("circle",{cx:"122",cy:"20",r:"3.5",fill:"#ffffff"})]});case"stress-tested":return E.jsxs("svg",{viewBox:"0 0 180 76",className:"pillar-svg","aria-hidden":"true",children:[E.jsx("circle",{cx:"90",cy:"38",r:"22",fill:"none",stroke:"#ffffff",strokeWidth:"1.4"}),E.jsx("circle",{cx:"90",cy:"38",r:"10",fill:"none",stroke:"rgba(255,255,255,0.5)",strokeWidth:"1.2"}),[0,45,90,135,180,225,270,315].map(e=>{const t=e*Math.PI/180,r=90+Math.cos(t)*18,a=38+Math.sin(t)*18,l=90+Math.cos(t)*26,u=38+Math.sin(t)*26;return E.jsx("line",{x1:r,y1:a,x2:l,y2:u,stroke:"#ffffff",strokeWidth:"1.5"},e)})]});default:return E.jsxs("svg",{viewBox:"0 0 180 76",className:"pillar-svg","aria-hidden":"true",children:[E.jsx("rect",{x:"74",y:"12",width:"14",height:"52",fill:"none",stroke:"#ffffff",strokeWidth:"1.4"}),E.jsx("rect",{x:"92",y:"18",width:"12",height:"46",fill:"rgba(255,255,255,0.16)",stroke:"#ffffff",strokeWidth:"1.4"}),E.jsx("path",{d:"M 116 20 C 128 20, 128 38, 114 44",fill:"none",stroke:"rgba(255,255,255,0.6)",strokeDasharray:"3 3"})]})}},Ww=({onInspectIn3D:s})=>{const e=t=>{if(t.targetFold!==void 0){s({preset:t.targetPreset,fold:t.targetFold,explode:0});return}s({preset:t.targetPreset,componentId:t.targetComponentId,explode:t.id==="alloy"?.85:.3,fold:0})};return E.jsx("section",{id:"engineering",className:"dossier-section",children:E.jsxs("div",{className:"dossier-container",children:[E.jsxs("div",{className:"manifesto-banner",children:[E.jsxs("div",{className:"manifesto-tag",children:[E.jsx(I_,{size:15}),E.jsx("span",{children:"OFFICIAL ENGINEERING DOSSIER"})]}),E.jsxs("div",{className:"manifesto-grid",children:[E.jsx("h2",{className:"manifesto-heading",children:"Stop cluttering your home with cheap, single-use gadgets built to fail in a month."}),E.jsxs("p",{className:"manifesto-copy",children:["Meet ",E.jsx("strong",{children:"The STAND"}),"—a multi-purpose, modular personal assistant built for the modern world and engineered to be the long-term solution to everyday challenges. Whether you need an extra pair of hands to hold an object in an awkward position or a reliable mount on the go, The STAND adapts to your changing needs with applications limited only by your creativity."]})]})]}),E.jsxs("div",{className:"section-header",children:[E.jsx("span",{className:"section-code",children:"SECTION 01 // CORE ARCHITECTURE"}),E.jsx("h2",{className:"section-title",children:"Engineered for Strength, Flexibility, and Portability"})]}),E.jsx("div",{className:"pillars-grid",children:z_.map(t=>E.jsxs("article",{className:"pillar-card",children:[E.jsxs("div",{className:"pillar-top",children:[E.jsx("span",{className:"pillar-code",children:t.code}),E.jsx("span",{className:"pillar-metric",children:t.metricValue})]}),E.jsx(Gw,{id:t.id}),E.jsx("h3",{className:"pillar-title",children:t.title}),E.jsx("p",{className:"pillar-sub",children:t.subtitle}),E.jsx("p",{className:"pillar-desc",children:t.description}),E.jsxs("button",{type:"button",className:"pillar-action",onClick:()=>e(t),children:[E.jsx("span",{children:t.actionLabel}),E.jsx(eo,{size:14})]})]},t.id))})]})})},jw=({onInspectIn3D:s})=>{const[e,t]=rt.useState("slide"),[r,a]=rt.useState(250),[l,u]=rt.useState("ceramic-white"),[d,f]=rt.useState(["Slide-In Rail","Screw Side","Flat Suction","Nail Capture"]),p=Ju.find(M=>M.id===e)??Ju[0],m={"ceramic-white":{name:"Ceramic White Anodized",code:"CW",fill:"#eef1f6"},"raw-alloy":{name:"Brushed Steel-Aluminum",code:"AL",fill:"#b8c0cc"},"matte-obsidian":{name:"Matte Obsidian Alloy",code:"OB",fill:"#222630"}},v=["Slide-In Rail","Screw Side","Flat Suction","Nail Capture"],x=(M,w)=>{f(S=>{const _=[...S];return _[M]=w,_})},y=`STND-${r}-${m[l].code}-${d.map(M=>M[0]).join("")}`;return E.jsx("section",{id:"modularity",className:"dossier-section alt-surface",children:E.jsxs("div",{className:"dossier-container",children:[E.jsxs("div",{className:"section-header",children:[E.jsx("span",{className:"section-code",children:"SECTION 02 // INFINITE MODULARITY"}),E.jsx("h2",{className:"section-title",children:"Four-Sided Attachment Utility & Multi-Surface Architecture"}),E.jsx("p",{className:"section-lead",children:"Unlike rigid products that become obsolete the moment your needs change, The STAND is fully modular—add or remove sections, swap 3-pronged hubs, and configure all four faces of every bar."})]}),E.jsxs("div",{className:"four-sides-panel",children:[E.jsxs("div",{className:"cross-section-box",children:[E.jsxs("div",{className:"panel-micro-header",children:[E.jsx("span",{children:"BAR CROSS-SECTION // SELECT A WALL"}),E.jsx("span",{className:"micro-dim",children:"48 × 48 mm"})]}),E.jsxs("svg",{viewBox:"0 0 360 360",className:"cross-section-svg",role:"img","aria-label":"Interactive four-sided bar cross section",children:[E.jsx("line",{x1:"180",y1:"20",x2:"180",y2:"340",stroke:"rgba(255,255,255,0.08)",strokeDasharray:"4 4"}),E.jsx("line",{x1:"20",y1:"180",x2:"340",y2:"180",stroke:"rgba(255,255,255,0.08)",strokeDasharray:"4 4"}),E.jsx("polygon",{points:"154,132 206,132 228,154 228,206 206,228 154,228 132,206 132,154",fill:"rgba(255,255,255,0.06)",stroke:"rgba(255,255,255,0.35)",strokeWidth:"1.2"}),E.jsx("circle",{cx:"180",cy:"180",r:"24",fill:"none",stroke:"rgba(255,255,255,0.5)",strokeWidth:"1.2"}),E.jsx("text",{x:"180",y:"177",textAnchor:"middle",fill:"#9ea3ae",fontSize:"9",fontFamily:"JetBrains Mono",children:"ALLOY"}),E.jsx("text",{x:"180",y:"190",textAnchor:"middle",fill:"#ffffff",fontSize:"9",fontFamily:"JetBrains Mono",children:"SPINE"}),E.jsxs("g",{className:`svg-face-group ${e==="flat"?"active":""}`,onClick:()=>t("flat"),children:[E.jsx("rect",{x:"92",y:"68",width:"176",height:"32",rx:"2"}),E.jsx("text",{x:"180",y:"54",textAnchor:"middle",className:"svg-face-label",children:"SIDE C · FLAT SUCTION"})]}),E.jsxs("g",{className:`svg-face-group ${e==="slide"?"active":""}`,onClick:()=>t("slide"),children:[E.jsx("path",{d:"M 92 260 L 142 260 L 142 276 L 154 276 L 154 260 L 206 260 L 206 276 L 218 276 L 218 260 L 268 260 L 268 292 L 92 292 Z"}),E.jsx("text",{x:"180",y:"316",textAnchor:"middle",className:"svg-face-label",children:"SIDE A · SLIDE-IN RAIL"})]}),E.jsxs("g",{className:`svg-face-group ${e==="nail"?"active":""}`,onClick:()=>t("nail"),children:[E.jsx("path",{d:"M 68 92 L 100 92 L 100 268 L 68 268 L 68 205 L 82 190 L 68 170 Z"}),E.jsx("text",{x:"44",y:"180",textAnchor:"middle",transform:"rotate(-90 44 180)",className:"svg-face-label",children:"SIDE D · NAIL BEND"})]}),E.jsxs("g",{className:`svg-face-group ${e==="screw"?"active":""}`,onClick:()=>t("screw"),children:[E.jsx("rect",{x:"260",y:"92",width:"32",height:"176",rx:"2"}),E.jsx("circle",{cx:"276",cy:"180",r:"8",fill:"#050507",stroke:"currentColor",strokeWidth:"1.4"}),E.jsx("text",{x:"316",y:"180",textAnchor:"middle",transform:"rotate(90 316 180)",className:"svg-face-label",children:"SIDE B · SCREW BOSS"})]})]})]}),E.jsxs("div",{className:"face-detail-box",children:[E.jsx("div",{className:"face-tabs",role:"tablist","aria-label":"Bar sides",children:Ju.map(M=>E.jsxs("button",{type:"button",role:"tab","aria-selected":e===M.id,className:`face-tab ${e===M.id?"active":""}`,onClick:()=>t(M.id),children:[E.jsx("span",{className:"face-tab-code",children:M.sideLabel}),E.jsx("span",{children:M.title.replace(" Side","")})]},M.id))}),E.jsxs("div",{className:"face-detail-body",children:[E.jsxs("div",{className:"face-detail-meta",children:[E.jsx("span",{children:p.sideLabel}),E.jsx("span",{children:p.orientation})]}),E.jsx("h3",{className:"face-detail-title",children:p.title}),E.jsx("p",{className:"face-detail-summary",children:p.summary}),E.jsx("p",{className:"face-detail-rationale",children:p.rationale}),E.jsx("div",{className:"face-examples",children:p.examples.map(M=>E.jsx("span",{className:"face-example-pill",children:M},M))}),E.jsxs("button",{type:"button",className:"btn-primary-mono",onClick:()=>s({preset:"four-sides",componentId:p.componentId,explode:.72,fold:0}),children:[E.jsxs("span",{children:["Inspect ",p.sideLabel," in 3D"]}),E.jsx(eo,{size:15})]})]})]})]}),E.jsxs("div",{className:"sub-feature-grid",children:[E.jsxs("div",{className:"sub-feature-card",children:[E.jsx("div",{className:"sub-feature-icon",children:E.jsx(Ah,{size:18})}),E.jsx("h3",{children:"Dual 3-Pronged Attachment System"}),E.jsx("p",{children:"Both ends feature a symmetrical 3-pronged attachment interface engineered to lock both screwable and slide-able modular accessories. Swap phone clamps, lights, or coat hooks at either terminal without tools."}),E.jsxs("button",{type:"button",className:"text-action-btn",onClick:()=>s({preset:"iso",componentId:"upper-3prong",explode:.6}),children:["Inspect 3-Prong Hubs in 3D ",E.jsx(eo,{size:13})]})]}),E.jsxs("div",{className:"sub-feature-card",children:[E.jsx("div",{className:"sub-feature-icon",children:E.jsx(T_,{size:18})}),E.jsx("h3",{children:"Multi-Surface Mounting Anywhere"}),E.jsx("p",{children:"Operates on a folding tripod attachment system with vacuum suction cups ideal for metallic surfaces, laminated materials, and lacquered wood. For painted or rougher surfaces, every kit includes double-sided mounting tape and reusable putty so you are never stuck."}),E.jsxs("button",{type:"button",className:"text-action-btn",onClick:()=>s({preset:"tripod",componentId:"tripod-mounts",explode:.78}),children:["Inspect Suction & Rough-Surface Kit ",E.jsx(eo,{size:13})]})]})]}),E.jsxs("div",{className:"custom-designer-card",children:[E.jsxs("div",{className:"designer-left",children:[E.jsxs("div",{className:"designer-eyebrow",children:[E.jsx(O_,{size:14}),E.jsx("span",{children:"BESPOKE HARDWARE // CUSTOM SEGMENT STUDIO"})]}),E.jsx("h3",{children:"Design Your Own Custom Segments"}),E.jsx("p",{className:"designer-desc",children:"Configure custom bar lengths, per-wall attachment utilities, and anodized color styling via our dedicated custom segment configurator—ensuring your STAND evolves alongside every new project."}),E.jsxs("div",{className:"designer-controls",children:[E.jsxs("div",{className:"designer-field",children:[E.jsxs("div",{className:"designer-field-head",children:[E.jsx("label",{htmlFor:"custom-length",children:"Segment Length"}),E.jsxs("span",{className:"mono-val",children:[r," mm"]})]}),E.jsx("input",{id:"custom-length",type:"range",min:150,max:400,step:50,value:r,onChange:M=>a(Number(M.target.value)),className:"explode-range full"})]}),E.jsxs("div",{className:"designer-field",children:[E.jsx("span",{className:"designer-label",children:"Finish Styling"}),E.jsx("div",{className:"finish-pills",children:Object.keys(m).map(M=>E.jsxs("button",{type:"button",className:`finish-pill ${l===M?"active":""}`,onClick:()=>u(M),children:[E.jsx("span",{className:"finish-swatch",style:{backgroundColor:m[M].fill}}),E.jsx("span",{children:m[M].name})]},M))})]}),E.jsx("div",{className:"designer-sides-grid",children:[0,1,2,3].map(M=>E.jsxs("label",{className:"designer-select-wrap",children:[E.jsxs("span",{children:["WALL ",M+1]}),E.jsx("select",{value:d[M],onChange:w=>x(M,w.target.value),children:v.map(w=>E.jsx("option",{value:w,children:w},w))})]},M))})]})]}),E.jsxs("div",{className:"designer-preview",children:[E.jsxs("div",{className:"panel-micro-header",children:[E.jsx("span",{children:"LIVE SEGMENT BLUEPRINT"}),E.jsx("span",{children:y})]}),E.jsxs("svg",{viewBox:"0 0 300 220",className:"designer-svg","aria-hidden":"true",children:[E.jsx("rect",{x:150-r/400*95,y:"72",width:r/400*190,height:"58",rx:"3",fill:m[l].fill,fillOpacity:l==="matte-obsidian"?.9:.16,stroke:"#ffffff",strokeWidth:"1.5"}),E.jsx("rect",{x:150-r/400*95-10,y:"78",width:"10",height:"46",fill:"none",stroke:"rgba(255,255,255,0.65)"}),E.jsx("rect",{x:150+r/400*95,y:"78",width:"10",height:"46",fill:"none",stroke:"rgba(255,255,255,0.65)"}),E.jsx("line",{x1:150-r/400*95,y1:"152",x2:150+r/400*95,y2:"152",stroke:"rgba(255,255,255,0.45)"}),E.jsxs("text",{x:"150",y:"170",textAnchor:"middle",fill:"#ffffff",fontSize:"11",fontFamily:"JetBrains Mono",children:["LENGTH: ",r," mm · 48×48 mm"]}),E.jsx("text",{x:"150",y:"196",textAnchor:"middle",fill:"#9ea3ae",fontSize:"9",fontFamily:"JetBrains Mono",children:d.join(" / ")})]}),E.jsxs("div",{className:"designer-summary-footer",children:[E.jsxs("span",{children:["SPEC ID: ",y]}),E.jsx("span",{children:"3-PRONG INTERLOCK READY"})]})]})]})]})})},Xw=()=>{const[s,e]=rt.useState("diy"),t=Qu.find(a=>a.id===s)??Qu[0],r=a=>a==="diy"?E.jsx(R_,{size:15}):a==="mobile"?E.jsx(M_,{size:15}):E.jsx(E_,{size:15});return E.jsx("section",{id:"scenarios",className:"dossier-section",children:E.jsxs("div",{className:"dossier-container",children:[E.jsxs("div",{className:"section-header",children:[E.jsx("span",{className:"section-code",children:"SECTION 03 // FIELD APPLICATIONS"}),E.jsx("h2",{className:"section-title",children:"Built for Every Scenario and Lifestyle"}),E.jsx("p",{className:"section-lead",children:"From holding up lighting or propping up a bed frame while you drive screws in, to serving as a coat hanger, wall support, or hands-free phone stand—The STAND handles every environment with ease."})]}),E.jsx("div",{className:"scenario-tabs",role:"tablist","aria-label":"User scenarios",children:Qu.map(a=>E.jsxs("button",{type:"button",role:"tab","aria-selected":s===a.id,className:`scenario-tab ${s===a.id?"active":""}`,onClick:()=>e(a.id),children:[r(a.id),E.jsx("span",{children:a.tabLabel})]},a.id))}),E.jsxs("div",{className:"scenario-stage",children:[E.jsxs("div",{className:"scenario-intro",children:[E.jsx("span",{className:"scenario-audience",children:t.audience}),E.jsx("h3",{className:"scenario-headline",children:t.headline}),E.jsx("p",{className:"scenario-summary",children:t.summary}),E.jsxs("div",{className:"scenario-rec",children:[E.jsx("span",{className:"rec-label",children:"RECOMMENDED LOADOUT"}),E.jsx("span",{className:"rec-value",children:t.recommendedConfig})]})]}),E.jsx("div",{className:"scenario-cases",children:t.useCases.map((a,l)=>E.jsxs("div",{className:"scenario-case-card",children:[E.jsxs("span",{className:"case-index",children:["0",l+1]}),E.jsx("h4",{children:a.title}),E.jsx("p",{children:a.detail})]},a.title))})]})]})})},Yw=({onLaunchStandPlusIn3D:s})=>{const[e,t]=rt.useState(!1);return E.jsx("section",{id:"stand-plus",className:"dossier-section stand-plus-band",children:E.jsx("div",{className:"dossier-container",children:E.jsxs("div",{className:"stand-plus-grid",children:[E.jsxs("div",{className:"stand-plus-copy",children:[E.jsxs("div",{className:"plus-eyebrow",children:[E.jsx(ua,{size:14}),E.jsx("span",{children:"NEXT-GENERATION MPTM EDITION // $149.99 MSRP"})]}),E.jsx("h2",{className:"plus-title",children:"Experience the Pinnacle of Adaptability: STAND+"}),E.jsxs("p",{className:"plus-lead",children:["Engineered for innovators and early adopters looking for cutting-edge hardware. Crafted from"," ",E.jsx("strong",{children:"liquid-solid state transitional MPTM metals"}),", the STAND+ can be sculpted into any imaginable form while in its liquid state and solidified rigid at the touch of a button."]}),E.jsxs("div",{className:"plus-power-notice",children:[E.jsx(Fd,{size:16}),E.jsxs("div",{children:[E.jsx("strong",{children:"Electrical Power Requirement"}),E.jsx("p",{children:"While STAND+ requires access to electricity via its magnetic induction power base to drive liquid-solid phase transitions, it delivers unprecedented on-demand shape molding tailored to your exact desires."})]})]}),E.jsx("div",{className:"plus-actions",children:E.jsxs("button",{type:"button",className:"btn-primary-mono",onClick:()=>s(e),children:[E.jsx("span",{children:"Experience STAND+ in 3D Lab"}),E.jsx(eo,{size:15})]})})]}),E.jsxs("div",{className:"plus-state-comparator",children:[E.jsxs("div",{className:"panel-micro-header",children:[E.jsx("span",{children:"MPTM PHASE-STATE SIMULATOR"}),E.jsx("span",{children:e?"SOLIDIFIED LOCK":"LIQUID SCULPTING"})]}),E.jsxs("div",{className:"plus-state-buttons",children:[E.jsxs("button",{type:"button",className:`plus-state-btn ${e?"":"active"}`,onClick:()=>t(!1),children:[E.jsx(ua,{size:14}),E.jsx("span",{children:"Liquid Forming State"})]}),E.jsxs("button",{type:"button",className:`plus-state-btn ${e?"active":""}`,onClick:()=>t(!0),children:[E.jsx(Fd,{size:14}),E.jsx("span",{children:"Solidified Button Lock"})]})]}),E.jsxs("div",{className:"plus-visual-frame",children:[E.jsxs("svg",{viewBox:"0 0 320 200",className:"plus-svg","aria-hidden":"true",children:[E.jsx("rect",{x:"100",y:"164",width:"120",height:"16",rx:"4",fill:"none",stroke:"#ffffff",strokeWidth:"1.5"}),E.jsx("line",{x1:"120",y1:"164",x2:"200",y2:"164",stroke:"#ffffff",strokeWidth:e?2.5:1.4,strokeOpacity:e?1:.45}),E.jsx("path",{d:e?"M 160 164 L 160 118 L 122 82 L 178 44 L 160 24":"M 160 164 C 160 120, 108 110, 126 74 C 142 42, 198 56, 174 24",fill:"none",stroke:"#ffffff",strokeWidth:"10",strokeLinecap:"round",strokeLinejoin:"round"}),!e&&E.jsx("path",{d:"M 160 164 C 160 120, 108 110, 126 74 C 142 42, 198 56, 174 24",fill:"none",stroke:"rgba(255,255,255,0.35)",strokeWidth:"18",strokeLinecap:"round"})]}),E.jsx("div",{className:"plus-state-caption",children:e?E.jsxs("p",{children:[E.jsx("strong",{children:"SOLID STATE ACTIVE:"})," Molecular MPTM matrix locks instantaneously into a high-rigidity load-bearing support frame."]}):E.jsxs("p",{children:[E.jsx("strong",{children:"LIQUID STATE ACTIVE:"})," Pliable MPTM alloy flows seamlessly to wrap custom mounts, irregular tools, or awkward angles before locking."]})})]})]})]})})})},qw=({activeKit:s,onPreviewKitIn3D:e})=>{const[t,r]=rt.useState(null),[a,l]=rt.useState(!1),[u,d]=rt.useState(!1),f=p=>{r(p),d(!1)};return E.jsxs("section",{id:"kits",className:"dossier-section alt-surface",children:[E.jsxs("div",{className:"dossier-container",children:[E.jsxs("div",{className:"section-header centered",children:[E.jsx("span",{className:"section-code",children:"SECTION 05 // CONFIGURATIONS & PRICING"}),E.jsx("h2",{className:"section-title",children:"Choose Your Kit"}),E.jsx("p",{className:"section-lead",children:"Start with the essential modular Base Kit, unlock every attachment and vacuum surface with the Pro Kit, or step into liquid-solid MPTM adaptability with STAND+."})]}),E.jsx("div",{className:"kits-grid",children:B_.map(p=>{const m=s===p.id,v=p.id==="pro";return E.jsxs("article",{className:`kit-card ${v?"featured":""} ${m?"previewing":""}`,children:[E.jsxs("div",{className:"kit-card-top",children:[E.jsx("span",{className:"kit-code",children:p.code}),p.badge&&E.jsx("span",{className:"kit-badge",children:p.badge})]}),E.jsx("h3",{className:"kit-name",children:p.name}),E.jsxs("div",{className:"kit-price-row",children:[E.jsx("span",{className:"kit-price",children:p.price}),E.jsx("span",{className:"kit-msrp",children:p.msrpLabel})]}),E.jsx("p",{className:"kit-tagline",children:p.tagline}),E.jsx("ul",{className:"kit-includes",children:p.includes.map(x=>E.jsxs("li",{children:[E.jsx(Zu,{size:14,className:"kit-check"}),E.jsx("span",{children:x})]},x))}),E.jsx("p",{className:"kit-surface-note",children:p.surfaceNote}),E.jsxs("div",{className:"kit-actions",children:[E.jsxs("button",{type:"button",className:"btn-secondary-mono",onClick:()=>e(p),children:[E.jsx(C_,{size:14}),E.jsx("span",{children:"Preview in 3D"})]}),E.jsxs("button",{type:"button",className:"btn-primary-mono",onClick:()=>f(p),children:[E.jsx("span",{children:p.ctaLabel}),E.jsx(eo,{size:14})]})]})]},p.id)})})]}),t&&E.jsx("div",{className:"kit-modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"kit-modal-title",onClick:()=>r(null),children:E.jsxs("div",{className:"kit-modal",onClick:p=>p.stopPropagation(),children:[E.jsxs("div",{className:"kit-modal-header",children:[E.jsxs("div",{children:[E.jsxs("span",{className:"section-code",children:["OFFICIAL CONFIGURATION SUMMARY // ",t.code]}),E.jsxs("h3",{id:"kit-modal-title",children:[t.name," — ",t.price," ",t.msrpLabel]})]}),E.jsx("button",{type:"button",className:"cam-icon-btn",onClick:()=>r(null),"aria-label":"Close configuration dialog",children:E.jsx(Bg,{size:16})})]}),E.jsx("p",{className:"kit-modal-desc",children:t.tagline}),E.jsxs("div",{className:"kit-modal-list",children:[E.jsx("span",{className:"callout-block-label",children:"INCLUDED HARDWARE"}),E.jsx("ul",{children:t.includes.map(p=>E.jsxs("li",{children:[E.jsx(Zu,{size:13}),E.jsx("span",{children:p})]},p))})]}),E.jsxs("label",{className:"custom-addon-toggle",children:[E.jsx("input",{type:"checkbox",checked:a,onChange:p=>l(p.target.checked)}),E.jsx("span",{children:"Include link to Custom Segment Studio order manifest after confirmation"})]}),u?E.jsxs("div",{className:"kit-confirmed-box",children:[E.jsx(Zu,{size:16}),E.jsxs("div",{children:[E.jsxs("strong",{children:["Specification Locked: ",t.name]}),E.jsxs("p",{children:["Configuration prepared (",t.price," ",t.msrpLabel,").",a?" Custom segment manifest flag attached.":" Ready for standard retail fulfillment."]})]})]}):E.jsxs("div",{className:"kit-modal-footer",children:[E.jsx("button",{type:"button",className:"btn-secondary-mono",onClick:()=>{e(t),r(null)},children:"Inspect Kit in 3D First"}),E.jsxs("button",{type:"button",className:"btn-primary-mono",onClick:()=>d(!0),children:["Confirm ",t.name," Spec"]})]})]})})]})},$w=({onNavigateSection:s})=>E.jsx("footer",{className:"site-footer",children:E.jsxs("div",{className:"dossier-container footer-inner",children:[E.jsxs("div",{className:"footer-brand",children:[E.jsx("div",{className:"brand-name",children:"THE STAND"}),E.jsx("p",{className:"footer-tagline",children:"Always There to Support You When You Need It Most. Multi-purpose modular hardware built to replace disposable convenience gadgets."})]}),E.jsxs("div",{className:"footer-links",children:[E.jsx("button",{type:"button",onClick:()=>s("viewport-3d"),children:"3D CAD Inspector"}),E.jsx("button",{type:"button",onClick:()=>s("engineering"),children:"Engineering Specs"}),E.jsx("button",{type:"button",onClick:()=>s("modularity"),children:"4-Sided Bar & Custom Segments"}),E.jsx("button",{type:"button",onClick:()=>s("stand-plus"),children:"STAND+ MPTM Edition"}),E.jsx("button",{type:"button",onClick:()=>s("kits"),children:"Kits & Pricing"})]}),E.jsxs("div",{className:"footer-meta",children:[E.jsx("span",{children:"DOC // STAND-SPEC-REV4.0"}),E.jsx("span",{children:"ALLOY 6061-T6 + MPTM SERIES"})]})]})}),Kw=()=>{const[s,e]=rt.useState("stand"),[t,r]=rt.useState(0),[a,l]=rt.useState(0),[u,d]=rt.useState(4),[f,p]=rt.useState("clamp"),[m,v]=rt.useState("pro"),[x,y]=rt.useState(!1),[M,w]=rt.useState(null),[S,_]=rt.useState(null),L=rt.useCallback(B=>{const P=document.getElementById(B);P&&P.scrollIntoView({behavior:"smooth",block:"start"})},[]),N=rt.useCallback(B=>{e(B),w(null),l(0),r(0),B==="stand-plus"?v("stand-plus"):m==="stand-plus"&&v("pro"),_({preset:"iso",nonce:Date.now()})},[m]),C=rt.useCallback(B=>{v(B),e(B==="stand-plus"?"stand-plus":"stand")},[]),Z=rt.useCallback(B=>{e("stand"),m==="stand-plus"&&v("pro"),B.explode!==void 0&&r(B.explode),B.fold!==void 0&&l(B.fold),w(B.componentId??null),_({preset:B.preset,focusComponentId:B.componentId,nonce:Date.now()}),L("viewport-3d")},[m,L]),z=rt.useCallback(B=>{e("stand-plus"),v("stand-plus"),y(B),r(0),l(0),w(null),_({preset:"iso",nonce:Date.now()}),L("viewport-3d")},[L]),k=rt.useCallback(B=>{v(B.id),e(B.editionTarget),l(0),r(B.id==="base"?.55:0),w(null),_({preset:"iso",nonce:Date.now()}),L("viewport-3d")},[L]);return E.jsxs("div",{className:"app-shell",children:[E.jsx(k_,{edition:s,onEditionChange:N,onNavigateSection:L}),E.jsxs("main",{children:[E.jsx(Vw,{edition:s,onEditionChange:N,explode:t,onExplodeChange:r,fold:a,onFoldChange:l,sections:u,onSectionsChange:d,accessory:f,onAccessoryChange:p,kit:m,onKitChange:C,solidified:x,onSolidifiedChange:y,isolatedId:M,onIsolatedIdChange:w,presetRequest:S}),E.jsx(Ww,{onInspectIn3D:Z}),E.jsx(jw,{onInspectIn3D:Z}),E.jsx(Xw,{}),E.jsx(Yw,{onLaunchStandPlusIn3D:z}),E.jsx(qw,{activeKit:m,onPreviewKitIn3D:k})]}),E.jsx($w,{onNavigateSection:L})]})};__.createRoot(document.getElementById("root")).render(E.jsx(d_.StrictMode,{children:E.jsx(Kw,{})}));
