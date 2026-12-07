(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7619],{69:(e,t,r)=>{Promise.resolve().then(r.bind(r,98396))},34899:(e,t,r)=>{"use strict";r.d(t,{a:()=>i,f:()=>o});let i="/portfolio/lwuia-luxury-beauty.jpeg",o="/portfolio/valor-horology-brand.jpeg"},63177:(e,t,r)=>{"use strict";r.d(t,{D:()=>l});var a=r(12115);function l(e){let t=(0,a.useRef)(null);return{ref:t,loaded:!0}}},71466:(e,t,r)=>{"use strict";r.d(t,{VisibilityProvider:()=>n,c:()=>i});var a=r(95155),l=r(12115);let s=(0,l.createContext)(void 0),n=e=>{let{children:t}=e,[r,n]=(0,l.useState)(!0);return(0,a.jsx)(s.Provider,{value:{isVisible:r,setIsVisible:n},children:t})},i=()=>{let e=(0,l.useContext)(s);if(void 0===e)throw Error("useVisibility must be used within a VisibilityProvider");return e}},95619:(e,t,r)=>{"use strict";r.d(t,{A:()=>o});var a=r(95155),l=r(47605),s=r(44151),n=r(12115),i=r(65567);function o(e){let{children:t,className:r="",letterDuration:o=.5,letterDelay:c=.04,hoverInSpeed:d=1,hoverOutSpeed:u=1.2,ease:h="power2.out",startDirection:m="left",verticalDirection:g="down"}=e,x=(0,n.useRef)(null),p=(0,n.useRef)(null);return(0,n.useEffect)(()=>{if(!x.current)return;let e=x.current.querySelector(".top-text"),t=x.current.querySelector(".center-text"),r=x.current.querySelector(".bottom-text"),a={type:"chars,words",charsClass:"char",wordsClass:"word"},n=new s.A(e,a),f=new s.A(t,a),b=new s.A(r,a),v=e=>{e.words&&e.words.forEach((t,r)=>{r<e.words.length-1&&(t.style.marginRight="0.25em")})};v(n),v(f),v(b),(0,i.O)(x.current);let j=f.chars.length,y="up"===g?"-100%":"100%";l.Ay.set(n.chars,{y:y,opacity:0}),l.Ay.set(b.chars,{y:"up"===g?"100%":"-100%",opacity:0});let w=e=>"left"===m?e*c:"right"===m?(j-1-e)*c:Math.abs(e-(j-1)/2)*c,N=l.Ay.timeline({paused:!0});N.to(f.chars,{y:y,opacity:0,duration:o,ease:h,stagger:w}).to(b.chars,{y:"0%",opacity:1,duration:o,ease:h,stagger:w},"<"),p.current=N;let k=x.current,C=()=>N.timeScale(d).play(),S=()=>N.timeScale(u).reverse();return k.addEventListener("mouseenter",C),k.addEventListener("mouseleave",S),()=>{k.removeEventListener("mouseenter",C),k.removeEventListener("mouseleave",S),N.kill(),n.revert(),f.revert(),b.revert()}},[t,o,c,d,u,h,m,g]),(0,a.jsxs)("div",{ref:x,className:"relative inline-flex h-fit cursor-pointer items-center justify-center overflow-hidden p-1 uppercase leading-none ".concat(r," "),style:{whiteSpace:"pre"},children:[(0,a.jsx)("div",{className:"top-text pointer-events-none absolute inset-0 flex items-center justify-center",style:{whiteSpace:"pre"},children:t}),(0,a.jsx)("div",{className:"center-text absolute inset-0 flex items-center justify-center",style:{whiteSpace:"pre"},children:t}),(0,a.jsx)("div",{className:"bottom-text pointer-events-none absolute inset-0 flex items-center justify-center",style:{whiteSpace:"pre"},children:t}),(0,a.jsx)("span",{style:{whiteSpace:"pre",opacity:0},children:t})]})}},98396:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>ex});var a=r(95155),l=r(47605),s=r(71207),n=r(44151),i=r(83659),o=r(12115),c=r(52987),d=r(8803),m=r(22846),g=r(39957),x=r(33327),p=r(26497),f=r(8751),v=r(6191),y=r(64269);var T=r(62970),H=r(80680),M=r(71466),D=r(45480),I=r(68301),Z=r(21958),G=r(95619),er=r(56341),eo=r(3648),ec=r(16604),ed=r(53350),eu=r(60619),eh=r(71838);

