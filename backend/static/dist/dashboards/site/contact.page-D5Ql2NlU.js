import{h as H,p as R,a as x}from"./htm.module-BUS7V0yW.js";(function(){const{h:C,render:S}=R,{useState:r,useEffect:I}=x,i=H.bind(C),P=new Date().getFullYear();function p(){return i`<a href="/" style=${{textDecoration:"none",display:"inline-block",verticalAlign:"middle"}}>
      <img src="/static/images/eneji-stats-branding.png" alt="EnejiStats" class="eneji-logo-img"/>
    </a>`}function j(){const[h,l]=r(!1);return i`<header class="site-header">
      <div class="header-stripe"/>
      <div class="header-inner">
        <${p}/>
        <nav class="nav-desktop">
          <a href="/">Home</a><a href="/about.html">About</a><a href="/livescore">Livescore</a>
          <a href="/leaderboard.html">Leaderboard</a>
          <a href="/competitions.html">Competitions & Trials</a>
          <a href="/pricing.html">Pricing</a>
          <a href="/contact.html" class="active">Contact</a>
          <a href="/register.html" class="btn-nav">Register / Sign In</a>
        </nav>
        <button class="hamburger" onClick=${()=>l(!0)}><span/><span/><span/></button>
      </div>
      <div class=${"mobile-nav"+(h?" open":"")}>
        <div class="mobile-nav-top"><${p}/><button class="close-btn" onClick=${()=>l(!1)}><i class="fas fa-times"/></button></div>
        <a href="/" onClick=${()=>l(!1)}>Home</a>
        <a href="/about.html" onClick=${()=>l(!1)}>About</a>
        <a href="/livescore" onClick=${()=>l(!1)}>Livescore</a>
        <a href="/leaderboard.html" onClick=${()=>l(!1)}>Leaderboard</a>
        <a href="/competitions.html" onClick=${()=>l(!1)}>Competitions & Trials</a>
        <a href="/pricing.html" onClick=${()=>l(!1)}>Pricing</a>
        <a href="/contact.html" class="active" onClick=${()=>l(!1)}>Contact</a>
        <a href="/register.html" style="color:var(--gold);font-weight:700" onClick=${()=>l(!1)}>Register / Sign In</a>
      </div>
    </header>`}function q(){return i`<footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-col">
          <${p}/>
          <p style="margin-top:0.75rem">Nigeria's trusted football data platform. Built in Nigeria. Designed for African football.</p>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li><li><a href="/about.html">About</a></li><li><a href="/livescore">Livescore</a></li>
            <li><a href="/pricing.html">Pricing</a></li><li><a href="/leaderboard.html">Leaderboard</a></li>
            <li><a href="/contact.html">Contact</a></li><li><a href="/register.html">Register</a></li>
          </ul>
        </div>
        <div class="footer-col"><h4>For Users</h4><ul>
          <li><a href="/browse.html">Player Stats</a></li><li><a href="/browse.html?type=clubs">Club Stats</a></li>
          <li><a href="/register.html?role=dco">Become a Data Scout</a></li>
          <li><a href="/register.html?role=scout">Become a Scout</a></li>
          <li><a href="/register.html?role=agent">Agent Programme</a></li>
        </ul></div>
        <div class="footer-col"><h4>Connect</h4><ul>
          <li><a href="mailto:enejistats@gmail.com"><i class="fas fa-envelope" style="width:16px"/> enejistats@gmail.com</a></li>
          <li><span style="color:var(--muted)"><i class="fas fa-location-dot" style="width:16px"/> Lagos, Nigeria</span></li>
        </ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${P} EnejiStats. All rights reserved.</span>
        <span><a href="/terms.html">Terms</a> · <a href="/privacy.html">Privacy</a> · <a href="/cookies.html">Cookies</a></span>
      </div>
    </footer>`}const A=["General Inquiry","Technical Support","Account Issue","Partnership / Listing","Data Dispute","Press Enquiry","Other"],D=[{q:"How do I create an account?",a:'Click "Register / Sign In" in the top navigation and complete the registration form for your role (Player, Club, Scout, or Agent).'},{q:"How do I request a match stats report?",a:'Log in to your dashboard, go to "Stat Requests", and submit the match details. A Data Collection Officer will be assigned within 24 hours.'},{q:"What happens if no DCO is assigned within 24 hours?",a:"Your tokens are automatically refunded if no Data Collection Officer is assigned within 24 hours or if the request is declined."},{q:"How are stats verified?",a:"All stats collected by our DCOs are reviewed and approved by a Supervisor before appearing on your profile. This ensures 100% accuracy."},{q:"Is my payment information secure?",a:"Yes. Payments are processed through configured third-party gateways, including Flutterwave and OPay Checkout. Provider-specific security and payment processing terms apply. We never store your card details."}];function F(){const[h,l]=r(!1),[s,u]=r({fullName:"",email:"",phone:"",subject:"",accountId:"",message:"",replyMethod:"Email",honeypot:""}),[v,g]=r(null),[t,b]=r({}),[y,$]=r(!1),[k,O]=r(null),[T,w]=r([]),[f,L]=r(null);I(()=>{const a=new URLSearchParams(window.location.search).get("subject");a&&u(n=>({...n,subject:a==="event-listing"?"Partnership / Listing":a}))},[]);const m=(e,a="info")=>{const n=Date.now();w(o=>[...o,{id:n,message:e,type:a}]),setTimeout(()=>w(o=>o.filter(d=>d.id!==n)),4e3)},M=()=>{const e={};return s.fullName.trim()||(e.fullName="Full name is required"),(!s.email.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email))&&(e.email="Valid email is required"),s.subject||(e.subject="Please select a subject"),s.message.trim()?s.message.length>2e3&&(e.message="Message must be under 2000 characters"):e.message="Message is required",b(e),Object.keys(e).length===0},c=e=>{const{name:a,value:n}=e.target;u(o=>({...o,[a]:n})),t[a]&&b(o=>{const d={...o};return delete d[a],d})},E=e=>{const a=e.target.files[0];if(a){if(a.size>5*1024*1024){m("File must be ≤ 5MB","error"),e.target.value="";return}if(!["image/png","image/jpeg","application/pdf"].includes(a.type)){m("Only PNG, JPG or PDF allowed","error"),e.target.value="";return}g(a)}},N=async e=>{if(e.preventDefault(),!(!M()||s.honeypot)){$(!0);try{const a=new FormData;Object.keys(s).forEach(d=>{d!=="honeypot"&&a.append(d,s[d])}),v&&a.append("attachment",v);const n=await fetch("/api/public/contact",{method:"POST",body:a}),o=await n.json();n.ok?(O(o.referenceId||Math.random().toString(36).substr(2,9).toUpperCase()),u({fullName:"",email:"",phone:"",subject:"",accountId:"",message:"",replyMethod:"Email",honeypot:""}),g(null),window.scrollTo({top:0,behavior:"smooth"})):m(o.message||"Something went wrong. Please try again.","error")}catch{m("Network error. Please check your connection.","error")}finally{$(!1)}}};return i`<div>
      <${j}/>
      <div class="toast-container">
        ${T.map(e=>i`<div key=${e.id} class=${"toast "+e.type}><i class=${"fas "+(e.type==="success"?"fa-check-circle":"fa-info-circle")}/> ${e.message}</div>`)}
      </div>

      <section class="hero">
        <h1><i class="fas fa-envelope-open-text"/> Get in Touch</h1>
        <p>We typically reply within 24 hours on business days.</p>
      </section>

      <main class="main-content">
        <div class="container contact-grid">
          <!-- FORM -->
          <div class="card">
            <div class="card-title"><i class="fas fa-paper-plane" style="color:var(--gold)"/> Send a Message</div>
            ${k?i`<div class="success-msg">
              <i class="fas fa-check-circle"/>
              <h3>Message Sent!</h3>
              <p>Your reference number is <strong>#${k}</strong>. We'll reply within 24 hours.</p>
            </div>`:null}
            <form onSubmit=${N} novalidate>
              <div class="form-row">
                <div class="form-group">
                  <label>Full Name *</label>
                  <input class=${"form-control"+(t.fullName?" error":"")} name="fullName" value=${s.fullName} onInput=${c} placeholder="Your full name"/>
                  ${t.fullName&&i`<div class="error-msg">${t.fullName}</div>`}
                </div>
                <div class="form-group">
                  <label>Email *</label>
                  <input class=${"form-control"+(t.email?" error":"")} type="email" name="email" value=${s.email} onInput=${c} placeholder="you@example.com"/>
                  ${t.email&&i`<div class="error-msg">${t.email}</div>`}
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Phone (Optional)</label>
                  <input class="form-control" type="tel" name="phone" value=${s.phone} onInput=${c} placeholder="+234 800 000 0000"/>
                </div>
                <div class="form-group">
                  <label>Account ID (Optional)</label>
                  <input class="form-control" name="accountId" value=${s.accountId} onInput=${c} placeholder="ES-00001 or CL-0001"/>
                </div>
              </div>
              <div class="form-group">
                <label>Subject *</label>
                <select class=${"form-control"+(t.subject?" error":"")} name="subject" value=${s.subject} onChange=${c}>
                  <option value="">Select a subject…</option>
                  ${A.map(e=>i`<option key=${e} value=${e}>${e}</option>`)}
                </select>
                ${t.subject&&i`<div class="error-msg">${t.subject}</div>`}
              </div>
              <div class="form-group">
                <label>Message *</label>
                <textarea class=${"form-control"+(t.message?" error":"")} name="message" rows="5" value=${s.message} onInput=${c} placeholder="Describe your issue or enquiry in detail…"></textarea>
                <div class="char-counter">${s.message.length}/2000</div>
                ${t.message&&i`<div class="error-msg">${t.message}</div>`}
              </div>
              <div class="form-group">
                <label>Preferred Reply Method</label>
                <div class="radio-group">
                  ${["Email","WhatsApp","Phone"].map(e=>i`<label key=${e} class="radio-item">
                    <input type="radio" name="replyMethod" value=${e} checked=${s.replyMethod===e} onChange=${c}/>
                    ${e}
                  </label>`)}
                </div>
              </div>
              <div class="form-group">
                <label>Attachment (Optional — PNG, JPG, PDF · max 5MB)</label>
                <input class="form-control" type="file" accept=".png,.jpg,.jpeg,.pdf" onChange=${E}/>
              </div>
              <!-- Honeypot -->
              <input name="honeypot" value=${s.honeypot} onInput=${c} style="display:none" tabIndex="-1" autoComplete="off"/>
              <button class="btn-submit" type="submit" disabled=${y}>
                ${y?i`<i class="fas fa-spinner fa-spin"/> Sending…`:"Send Message"}
              </button>
            </form>
          </div>

          <!-- INFO -->
          <div>
            <div class="card" style="margin-bottom:1.5rem">
              <div class="card-title"><i class="fas fa-circle-info" style="color:var(--gold)"/> Contact Info</div>
              <div class="info-item">
                <i class="fas fa-envelope"/>
                <div><div class="info-label">Email</div><div class="info-value"><a href="mailto:enejistats@gmail.com" style="color:var(--gold)">enejistats@gmail.com</a></div></div>
              </div>
              <div class="info-item">
                <i class="fas fa-location-dot"/>
                <div><div class="info-label">Location</div><div class="info-value">Lagos, Nigeria</div></div>
              </div>
              <div class="info-item">
                <i class="fas fa-clock"/>
                <div><div class="info-label">Business Hours</div><div class="info-value">Mon–Fri · 9am–6pm WAT</div></div>
              </div>
              <div class="info-item">
                <i class="fas fa-reply"/>
                <div><div class="info-label">Response Time</div><div class="info-value">Within 24 hours</div></div>
              </div>
              <div class="social-row">
                <a href="#" class="social-btn" aria-label="Twitter/X"><i class="fab fa-x-twitter"/></a>
                <a href="#" class="social-btn" aria-label="Facebook"><i class="fab fa-facebook-f"/></a>
                <a href="#" class="social-btn" aria-label="Instagram"><i class="fab fa-instagram"/></a>
                <a href="#" class="social-btn" aria-label="LinkedIn"><i class="fab fa-linkedin-in"/></a>
                <a href="#" class="social-btn" aria-label="YouTube"><i class="fab fa-youtube"/></a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- SUPPORT CATEGORIES -->
      <section class="support-section">
        <div class="container">
          <h2 class="section-title">How Can We Help?</h2>
          <p class="section-sub">Select a category to pre-fill your message subject</p>
          <div class="categories-grid">
            ${[{icon:"fa-life-ring",title:"General Support",desc:"Account help",sub:"General Inquiry"},{icon:"fa-bug",title:"Technical Issue",desc:"Bug or error",sub:"Technical Support"},{icon:"fa-user-lock",title:"Account Issue",desc:"Login or access",sub:"Account Issue"},{icon:"fa-handshake",title:"Partnership",desc:"List an event",sub:"Partnership / Listing"},{icon:"fa-file-circle-question",title:"Data Dispute",desc:"Incorrect stats",sub:"Data Dispute"},{icon:"fa-newspaper",title:"Press",desc:"Media enquiry",sub:"Press Enquiry"}].map(e=>i`<div key=${e.sub} class="cat-card" onClick=${()=>u(a=>({...a,subject:e.sub}))}>
              <i class=${"fas "+e.icon}/>
              <h4>${e.title}</h4>
              <p>${e.desc}</p>
            </div>`)}
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="faq-section">
        <div class="container">
          <h2 class="section-title">Frequently Asked Questions</h2>
          <div class="faq-list">
            ${D.map((e,a)=>i`<div key=${a} class="faq-item">
              <button class=${"faq-q"+(f===a?" open":"")} onClick=${()=>L(f===a?null:a)}>
                ${e.q}<i class=${"fas "+(f===a?"fa-chevron-up":"fa-chevron-down")}/>
              </button>
              <div class=${"faq-a"+(f===a?" open":"")}>
                ${e.a}
              </div>
            </div>`)}
          </div>
        </div>
      </section>

      <${q}/>
    </div>`}S(i`<${F}/>`,document.getElementById("app"))})();