let BT_PROJECTS=[{"id":1,"title":"LWUIA","slug":"lwuia","year":"2026","category":"Luxury Skincare & Beauty","type":"Brand Identity & Packaging","image":"/portfolio/lwuia-luxury-beauty.jpeg","gallery":["/portfolio/lwuia-luxury-beauty.jpeg"],"summary":"A complete luxury cosmetics identity pairing a symmetrical botanical-diamond emblem, Tantwinkle serif typography, #5C247C royal plum palette, and tactile packaging across fragrance, lipsticks, retail bags, and hang tags.","deliverables":["Logo Mark & Wordmark","Typography & Color System","3D Product Mockups","Retail Collateral"],"bgColor":"bg-[#240D35]","borderColor":"border-[#F3F0E8]/40","textColor":"text-[#F3F0E8]","buttonBg":"bg-[#C7FF3D]","buttonTextColor":"text-[#0A0A0A]"},{"id":2,"title":"VALOR","slug":"valor","year":"2026","category":"Luxury Timepieces","type":"Identity, OOH & UI","image":"/portfolio/valor-horology-brand.jpeg","gallery":["/portfolio/valor-horology-brand.jpeg"],"summary":"High-contrast obsidian, crimson, and ivory brand architecture for a bold timepiece line—spanning winged emblem design, outdoor billboard visuals, technical dial callouts, and mobile e-commerce UI.","deliverables":["Crest & Wordmark","Outdoor Billboard Key Visual","Product Spec Graphics","Mobile Storefront UI"],"bgColor":"bg-[#0A0A0A]","borderColor":"border-[#EF4444]","textColor":"text-[#F3F0E8]","buttonBg":"bg-[#EF4444]","buttonTextColor":"text-white"},{"id":3,"title":"DIAMONCRAFT","slug":"diamoncraft","year":"2026","category":"Fine Jewelry","type":"Social & Ad Creative Suite","image":"/portfolio/diamoncraft-jewelry-campaign.jpeg","gallery":["/portfolio/diamoncraft-jewelry-campaign.jpeg"],"summary":"An editorial emerald-and-mint social creative system engineered for fine diamond retailers—balancing luxury macro photography with clear 4C education and high-converting inquiry CTAs.","deliverables":["Social Grid System","Conversion Ad Banners","4C Infographic Cards","Brand Guidelines"],"bgColor":"bg-[#061C14]","borderColor":"border-[#34D399]","textColor":"text-[#ECFDF5]","buttonBg":"bg-[#34D399]","buttonTextColor":"text-[#061C14]"},{"id":4,"title":"GoPro Hero 13","slug":"gopro-hero-13","year":"2026","category":"Action Hardware","type":"Product Key Visuals","image":"/portfolio/gopro13-wild-expeditions.jpeg","gallery":["/portfolio/gopro13-wild-expeditions.jpeg","/portfolio/gopro13-media-mod.jpeg"],"summary":"Two dramatic expedition campaign posters for GoPro Hero 13 Black—blending rugged alpine photo manipulation, particle atmosphere, and crisp technical spec callouts.","deliverables":["Hero Launch Key Visual","Media Mod Feature Poster","Photo Compositing","Display Typography"],"bgColor":"bg-[#09202B]","borderColor":"border-[#38BDF8]","textColor":"text-[#F0F9FF]","buttonBg":"bg-[#38BDF8]","buttonTextColor":"text-[#09202B]"},{"id":5,"title":"Lay's Campaigns","slug":"lays-campaigns","year":"2026","category":"FMCG & Retail","type":"Commercial Key Visuals","image":"/portfolio/lays-taste-of-adventure.jpeg","gallery":["/portfolio/lays-taste-of-adventure.jpeg","/portfolio/lays-three-packs.jpeg"],"summary":"Bright, high-appetite commercial ad composites for Lay's—combining sunlit field storytelling for Honey Barbecue with a playful clothesline multi-pack visual built for retail recall.","deliverables":["Key Visual Compositing","Lighting & Retouching","Campaign Headlines","Print & Social Formats"],"bgColor":"bg-[#0E3358]","borderColor":"border-[#FACC15]","textColor":"text-[#FEF9C3]","buttonBg":"bg-[#FACC15]","buttonTextColor":"text-[#0A0A0A]"},{"id":6,"title":"CeraVe & Vaseline","slug":"skincare-campaigns","year":"2026","category":"Skincare Advertising","type":"Conceptual Print & Social","image":"/portfolio/cerave-miniature-world.jpeg","gallery":["/portfolio/cerave-miniature-world.jpeg","/portfolio/vaseline-game-over-dryness.jpeg"],"summary":"Idea-led skincare advertising: a surreal miniature crew restoring skin barrier hydration for CeraVe, paired with a clever minimalist tic-tac-toe dry-skin metaphor for Vaseline.","deliverables":["Art Direction","Surreal Photo Manipulation","Minimalist Copy Layout","Paid Social Assets"],"bgColor":"bg-[#0C3566]","borderColor":"border-[#F3F0E8]/40","textColor":"text-[#F3F0E8]","buttonBg":"bg-[#C7FF3D]","buttonTextColor":"text-[#0A0A0A]"},{"id":7,"title":"Black Shark & JBL","slug":"audio-gaming","year":"2026","category":"Gaming & Audio Tech","type":"E-Commerce Key Visuals","image":"/portfolio/black-shark-gaming-earbuds.jpeg","gallery":["/portfolio/black-shark-gaming-earbuds.jpeg","/portfolio/jbl-tune-510bt.jpeg"],"summary":"High-impact hardware product visuals—pairing desert motocross speed with neon-lit Black Shark gaming earbuds and an ultra-clean matte monochrome poster for JBL Tune 510BT.","deliverables":["Marketplace Hero Images","Spec Callout Design","Lighting & Reflection Retouch","Launch Posters"],"bgColor":"bg-[#17130E]","borderColor":"border-[#C7FF3D]","textColor":"text-[#F3F0E8]","buttonBg":"bg-[#C7FF3D]","buttonTextColor":"text-[#0A0A0A]"},{"id":8,"title":"Voices Unheard","slug":"voices-unheard","year":"2026","category":"Editorial & Print","type":"12-Poster Conceptual Series","image":"/portfolio/voices-unheard-poster-series.jpeg","gallery":["/portfolio/voices-unheard-poster-series.jpeg"],"summary":"A twelve-part minimalist social awareness poster collection proving how disciplined grid typography and sharp visual metaphors communicate complex truths in a single glance.","deliverables":["12 Conceptual Posters","Editorial Grid System","Photo Composite Art","Print-Ready Masters"],"bgColor":"bg-[#121212]","borderColor":"border-[#C7FF3D]","textColor":"text-[#F3F0E8]","buttonBg":"bg-[#C7FF3D]","buttonTextColor":"text-[#0A0A0A]"}];
let BT_REEL=[{"title":"LWUIA","subtitle":"Luxury Skincare Brand Identity & Packaging","tag":"01 / BRANDING","image":"/portfolio/lwuia-luxury-beauty.jpeg","slug":"lwuia"},{"title":"VALOR","subtitle":"Timepiece Identity, OOH & Mobile Storefront","tag":"02 / IDENTITY","image":"/portfolio/valor-horology-brand.jpeg","slug":"valor"},{"title":"DIAMONCRAFT","subtitle":"Fine Jewelry Editorial Social Campaign","tag":"03 / CAMPAIGN","image":"/portfolio/diamoncraft-jewelry-campaign.jpeg","slug":"diamoncraft"},{"title":"GOPRO HERO 13","subtitle":"Expedition Action Camera Key Visuals","tag":"04 / KEY VISUAL","image":"/portfolio/gopro13-wild-expeditions.jpeg","slug":"gopro-hero-13"},{"title":"CERAVE","subtitle":"Surreal Miniature Commercial Manipulation","tag":"05 / AD CONCEPT","image":"/portfolio/cerave-miniature-world.jpeg","slug":"skincare-campaigns"},{"title":"LAY'S","subtitle":"Commercial FMCG Outdoor & Print Visuals","tag":"06 / COMMERCIAL","image":"/portfolio/lays-taste-of-adventure.jpeg","slug":"lays-campaigns"}];
let BT_VISUALS=[{"name":"LWUIA — Luxury Beauty Identity","imgSrc":"/portfolio/lwuia-luxury-beauty.jpeg","slug":"lwuia"},{"name":"VALOR — Bold Horology Campaign","imgSrc":"/portfolio/valor-horology-brand.jpeg","slug":"valor"},{"name":"DIAMONCRAFT — Fine Jewelry Suite","imgSrc":"/portfolio/diamoncraft-jewelry-campaign.jpeg","slug":"diamoncraft"},{"name":"Voices Unheard — 12 Poster Series","imgSrc":"/portfolio/voices-unheard-poster-series.jpeg","slug":"voices-unheard"},{"name":"Lay's — Taste of Adventure","imgSrc":"/portfolio/lays-taste-of-adventure.jpeg","slug":"lays-campaigns"},{"name":"Lay's — Three Packs, One Mood","imgSrc":"/portfolio/lays-three-packs.jpeg","slug":"lays-campaigns"},{"name":"Black Shark — Gaming Earbuds","imgSrc":"/portfolio/black-shark-gaming-earbuds.jpeg","slug":"audio-gaming"},{"name":"GoPro 13 — Wild Expeditions","imgSrc":"/portfolio/gopro13-wild-expeditions.jpeg","slug":"gopro-hero-13"},{"name":"GoPro 13 — Media Mod Spec","imgSrc":"/portfolio/gopro13-media-mod.jpeg","slug":"gopro-hero-13"},{"name":"JBL Tune 510BT — Audio Poster","imgSrc":"/portfolio/jbl-tune-510bt.jpeg","slug":"audio-gaming"},{"name":"CeraVe — Miniature World Ad","imgSrc":"/portfolio/cerave-miniature-world.jpeg","slug":"skincare-campaigns"},{"name":"Vaseline — Game Over, Dryness","imgSrc":"/portfolio/vaseline-game-over-dryness.jpeg","slug":"skincare-campaigns"}];

let z=e=>{let{children:t,href:r,className:l,ariaLabel:s}=e;return(0,a.jsxs)("a",{href:r,"aria-label":s,className:(0,y.cn)("group relative flex items-center",l,"before:pointer-events-none before:absolute before:left-0 before:w-full before:bg-white before:content-['']","before:scale-x-0 before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]","before:origin-left md:before:bottom-0","px-2 before:h-[2em] before:scale-x-0 before:mix-blend-difference hover:before:scale-x-100"),children:[t,(0,a.jsx)("svg",{className:"-z-1 ml-[0.6em] mt-[0em] size-[0.55em] -translate-x-1 rotate-45 opacity-0 transition-all duration-300 [motion-reduce:transition-none] group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none",fill:"none",viewBox:"0 0 10 10",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:(0,a.jsx)("path",{d:"M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"})})]})};

let CaseModal=e=>{
  let{project:t,onClose:r}=e;
  let[idx,setIdx]=(0,o.useState)(0);
  (0,o.useEffect)(()=>{setIdx(0);let k=ev=>{"Escape"===ev.key&&r()};window.addEventListener("keydown",k);return()=>window.removeEventListener("keydown",k)},[t,r]);
  if(!t)return null;
  let imgs=t.gallery&&t.gallery.length?t.gallery:[t.image];
  return(0,a.jsxs)("div",{className:"fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8",children:[
    (0,a.jsx)("div",{className:"absolute inset-0 bg-[#0A0A0A]/85 backdrop-blur-md",onClick:r}),
    (0,a.jsxs)("div",{className:"relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#F3F0E8]/15 bg-[#0A0A0A] text-[#F3F0E8] shadow-2xl lg:flex-row",children:[
      (0,a.jsxs)("div",{className:"relative flex w-full flex-col justify-between bg-[#141414] lg:w-[62%]",children:[
        (0,a.jsx)("div",{className:"relative aspect-[4/3] w-full overflow-hidden lg:h-full lg:aspect-auto",children:
          (0,a.jsx)("img",{src:imgs[idx],alt:t.title,className:"h-full w-full object-contain bg-[#0A0A0A]"})
        }),
        imgs.length>1&&(0,a.jsx)("div",{className:"flex items-center justify-center gap-2 border-t border-white/10 bg-[#0A0A0A]/90 px-4 py-3",children:
          imgs.map((src,i)=>(0,a.jsx)("button",{type:"button",onClick:()=>setIdx(i),className:(0,y.cn)("cursor-pointer rounded-full border px-3 py-1 text-xs uppercase tracking-wider transition-all",i===idx?"border-[#C7FF3D] bg-[#C7FF3D] text-[#0A0A0A] font-medium":"border-white/20 text-white/70 hover:border-white"),children:"Visual 0"+(i+1)},i))
        })
      ]}),
      (0,a.jsxs)("div",{className:"flex w-full flex-col justify-between overflow-y-auto p-6 md:p-8 lg:w-[38%]",children:[
        (0,a.jsxs)("div",{className:"space-y-6",children:[
          (0,a.jsxs)("div",{className:"flex items-center justify-between",children:[
            (0,a.jsx)("span",{className:"rounded-full border border-[#C7FF3D]/40 bg-[#C7FF3D]/10 px-3 py-1 text-xs uppercase tracking-widest text-[#C7FF3D]",children:t.category}),
            (0,a.jsx)("button",{type:"button",onClick:r,"aria-label":"Close case study",className:"flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/80 hover:border-[#C7FF3D] hover:text-[#C7FF3D]",children:(0,a.jsx)(v.A,{className:"size-4 rotate-45"})})
          ]}),
          (0,a.jsxs)("div",{children:[
            (0,a.jsx)("p",{className:"text-xs uppercase tracking-widest text-[#A7A9AC]",children:t.year+" • "+t.type}),
            (0,a.jsx)("h2",{className:"mt-2 text-3xl font-medium tracking-tight md:text-4xl",children:t.title})
          ]}),
          (0,a.jsx)("p",{className:"text-sm leading-relaxed text-[#A7A9AC] md:text-base",children:t.summary}),
          (0,a.jsxs)("div",{children:[
            (0,a.jsx)("p",{className:"mb-2 text-xs uppercase tracking-widest text-white/60",children:"Deliverables"}),
            (0,a.jsx)("div",{className:"flex flex-wrap gap-2",children:(t.deliverables||[]).map(d=>(0,a.jsx)("span",{className:"rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-[#F3F0E8]",children:d},d))})
          ]})
        ]}),
        (0,a.jsxs)("div",{className:"mt-8 flex flex-col gap-3 border-t border-white/10 pt-6",children:[
          (0,a.jsxs)("a",{href:"/contact?project="+encodeURIComponent(t.title),className:"flex w-full items-center justify-center gap-2 rounded-lg bg-[#C7FF3D] px-5 py-3.5 text-sm font-medium text-[#0A0A0A] transition-opacity hover:opacity-90",children:["Book a Similar Project",(0,a.jsx)(c.A,{className:"size-4"})]}),
          (0,a.jsx)("a",{href:"/work",className:"flex w-full items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm text-[#F3F0E8] hover:border-white",children:"Explore Full Portfolio"})
        ]})
      ]})
    ]})
  ]});
};

let B=e=>{
  let{className:t,onSelectProject:onSel}=e,
  r=(0,o.useRef)(null),
  [slide,setSlide]=(0,o.useState)(0);
  (0,o.useEffect)(()=>{let id=setInterval(()=>setSlide(s=>(s+1)%BT_REEL.length),3800);return()=>clearInterval(id)},[]);
  (0,g.L)(()=>{let e=r.current;e&&l.os.fromTo(e,{scale:1,x:0,y:0},{x:0,y:"42vh",scale:.3,force3D:!0,scrollTrigger:{trigger:e,start:"top top",end:"bottom top",scrub:1}})},[]);
  let u={mass:.1},h=(0,x.z)(0,u),m=(0,x.z)(0,u),fOpacity=(0,x.z)(0,u);
  let active=BT_REEL[slide];
  let openActive=()=>{let found=BT_PROJECTS.find(p=>p.slug===active.slug);if(found&&onSel)onSel(found)};

  return(0,a.jsxs)("section",{className:(0,y.cn)("w-full",t),children:[
    (0,a.jsx)("div",{className:"relative z-30 hidden w-full px-4 lg:block lg:px-8",children:
      (0,a.jsxs)("div",{
        ref:r,
        style:{transformOrigin:"bottom left",willChange:"transform"},
        onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect();h.set(e.clientX-t.left+14),m.set(e.clientY-t.top+14),fOpacity.set(1)},
        onMouseLeave:()=>fOpacity.set(0),
        className:"relative flex h-[86vh] w-full flex-col justify-between overflow-hidden rounded-2xl border border-foreground/15 bg-[#0A0A0A] text-[#F3F0E8] shadow-2xl",
        children:[
          (0,a.jsx)(f.P.div,{style:{x:h,y:m,opacity:fOpacity},className:"pointer-events-none absolute left-0 top-0 z-30 flex items-center gap-2 rounded-full bg-[#C7FF3D] px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-[#0A0A0A] shadow-lg","aria-hidden":!0,children:"Inspect Case Study"}),
          (0,a.jsx)("div",{className:"absolute inset-0 cursor-pointer",onClick:openActive,children:
            BT_REEL.map((s,idx)=>(0,a.jsx)("img",{src:s.image,alt:s.title,className:(0,y.cn)("absolute inset-0 h-full w-full object-cover transition-all duration-700",idx===slide?"opacity-85 scale-100":"opacity-0 scale-105")},s.title))
          }),
          (0,a.jsx)("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-[#0A0A0A]/75"}),
          (0,a.jsxs)("div",{className:"relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-4 text-xs uppercase tracking-widest",children:[
            (0,a.jsxs)("div",{className:"flex items-center gap-2.5",children:[
              (0,a.jsx)("span",{className:"size-2 rounded-full bg-[#C7FF3D] animate-pulse"}),
              (0,a.jsx)("span",{children:"Available for Q1/Q2 Client Commissions"})
            ]}),
            (0,a.jsx)("span",{className:"text-[#A7A9AC]",children:"Blank Theory — Ideas Begin Blank."})
          ]}),
          (0,a.jsxs)("div",{className:"relative z-10 flex flex-col gap-6 p-6 md:p-8",children:[
            (0,a.jsxs)("div",{className:"flex flex-col justify-between gap-4 md:flex-row md:items-end",children:[
              (0,a.jsxs)("div",{onClick:openActive,className:"cursor-pointer",children:[
                (0,a.jsx)("span",{className:"inline-block rounded-full border border-[#C7FF3D]/50 bg-[#C7FF3D]/15 px-3 py-1 text-xs font-medium tracking-widest text-[#C7FF3D]",children:active.tag}),
                (0,a.jsx)("h2",{className:"mt-3 text-5xl font-medium tracking-tight text-[#F3F0E8]",children:active.title}),
                (0,a.jsx)("p",{className:"mt-1 text-base text-[#A7A9AC]",children:active.subtitle})
              ]}),
              (0,a.jsxs)("div",{className:"flex items-center gap-3",children:[
                (0,a.jsx)("button",{type:"button",onClick:openActive,className:"cursor-pointer rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-[#F3F0E8] backdrop-blur-sm hover:border-[#C7FF3D] hover:text-[#C7FF3D]",children:"View Case Study"}),
                (0,a.jsxs)("a",{href:"/contact",className:"flex items-center gap-2 rounded-full bg-[#C7FF3D] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] hover:opacity-90",children:["Hire Blank Theory",(0,a.jsx)(c.A,{className:"size-4"})]})
              ]})
            ]}),
            (0,a.jsx)("div",{className:"grid grid-cols-6 gap-2 border-t border-white/15 pt-4",children:
              BT_REEL.map((s,idx)=>(0,a.jsxs)("button",{type:"button",onClick:()=>setSlide(idx),className:(0,y.cn)("cursor-pointer text-left transition-all",idx===slide?"opacity-100":"opacity-45 hover:opacity-80"),children:[
                (0,a.jsx)("div",{className:(0,y.cn)("mb-1.5 h-[2px] w-full",idx===slide?"bg-[#C7FF3D]":"bg-white/20")}),
                (0,a.jsx)("p",{className:"truncate text-xs font-medium tracking-wide",children:s.title})
              ]},s.title))
            })
          ]})
        ]
      })
    }),
    (0,a.jsx)("div",{className:"relative z-20 mb-5 block px-4 lg:hidden",children:
      (0,a.jsxs)("div",{className:"relative flex h-[62vh] w-full flex-col justify-between overflow-hidden rounded-2xl border border-foreground/15 bg-[#0A0A0A] text-[#F3F0E8]",children:[
        (0,a.jsx)("img",{src:active.image,alt:active.title,onClick:openActive,className:"absolute inset-0 h-full w-full object-cover opacity-80"}),
        (0,a.jsx)("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-[#0A0A0A]/65"}),
        (0,a.jsxs)("div",{className:"relative z-10 flex items-center justify-between px-4 py-3 text-[11px] uppercase tracking-wider",children:[
          (0,a.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,a.jsx)("span",{className:"size-2 rounded-full bg-[#C7FF3D]"}),"Open for Clients"]}),
          (0,a.jsx)("span",{className:"text-[#A7A9AC]",children:"Ideas Begin Blank."})
        ]}),
        (0,a.jsxs)("div",{className:"relative z-10 space-y-3 p-4",children:[
          (0,a.jsx)("span",{className:"text-xs font-medium tracking-widest text-[#C7FF3D]",children:active.tag}),
          (0,a.jsx)("h2",{className:"text-3xl font-medium tracking-tight",children:active.title}),
          (0,a.jsx)("p",{className:"text-xs text-[#A7A9AC]",children:active.subtitle}),
          (0,a.jsxs)("div",{className:"flex gap-2 pt-1",children:[
            (0,a.jsx)("button",{type:"button",onClick:openActive,className:"rounded-full border border-white/25 px-4 py-2 text-xs text-white",children:"Inspect"}),
            (0,a.jsx)("a",{href:"/contact",className:"rounded-full bg-[#C7FF3D] px-4 py-2 text-xs font-medium text-[#0A0A0A]",children:"Book a Project"})
          ]})
        ]})
      ]})
    }),
    (0,a.jsxs)("div",{className:"relative flex flex-col gap-8 px-4 pt-[60px] lg:px-8 lg:pt-[24vh]",children:[
      (0,a.jsx)("div",{className:"w-fit rounded-full opacity-60 lg:absolute lg:left-[26.2%] lg:mt-0",children:(0,a.jsx)(T.A,{children:(0,a.jsx)("span",{children:"[ ! ] Graphic design built to win clients, not just compliments"})})}),
      (0,a.jsx)(T.A,{children:(0,a.jsxs)("div",{id:"showreel-text",className:"text-3xl leading-[1.13] tracking-[-0.02em] lg:mt-[18vh] lg:-translate-y-[55px] lg:text-6xl",children:[(0,a.jsx)("div",{className:"inline-block lg:w-[25%]"}),"Great design isn't decoration—it's your sharpest commercial asset. From distinctive brand identities and shelf-commanding packaging to scroll-stopping ad visuals, Blank Theory crafts work that makes clients trust you, remember you, and buy."]})}),
      (0,a.jsxs)("div",{className:"w-full",children:[
        (0,a.jsx)("div",{className:"bg-foreground/10 my-8 h-[2px] w-full lg:mt-5"}),
        (0,a.jsxs)("div",{className:"flex w-full flex-col justify-between gap-6 md:flex-row lg:text-lg",children:[
          (0,a.jsxs)("p",{className:"mt-4 min-w-[180px] font-normal opacity-60",children:["Blank is potential. ",(0,a.jsx)("br",{className:"block lg:hidden"}),"Theory is purpose."]}),
          (0,a.jsxs)("div",{className:"mt-4 max-w-[460px] space-y-4 font-normal",children:[
            (0,a.jsx)("p",{className:"opacity-70",children:"Whether you're launching a new brand or scaling an established product line, you get senior graphic design execution focused on authority, clarity, and conversion."}),
            (0,a.jsxs)("div",{className:"flex flex-wrap items-center gap-6 pt-2",children:[
              (0,a.jsx)(z,{href:"/contact",ariaLabel:"Book a discovery call with Blank Theory",className:"fc group flex w-fit cursor-pointer items-center justify-center gap-2 pb-1 text-center text-lg font-medium",children:"Book a Project"}),
              (0,a.jsx)(z,{href:"/work",ariaLabel:"Explore Blank Theory portfolio",className:"fc group flex w-fit cursor-pointer items-center justify-center gap-2 pb-1 text-center text-lg opacity-75",children:"View All Work"})
            ]})
          ]})
        ]})
      ]})
    ]})
  ]});
};

let V=e=>{
  let{className:t}=e,r=(0,o.useRef)(null),{isVisible:s}=(0,M.c)();
  return(0,g.L)(()=>{
    !s&&r.current&&(l.Ay.set(r.current.querySelectorAll(".svg-anim-path"),{y:"-60%",opacity:0}),l.Ay.to(r.current.querySelectorAll(".svg-anim-path"),{y:"0%",opacity:1,duration:.55,delay:.05,ease:"power2.out",stagger:.03}))
  },[s]),
  (0,a.jsx)("div",{ref:r,className:(0,y.cn)("fc text-foreground relative",t),children:
    (0,a.jsx)("svg",{width:"100%",height:"100%",viewBox:"0 0 681 154",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:["M144,120L142,122L113,123L113,125L86,152L30,152L28,123L3,122L0,120L0,32L30,30L30,28L32,28L35,25L35,23L49,10L49,8L52,7L52,5L59,0L115,1L116,30L143,31L144,33L144,60L118,61L115,63L116,90L142,91L144,93Z M31,31L29,34L29,58L32,61L113,61L113,31Z M31,92L29,95L30,121L113,121L115,119L114,92Z","M156,51L167,52L167,95L189,95L189,106L161,106L161,101L156,100Z","M206,51L238,51L238,106L227,106L227,95L206,95L206,106L194,106L194,63L200,62L200,57L205,57Z M211,62L211,68L207,67L205,69L205,84L227,84L227,62Z","M248,51L281,51L281,57L287,57L287,62L292,62L292,106L281,106L281,67L276,68L275,62L259,62L259,106L248,106Z","M302,51L313,51L313,73L329,73L329,68L335,67L335,51L346,51L346,73L341,73L341,78L335,79L335,84L313,84L313,106L302,106Z M335,84L341,84L342,90L346,89L346,106L335,106Z","M377,51L421,52L421,62L404,63L404,106L393,106L393,62L377,62Z","M427,2L597,2L597,51L624,51L624,56L630,57L630,84L624,85L626,90L630,89L630,106L619,106L619,90L597,90L597,154L427,154Z M440,14L439,73L460,73L460,51L471,51L471,106L460,106L460,84L439,84L439,142L585,142L585,14Z M486,51L525,52L525,62L492,62L491,71L492,73L519,73L519,84L492,84L492,95L525,95L525,106L486,106L486,101L481,101L480,58L486,57Z M538,51L571,51L571,57L577,57L577,100L571,101L571,106L538,106L538,101L532,100L532,58L538,57Z M544,62L544,95L565,95L565,62Z M598,62L597,79L619,79L619,62Z","M637,51L648,52L648,73L670,73L670,51L681,52L681,78L675,79L675,84L664,84L665,106L653,106L653,84L642,84L642,79L637,79Z"].map((d,idx)=>(0,a.jsx)("path",{className:"svg-anim-path",fillRule:"evenodd",d:d,fill:"currentColor"},idx))})
  })
};

let F=e=>(0,a.jsxs)("div",{className:"w-full pt-5",children:[(0,a.jsx)(_,{}),(0,a.jsx)(V,{className:"mt-16 w-full px-4 lg:px-8"}),(0,a.jsx)(W,{}),(0,a.jsx)(B,{onSelectProject:e.onSelectProject})]}),
_=()=>(0,a.jsxs)("header",{className:"hidden w-full justify-between gap-10 px-4 text-sm lg:flex lg:px-8",children:[
  (0,a.jsxs)("div",{className:"gap-12 lg:gap-28 flex w-full items-start",children:[
    (0,a.jsx)("a",{href:"/","aria-label":"Blank Theory home",children:(0,a.jsx)(I.Logo,{})}),
    (0,a.jsxs)("div",{className:"flex flex-col",children:[
      (0,a.jsx)("p",{className:"font-medium",children:"Graphic Design Studio"}),
      (0,a.jsx)("p",{className:"opacity-55",children:"Ideas Begin Blank."})
    ]})
  ]}),
  (0,a.jsxs)("div",{className:"flex w-full justify-between items-start",children:[
    (0,a.jsxs)("div",{className:"flex flex-col",children:[
      (0,a.jsx)("a",{href:"/work",children:(0,a.jsx)(D.A,{children:"Work"})}),
      (0,a.jsx)("a",{href:"/services",children:(0,a.jsx)(D.A,{children:"Services"})}),
      (0,a.jsx)("a",{href:"/about",children:(0,a.jsx)(D.A,{children:"About"})})
    ]}),
    (0,a.jsxs)("div",{className:"flex flex-col",children:[
      (0,a.jsx)("a",{href:m.CQ.links.instagram,target:"_blank",rel:"noopener noreferrer",children:(0,a.jsx)(D.A,{children:"Instagram"})}),
      (0,a.jsx)("a",{href:m.CQ.links.behance,target:"_blank",rel:"noopener noreferrer",children:(0,a.jsx)(D.A,{children:"Behance"})})
    ]}),
    (0,a.jsx)("a",{href:"/contact",className:"fc h-fit cursor-pointer",children:(0,a.jsxs)(H.A,{direction:"up",fillColor:"fill-primary",textHoverColor:"text-[#0A0A0A]",duration:900,className:"text-background h-fit px-5 py-1.5",children:["Start a Project",(0,a.jsx)(c.A,{className:"size-4"})]})})
  ]})
]}),
W=()=>(0,a.jsxs)("div",{className:"relative mt-16 flex w-full items-center justify-between gap-2 px-4 pb-5 lg:mt-28 lg:px-8",children:[
  (0,a.jsxs)("div",{className:"fc gap-6 lg:gap-12",children:[
    (0,a.jsx)(T.A,{animateOnScroll:!1,delay:.3,children:(0,a.jsxs)("p",{className:"w-fit text-[13px] leading-[1.2] lg:text-lg",children:["Brand Identity, Packaging,",(0,a.jsx)("br",{}),"Commercial Key Visuals"]})}),
    (0,a.jsx)(T.A,{animateOnScroll:!1,delay:.4,children:(0,a.jsxs)("p",{className:"text-[13px] leading-[1.2] lg:text-lg",children:["Graphic design crafted to ",(0,a.jsx)("br",{}),"win trust and clients."]})})
  ]}),
  (0,a.jsx)("div",{children:(0,a.jsx)(d.A,{className:"size-4 lg:size-6"})})
]});

function q(){
  let e=(0,o.useRef)(null),t=(0,o.useRef)(null),r=(0,o.useRef)(void 0),s=(0,o.useRef)(0),n=(0,o.useRef)(0),i=(0,o.useRef)(0),
  row1=[
    {id:1,label:"LWUIA",sub:"Beauty Identity"},
    {id:2,label:"VALOR",sub:"Horology Brand"},
    {id:3,label:"DIAMONCRAFT",sub:"Jewelry Ads"},
    {id:4,label:"GOPRO 13",sub:"Product Visuals"},
    {id:5,label:"LAY'S",sub:"Commercial Ads"},
    {id:6,label:"CERAVE",sub:"Concept Campaign"}
  ],
  row2=[
    {id:7,label:"BLACK SHARK",sub:"Gaming Hardware"},
    {id:8,label:"JBL AUDIO",sub:"Product Poster"},
    {id:9,label:"VASELINE",sub:"Minimalist Print"},
    {id:10,label:"BRAND IDENTITY",sub:"Logo & Systems"},
    {id:11,label:"PACKAGING",sub:"Shelf Authority"},
    {id:12,label:"AD CREATIVES",sub:"High Conversion"}
  ],
  h=[...row1,...row1],m=[...row2,...row2],
  g=(0,o.useCallback)(a=>{
    if(!e.current||!t.current){r.current=requestAnimationFrame(g);return}
    s.current||(s.current=a);
    let o=(a-s.current)/1e3;s.current=a;
    let c=e.current.scrollWidth/2,d=t.current.scrollWidth/2;
    n.current-=45*o,n.current<=-c&&(n.current=0),l.os.set(e.current,{x:n.current});
    i.current+=45*o,i.current>=0&&(i.current=-d),l.os.set(t.current,{x:i.current});
    r.current=requestAnimationFrame(g);
  },[]);
  return(0,o.useEffect)(()=>{
    if(e.current&&t.current)return n.current=0,i.current=-(t.current.scrollWidth/2),l.os.set(e.current,{x:n.current}),l.os.set(t.current,{x:i.current}),r.current=requestAnimationFrame(g),()=>{r.current&&cancelAnimationFrame(r.current)}
  },[g]),
  (0,a.jsxs)("div",{className:"bg-transparent relative overflow-hidden",children:[
    (0,a.jsx)("div",{className:"overflow-hidden",children:(0,a.jsx)("div",{ref:e,className:"flex w-max gap-1.5",children:h.map((e,t)=>(0,a.jsx)(U,{item:e},"r1-".concat(e.id,"-").concat(t)))})}),
    (0,a.jsx)("div",{className:"overflow-hidden mt-1.5",children:(0,a.jsx)("div",{ref:t,className:"flex w-max gap-1.5",children:m.map((e,t)=>(0,a.jsx)(U,{item:e},"r2-".concat(e.id,"-").concat(t)))})}),
    (0,a.jsxs)("div",{className:"pointer-events-none absolute inset-0",children:[
      (0,a.jsx)("div",{className:"absolute left-0 h-full w-[10vw] bg-[linear-gradient(to_right,theme(colors.background)_0%,theme(colors.background)_15%,transparent_100%)]"}),
      (0,a.jsx)("div",{className:"absolute right-0 h-full w-[10vw] bg-[linear-gradient(to_left,theme(colors.background)_0%,theme(colors.background)_15%,transparent_100%)]"})
    ]})
  ]})
}

function U(e){
  let{item:t}=e;
  return(0,a.jsx)("div",{className:"logo-box border border-border bg-foreground/5 h-20 md:h-32 flex w-[calc(50vw-1rem)] flex-shrink-0 items-center justify-center rounded-sm md:w-[calc(25vw-1.5rem)] px-4",children:
    (0,a.jsxs)("div",{className:"flex flex-col items-center justify-center text-center gap-1",children:[
      (0,a.jsxs)("div",{className:"flex items-center gap-2",children:[
        (0,a.jsx)("span",{className:"size-2 rounded-full bg-[#C7FF3D] border border-foreground/20"}),
        (0,a.jsx)("span",{className:"text-sm md:text-xl font-medium tracking-tight uppercase text-foreground",children:t.label})
      ]}),
      (0,a.jsx)("span",{className:"text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground",children:t.sub})
    ]})
  })
}

let K=e=>{
  let{onSelectProject:onSel}=e;
  let r=(0,o.useRef)(null),t=(0,o.useRef)(null);
  return(0,g.L)(()=>{
    let e=r.current,a=t.current;
    if(!e||!a)return;
    let s=()=>Math.max(0,a.scrollWidth-window.innerWidth),
    n=l.os.to(a,{x:()=>-s(),ease:"none",scrollTrigger:{trigger:e,pin:!0,scrub:.5,end:()=>"+="+s(),invalidateOnRefresh:!0,anticipatePin:1}}),
    o=l.os.utils.toArray("img",a).map(e=>l.os.fromTo(e,{scale:.94,yPercent:12},{scale:1,yPercent:0,ease:"power4.out",scrollTrigger:{trigger:e,containerAnimation:n,start:"left 100%",end:"left 20%",scrub:.2}})),
    c=function(e){if(!e)return()=>void 0;let t=()=>i.u.refresh();return window.addEventListener("load",t),e.querySelectorAll("img").forEach(e=>{e.complete||e.addEventListener("load",t,{once:!0})}),()=>window.removeEventListener("load",t)}(a);
    return()=>{var e;c(),o.forEach(e=>{var t;null==(t=e.scrollTrigger)||t.kill(),e.kill()}),null==(e=n.scrollTrigger)||e.kill(),n.kill()}
  },{scope:r}),
  (0,a.jsx)("section",{ref:r,className:"relative hidden w-screen lg:block",children:
    (0,a.jsxs)("div",{ref:t,className:"container relative hidden w-max flex-nowrap gap-4 px-8 lg:flex",children:[
      (0,a.jsxs)("div",{className:"panel flex h-screen min-w-[24vw] flex-col justify-between py-12 pr-8",children:[
        (0,a.jsx)("p",{className:"text-xs uppercase tracking-widest text-muted-foreground",children:"[01] Selected Portfolio"}),
        (0,a.jsxs)("div",{className:"space-y-4",children:[
          (0,a.jsx)("h2",{className:"text-6xl font-medium tracking-tight leading-none",children:"Client-Ready Work"}),
          (0,a.jsx)("p",{className:"text-base text-muted-foreground max-w-xs",children:"Click any project to inspect deliverables, visuals, and book a similar engagement."})
        ]}),
        (0,a.jsx)("span",{className:"text-xs uppercase tracking-widest opacity-50",children:"Scroll to explore →"})
      ]}),
      BT_PROJECTS.map(e=>(0,a.jsx)("div",{className:"panel flex h-screen w-[76vw] max-w-[1120px] shrink-0 items-center justify-center py-6 text-white",children:
        (0,a.jsx)("div",{role:"button",tabIndex:0,onClick:()=>onSel&&onSel(e),onKeyDown:ev=>{("Enter"===ev.key||" "===ev.key)&&(ev.preventDefault(),onSel&&onSel(e))},className:"h-full w-full cursor-pointer",children:
          (0,a.jsxs)("div",{className:(0,y.cn)("flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10",e.bgColor),children:[
            (0,a.jsx)("div",{className:"h-full w-full overflow-hidden bg-black/20",children:
              (0,a.jsx)("img",{src:e.image,className:"pointer-events-none h-full w-full object-cover",alt:e.title,loading:"eager",decoding:"async"})
            }),
            (0,a.jsxs)("div",{className:(0,y.cn)("w-full p-6",e.textColor),children:[
              (0,a.jsxs)("div",{className:"flex w-full items-center justify-between text-xs tracking-wider uppercase",children:[
                (0,a.jsx)("span",{className:(0,y.cn)("border px-3 py-0.5 rounded-full",e.borderColor),children:e.year}),
                (0,a.jsx)("span",{children:e.category}),
                (0,a.jsx)("span",{children:e.type})
              ]}),
              (0,a.jsxs)("div",{className:"mt-4 flex items-center justify-between",children:[
                (0,a.jsx)("h1",{className:(0,y.cn)("text-5xl font-medium tracking-tight xl:text-7xl",e.textColor),children:(0,a.jsx)(G.A,{startDirection:"left",verticalDirection:"down",children:e.title})}),
                (0,a.jsx)("div",{className:"group cursor-pointer rounded-full border p-2.5",children:
                  (0,a.jsx)("span",{className:(0,y.cn)("flex size-11 items-center justify-center rounded-full",e.buttonBg),children:
                    (0,a.jsx)(c.A,{className:(0,y.cn)("size-6 -rotate-45 transition-transform ease-in-out group-hover:rotate-0 stroke-2",e.buttonTextColor)})
                  })
                })
              ]})
            ]})
          ]})
        })
      },e.id)),
      (0,a.jsxs)("div",{className:"panel w-[85vw] shrink-0 flex flex-col justify-center px-10",children:[
        (0,a.jsx)("h2",{className:"text-8xl font-medium tracking-tight",children:"All 12 Works"}),
        (0,a.jsxs)("div",{className:"mt-8 max-w-4xl text-3xl leading-[1.12] tracking-[-0.03em] lg:text-5xl",children:[
          "Every visual is crafted to position your brand above the noise and turn attention into paying clients.",
          (0,a.jsx)("div",{className:"mt-10 flex flex-wrap gap-4",children:[
            (0,a.jsxs)("a",{href:"/work",className:"inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 text-xl font-medium text-background transition-transform hover:scale-[1.02]",children:["Browse Full Portfolio",(0,a.jsx)(c.A,{className:"size-5"})]}),
            (0,a.jsxs)("a",{href:"/contact",className:"inline-flex items-center gap-3 rounded-full bg-[#C7FF3D] px-8 py-4 text-xl font-medium text-[#0A0A0A] transition-transform hover:scale-[1.02]",children:["Start Your Project",(0,a.jsx)(c.A,{className:"size-5"})]})
          ]})
        ]})
      ]})
    ]})
  })
};

let Q=e=>{
  let{onSelectProject:onSel}=e;
  return(0,a.jsxs)("div",{className:"mt-[100px] flex flex-col lg:hidden",children:[
    (0,a.jsx)("section",{className:"relative flex flex-col gap-6 px-4",children:
      BT_PROJECTS.map(e=>(0,a.jsx)("div",{className:"sticky top-4 flex w-full items-center justify-between text-white",children:
        (0,a.jsxs)("div",{onClick:()=>onSel&&onSel(e),className:(0,y.cn)("flex h-[82dvh] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/10",e.bgColor),children:[
          (0,a.jsx)("div",{className:"h-full w-full overflow-hidden p-0",children:(0,a.jsx)("img",{src:e.image,className:"pointer-events-none h-full w-full object-cover",alt:e.title,loading:"lazy",decoding:"async"})}),
          (0,a.jsxs)("div",{className:(0,y.cn)("w-full px-4 py-4 pb-5 text-sm",e.textColor),children:[
            (0,a.jsxs)("div",{className:"flex w-full items-center justify-between text-xs uppercase",children:[
              (0,a.jsx)("span",{className:(0,y.cn)("border px-2 py-0.5 rounded-full",e.borderColor),children:e.year}),
              (0,a.jsx)("span",{children:e.type})
            ]}),
            (0,a.jsxs)("div",{className:"mt-4 flex items-center justify-between",children:[
              (0,a.jsx)("h1",{className:(0,y.cn)("text-4xl font-medium tracking-tight",e.textColor),children:e.title}),
              (0,a.jsx)("span",{className:"group size-11 rounded-full border p-1",children:(0,a.jsx)("span",{className:(0,y.cn)("flex size-full items-center justify-center rounded-full",e.buttonBg),children:(0,a.jsx)(c.A,{className:(0,y.cn)("size-5 -rotate-45 stroke-[1.75px]",e.buttonTextColor)})})})
            ]})
          ]})
        ]})
      },e.id))
    }),
    (0,a.jsxs)("a",{href:"/work","aria-label":"See all Blank Theory projects",className:"bg-primary mt-8 flex h-20 w-full items-center justify-center gap-3 text-xl font-medium text-[#0A0A0A]",children:["See All 12 Projects",(0,a.jsx)(c.A,{className:"size-5"})]})
  ]})
};

let J=[
  {id:1,title:(0,a.jsxs)("h3",{className:"py-2 text-2xl md:text-3xl tracking-tight font-medium",children:["Logo & ",(0,a.jsx)("br",{className:"hidden lg:block"}),"Identity Systems"]}),image:"/svg/s01.svg",description:"Distinctive marks, modular typography, and brand guidelines engineered to make your business look undeniable from day one."},
  {id:2,title:(0,a.jsx)("h3",{className:"py-2 text-2xl md:text-3xl tracking-tight font-medium",children:"Packaging & Retail Design"}),image:"/svg/s03.svg",description:"Shelf-commanding packaging, bottles, boxes, and 3D product mockups that elevate perceived value and justify premium pricing."},
  {id:3,title:(0,a.jsxs)("h3",{className:"py-2 text-2xl md:text-3xl tracking-tight font-medium",children:["Ad Visuals & ",(0,a.jsx)("br",{className:"hidden lg:block"}),"Photo Compositing"]}),image:"/svg/s02.svg",description:"Scroll-stopping commercial key visuals, product manipulations, and paid social creatives built to convert attention into revenue."},
  {id:5,title:(0,a.jsxs)("h3",{className:"py-2 text-2xl md:text-3xl tracking-tight font-medium",children:["Brand Collateral ",(0,a.jsx)("br",{}),"& Campaign Kits"]}),image:"/svg/s04.svg",description:"Posters, pitch decks, launch banners, and social templates keeping every client touchpoint sharp and cohesive."}
];

l.os.registerPlugin(i.u,s.M);
let $=e=>{
  let{className:t}=e,r=(0,o.useRef)(null),n=(0,o.useRef)(null),d=(0,o.useRef)(null),u=(0,o.useRef)(null);
  return(0,g.L)(()=>{
    let e=r.current,t=n.current,a=d.current,o=u.current;
    if(!e||!t||!a||!o)return;
    let c=e.querySelectorAll(".service-card"),
    h=i.u.create({trigger:t,start:"top top",end:"bottom bottom",pin:a,pinSpacing:!1,scrub:!0,anticipatePin:1,invalidateOnRefresh:!0});
    l.os.set(c,{yPercent:50,y:.5*window.innerHeight});
    let m=l.os.timeline({scrollTrigger:{trigger:e,start:"top top",end:"bottom bottom",scrub:.5,invalidateOnRefresh:!0}});
    return m.to(c,{yPercent:-50,y:-.5*window.innerHeight,duration:1,stagger:.12,ease:s.M.create("custom","M0,0 C0,0 0.098,0.613 0.5,0.5 0.899,0.386 1,1 1,1")},"step"),
    ()=>{var e;h.kill(),null==(e=m.scrollTrigger)||e.kill(),m.kill()}
  },{scope:r}),
  (0,a.jsxs)("section",{className:"",children:[
    (0,a.jsxs)("div",{ref:r,className:(0,y.cn)("relative -mt-[50vh] hidden lg:block",t),children:[
      (0,a.jsx)("div",{ref:u,className:"text-white"}),
      (0,a.jsx)("div",{ref:n,className:"h-[500vh]",children:
        (0,a.jsx)("div",{ref:d,className:"flex h-screen items-center justify-center gap-4",children:
          J.map(e=>(0,a.jsxs)("a",{href:"/services",className:"service-card bg-muted/40 hover:border-foreground border-foreground/15 group flex h-[410px] w-full flex-col justify-between overflow-hidden rounded-3xl border p-6 backdrop-blur-[6px]",children:[
            (0,a.jsx)("div",{className:"w-fit rounded-2xl bg-[#0A0A0A] p-3.5 border border-white/10",children:(0,a.jsx)("img",{src:e.image,alt:"",className:"h-12 w-12 pointer-events-none object-contain"})}),
            (0,a.jsxs)("div",{className:"z-10 mt-8 w-full",children:[e.title,(0,a.jsx)("p",{className:"text-sm opacity-70 leading-relaxed",children:e.description})]})
          ]},e.id))
        })
      })
    ]}),
    (0,a.jsxs)("div",{className:"block lg:hidden",children:[
      (0,a.jsx)("div",{className:"grid grid-cols-1 items-center justify-center gap-4 md:grid-cols-2",children:
        J.map((e,t)=>(0,a.jsxs)("a",{href:"/services",className:"bg-muted/20 border-foreground/15 group flex flex-col justify-between overflow-hidden rounded-3xl border p-5",children:[
          (0,a.jsx)("div",{className:"w-fit rounded-2xl bg-[#0A0A0A] p-3 border border-white/10",children:(0,a.jsx)("img",{src:e.image,alt:"",className:"h-10 w-10 pointer-events-none object-contain"})}),
          (0,a.jsxs)("div",{className:"z-10 mb-2 mt-8 w-full",children:[e.title,(0,a.jsx)("p",{className:"text-sm opacity-70",children:e.description})]})
        ]},t))
      }),
      (0,a.jsx)("div",{className:"flex h-20 w-full items-center justify-center mt-4",children:(0,a.jsxs)("a",{href:"/services","aria-label":"See Blank Theory services",className:"fc bg-foreground text-background h-fit w-full cursor-pointer gap-2 rounded-xl px-4 py-3 text-lg",children:["View Service Packages",(0,a.jsx)(c.A,{className:"size-4"})]})})
    ]})
  ]})
};

let ee=()=>(0,a.jsxs)("div",{children:[(0,a.jsx)(et,{}),(0,a.jsx)($,{})]}),
et=()=>(0,a.jsxs)("div",{className:"relative z-20 mb-6 flex w-full items-center justify-between",children:[
  (0,a.jsxs)("div",{children:[
    (0,a.jsxs)("h1",{className:"font-helvetica text-foreground justify-center text-5xl font-medium leading-[1] tracking-tight md:text-6xl lg:text-9xl",children:[
      (0,a.jsx)("span",{className:"inline-block overflow-hidden",children:(0,a.jsx)(f.P.span,{initial:{y:"100%"},whileInView:{y:"0%"},className:"inline-block",transition:{duration:.5,ease:[.165,.84,.44,1]},children:"Services"})}),
      (0,a.jsx)("span",{className:"block overflow-hidden",children:(0,a.jsx)(f.P.span,{initial:{y:"100%"},whileInView:{y:"-8%"},className:"inline-block",transition:{duration:.5,ease:[.165,.84,.44,1]},children:"Built for ROI"})})
    ]}),
    (0,a.jsxs)("a",{href:"/services","aria-label":"Explore graphic design packages",className:"group mt-[48px] hidden max-w-md pb-2 lg:block",children:[
      (0,a.jsx)(f.P.div,{initial:{width:0},whileInView:{width:"100%"},transition:{duration:1,ease:[.165,.84,.44,1]},className:"bg-foreground/20 mb-2 h-[1px] w-full"}),
      (0,a.jsxs)("div",{className:"flex items-center justify-between",children:[
        (0,a.jsx)("p",{className:"text-lg font-medium",children:"Explore Packages & Process"}),
        (0,a.jsx)(c.A,{className:"transition-transform duration-300 group-hover:-rotate-45"})
      ]})
    ]})
  ]}),
  (0,a.jsxs)("div",{className:"hidden gap-10 text-lg lg:flex",children:[
    (0,a.jsx)("p",{children:"[04] Capabilities:"}),
    (0,a.jsxs)("ul",{children:[
      (0,a.jsx)("li",{className:"opacity-60",children:"Brand Identity"}),
      (0,a.jsx)("li",{className:"opacity-60",children:"Packaging Design"}),
      (0,a.jsx)("li",{className:"opacity-60",children:"Ad Key Visuals"}),
      (0,a.jsx)("li",{className:"opacity-60",children:"Poster & Print"})
    ]})
  ]})
]});

l.Ay.registerPlugin(i.u);
let ea=e=>{
  let{onSelectProject:onSel}=e;
  var activeItem;
  let[t,r]=(0,o.useState)([]),[l,s]=(0,o.useState)(0),[n,c]=(0,o.useState)(!1),d=(0,o.useRef)(null),u=(0,o.useRef)(null),h=(0,o.useRef)([]),[m]=(0,er.A)("/sfx/tick.wav",{volume:.4,interrupt:!0});
  (0,g.L)(()=>{
    if(!d.current||0===t.length)return;
    let e=-1,r=i.u.create({trigger:d.current,start:"top bottom",end:"bottom top",onUpdate:()=>{let t=h.current.filter(e=>null!==e);if(0===t.length)return;let r=.55*window.innerHeight,a=0,l=1/0;if(t.forEach((e,t)=>{let s=e.getBoundingClientRect(),n=Math.abs(s.top+s.height/2-r);n<l&&(l=n,a=t)}),a!==e&&(e=a,s(a),n))try{m()}catch(e){}}});
    return()=>r.kill()
  },{dependencies:[t.length,n]}),
  (0,o.useEffect)(()=>{r(BT_VISUALS.map((e,t)=>({...e,id:t})))},[]),
  (0,o.useEffect)(()=>{let e=()=>{c(!0),document.removeEventListener("click",e),document.removeEventListener("keydown",e),document.removeEventListener("touchstart",e)};return document.addEventListener("click",e),document.addEventListener("keydown",e),document.addEventListener("touchstart",e),()=>{document.removeEventListener("click",e),document.removeEventListener("keydown",e),document.removeEventListener("touchstart",e)}},[]);
  return(0,a.jsx)("div",{ref:d,children:(0,a.jsxs)("div",{className:"relative",children:[
    (0,a.jsx)("div",{className:"sticky top-0",children:(0,a.jsx)("div",{className:"pointer-events-none absolute left-0 top-0 z-10 h-screen w-full",style:{background:"linear-gradient(180deg, var(--background) 0%, rgba(0, 0, 0, 0) 50%, var(--background) 100%)"}})}),
    (0,a.jsx)("div",{className:"h-25 lg:h-50 sticky top-[35%]",children:(0,a.jsx)(f.P.div,{className:"lg:right-24 fc absolute right-2 top-8 rotate-6 shadow-2xl",children:(0,a.jsx)("img",{id:"no-transfrom",ref:u,src:null==(activeItem=t[l])?void 0:activeItem.imgSrc,className:"lg:h-72 h-36 w-36 rotate-6 rounded-xl border border-foreground/15 object-cover lg:w-60",alt:"Selected graphic design work"})})}),
    t.map((e,idx)=>(0,a.jsx)("div",{className:"archive-item z-5 w-full py-3 transition-opacity duration-300 ease-in-out lg:py-5",style:{opacity:idx===l?1:.45},ref:el=>{h.current[idx]=el},children:
      (0,a.jsx)("div",{className:"mx-auto w-full",children:(0,a.jsx)("div",{className:"fc",children:(0,a.jsx)("button",{type:"button",onClick:()=>{let p=BT_PROJECTS.find(x=>x.slug===e.slug);p&&onSel&&onSel(p)},className:"cursor-pointer text-center text-2xl tracking-[-0.03em] hover:underline md:text-4xl lg:text-5xl",children:e.name})})})
    },e.id))
  ]})})
},
el=e=>(0,a.jsxs)("div",{className:"space-y-0 lg:space-y-12",children:[(0,a.jsx)(es,{}),(0,a.jsx)(ea,{onSelectProject:e.onSelectProject})]}),
es=()=>(0,a.jsxs)("div",{className:"relative z-20 flex w-full items-center justify-between",children:[
  (0,a.jsxs)("div",{children:[
    (0,a.jsxs)("h1",{className:"font-helvetica text-foreground justify-center text-5xl font-medium leading-[0.9] tracking-tight md:text-6xl lg:text-9xl",children:[
      (0,a.jsx)("span",{className:"inline-block overflow-hidden leading-[1.1]",children:(0,a.jsx)(f.P.span,{initial:{y:"100%"},whileInView:{y:"0%"},className:"inline-block",transition:{duration:.5,ease:[.165,.84,.44,1]},children:"Selected"})}),
      (0,a.jsx)("br",{}),
      (0,a.jsx)("span",{className:"inline-block overflow-hidden",children:(0,a.jsx)(f.P.span,{initial:{y:"100%"},whileInView:{y:"0%"},className:"inline-block",transition:{duration:.5,ease:[.165,.84,.44,1]},children:"Visual Archive"})})
    ]}),
    (0,a.jsxs)("a",{href:"/work","aria-label":"View full graphic design archive",className:"group mt-[48px] hidden max-w-md pb-2 lg:block",children:[
      (0,a.jsx)(f.P.div,{initial:{width:0},whileInView:{width:"100%"},transition:{duration:1,ease:[.165,.84,.44,1]},className:"bg-foreground/20 mb-2 h-[1px] w-full"}),
      (0,a.jsxs)("div",{className:"flex items-center justify-between",children:[
        (0,a.jsx)("p",{className:"text-lg font-medium",children:"Browse All 12 Visuals"}),
        (0,a.jsx)(c.A,{className:"transition-transform duration-300 group-hover:-rotate-45"})
      ]})
    ]})
  ]}),
  (0,a.jsxs)("div",{className:"hidden gap-10 text-lg lg:flex",children:[
    (0,a.jsx)("p",{children:"[12] Works:"}),
    (0,a.jsxs)("ul",{children:[
      (0,a.jsx)("li",{className:"opacity-60",children:"LWUIA & VALOR"}),
      (0,a.jsx)("li",{className:"opacity-60",children:"DIAMONCRAFT"}),
      (0,a.jsx)("li",{className:"opacity-60",children:"GoPro & Lay's"}),
      (0,a.jsx)("li",{className:"opacity-60",children:"CeraVe & Audio"})
    ]})
  ]})
]});

l.os.registerPlugin(i.u);
let en=()=>{
  let e=(0,o.useRef)(null),t=(0,o.useRef)(null),r=(0,o.useRef)(null);
  return(0,g.L)(()=>{
    var a;let s,n=e.current,o=t.current,c=r.current;
    if(!n||!o||!c)return;
    let d=[],u=()=>{
      !function(e){let t=e.textContent||"";e.innerHTML=t.split("").map(e=>" "===e?"<span class='w-14 h-4'> </span>":'<span class="letter">'.concat(e,"</span>")).join("")}(c);
      let e=()=>Math.max(0,c.scrollWidth-window.innerWidth);
      s=l.os.to(c,{x:()=>-e(),ease:"none",scrollTrigger:{trigger:n,pin:o,scrub:.5,end:()=>"+="+e(),invalidateOnRefresh:!0,anticipatePin:1}}),
      c.querySelectorAll(".letter").forEach(e=>{let t=(Math.random()-.5)*120,r=(Math.random()-.5)*30;d.push(l.os.fromTo(e,{yPercent:t,rotation:r},{yPercent:0,rotation:0,ease:"power2.out",scrollTrigger:{trigger:e,containerAnimation:s,start:"left 100%",end:"left 15%",scrub:.5}}))}),
      i.u.refresh()
    };
    return(null==(a=document.fonts)?void 0:a.ready)?document.fonts.ready.then(u):u(),
    ()=>{var e;d.forEach(e=>{var t;null==(t=e.scrollTrigger)||t.kill(),e.kill()}),null==s||null==(e=s.scrollTrigger)||e.kill(),null==s||s.kill()}
  },{scope:e}),
  (0,a.jsx)("section",{ref:e,className:"overflow-hidden",children:
    (0,a.jsx)("div",{ref:t,className:"bg-foreground text-background relative flex h-screen w-full items-center",children:
      (0,a.jsx)("p",{ref:r,className:"flex w-max whitespace-nowrap px-[101vw] text-[25vw] leading-[0.9] tracking-tighter will-change-transform lg:text-[16vw]",children:"Ideas begin blank. Ready to stand out?"})
    })
  })
},
ei=()=>(0,a.jsx)("div",{className:"",children:(0,a.jsx)(en,{})});

function em(){let e=(0,eo._)(["inset( ","% 0px 0px 0px)"]);return em=function(){return e},e}
let eg=()=>{
  let{setIsVisible:e}=(0,M.c)(),[t,r]=(0,o.useState)(!0);
  (0,o.useEffect)(()=>{sessionStorage.getItem("blanktheory-preloader-shown")&&(e(!1),r(!1))},[e]);
  let l=(0,ed.d)(100),s=(0,eu.E)(em(),l);
  (0,o.useEffect)(()=>{if(!t)return;let e=(0,eh.i)(l,0,{duration:0.85,ease:"easeInOut"});return()=>e.stop()},[l,t]);
  let[n,i]=(0,o.useState)(0),[c,d]=(0,o.useState)(!1);
  return((0,o.useEffect)(()=>{
    if(!t)return;
    if(n>=100){d(!0),setTimeout(()=>{e(!1),sessionStorage.setItem("blanktheory-preloader-shown","true"),r(!1)},350);return}
    let id=setInterval(()=>{i(e=>e>=100?(clearInterval(id),100):e+10)},75);
    return()=>clearInterval(id)
  },[n,t,e]),t)?
  (0,a.jsxs)("div",{className:"text-foreground fc pointer-events-none fixed inset-0 z-[99] h-[100svh] w-screen",children:[
    (0,a.jsx)(f.P.div,{initial:{opacity:1},animate:{opacity:0},transition:{duration:.35,delay:1.05},className:"bg-background absolute inset-0"}),
    (0,a.jsxs)(f.P.div,{animate:{scale:28,opacity:0},transition:{duration:.45,ease:[.895,.03,.685,.22],delay:.9},className:"fc relative",style:{transformOrigin:"center center",height:180},children:[
      (0,a.jsx)(f.P.svg,{width:"168",height:"180",viewBox:"0 0 144 154",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:{clipPath:s},children:
        (0,a.jsx)("path",{fillRule:"evenodd",d:"M144,120L142,122L113,123L113,125L86,152L30,152L28,123L3,122L0,120L0,32L30,30L30,28L32,28L35,25L35,23L49,10L49,8L52,7L52,5L59,0L115,1L116,30L143,31L144,33L144,60L118,61L115,63L116,90L142,91L144,93Z M31,31L29,34L29,58L32,61L113,61L113,31Z M31,92L29,95L30,121L113,121L115,119L114,92Z",fill:"currentColor"})
      }),
      (0,a.jsx)("svg",{width:"168",height:"180",viewBox:"0 0 144 154",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"absolute inset-0 opacity-20",children:
        (0,a.jsx)("path",{fillRule:"evenodd",d:"M144,120L142,122L113,123L113,125L86,152L30,152L28,123L3,122L0,120L0,32L30,30L30,28L32,28L35,25L35,23L49,10L49,8L52,7L52,5L59,0L115,1L116,30L143,31L144,33L144,60L118,61L115,63L116,90L142,91L144,93Z M31,31L29,34L29,58L32,61L113,61L113,31Z M31,92L29,95L30,121L113,121L115,119L114,92Z",fill:"currentColor"})
      })
    ]}),
    (0,a.jsx)("div",{className:"absolute bottom-3 left-3 z-[99] md:bottom-0 md:left-2",children:
      (0,a.jsx)(p.N,{children:!c&&(0,a.jsx)(f.P.div,{initial:{opacity:0,translateX:-60},animate:{opacity:1,translateX:0},exit:{opacity:0,transition:{duration:.2}},transition:{duration:.3},children:(0,a.jsx)(ec.Ay,{className:"font-helvetica text-4xl tabular-nums tracking-tighter md:text-[100px]",value:n})})})
    })
  ]}):null
};

l.Ay.registerPlugin(s.M,i.u,n.A);
let ex=()=>{
  let{isVisible:e}=(0,M.c)();
  let[mounted,setMounted]=(0,o.useState)(!1);
  let[selectedProject,setSelectedProject]=(0,o.useState)(null);
  (0,o.useEffect)(()=>{setMounted(!0),window.scrollTo(0,0)},[]);
  (0,o.useEffect)(()=>{if(e||!mounted)return;let t=()=>i.u.refresh(!0);t();let r=window.setTimeout(t,150),a=window.setTimeout(t,700);return()=>{window.clearTimeout(r),window.clearTimeout(a)}},[e,mounted]);
  if(!mounted)return(0,a.jsx)("div",{className:"min-h-screen bg-background"});
  return(0,a.jsxs)("div",{className:"",children:[
    (0,a.jsx)(eg,{}),
    (0,a.jsx)(CaseModal,{project:selectedProject,onClose:()=>setSelectedProject(null)}),
    (0,a.jsx)(ep,{onSelectProject:setSelectedProject})
  ]})
},
ep=e=>(0,a.jsxs)("div",{className:"w-screen space-y-[60px] overflow-x-clip lg:space-y-[220px]",children:[
  (0,a.jsxs)("div",{className:"space-y-[120px] lg:space-y-[220px]",children:[
    (0,a.jsx)(F,{onSelectProject:e.onSelectProject}),
    (0,a.jsx)(q,{})
  ]}),
  (0,a.jsx)(K,{onSelectProject:e.onSelectProject}),
  (0,a.jsx)(Q,{onSelectProject:e.onSelectProject}),
  (0,a.jsxs)("div",{className:"space-y-[25vh] px-4 lg:space-y-0 lg:px-8",children:[
    (0,a.jsx)(ee,{}),
    (0,a.jsx)(el,{onSelectProject:e.onSelectProject})
  ]}),
  (0,a.jsx)(ei,{})
]})}},e=>{e.O(0,[5854,5592,4909,2619,7605,8751,5178,2302,3659,6604,5320,4430,8301,1098,8441,1255,7358],()=>e(e.s=69)),_N_E=e.O()}]);