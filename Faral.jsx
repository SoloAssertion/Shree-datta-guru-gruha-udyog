import { useState, useEffect } from "react";

const PHONE = "918779082833";

const PRODUCTS = [
  { id:1,  cat:"faral",   en:"Chakli",              mr:"चकली",                  dEn:"Crispy homemade spiral snacks",        dMr:"घरगुती कुरकुरीत चकली",          price:200, unit:"250g", img:"https://images.unsplash.com/photo-1606491048802-8342506d6471?w=480&fit=crop&q=80" },
  { id:2,  cat:"faral",   en:"Karanji",             mr:"करंजी",                 dEn:"Sweet stuffed crispy pastry",          dMr:"खुसखुशीत गोड करंजी",            price:240, unit:"250g", img:"https://images.unsplash.com/photo-1624880357913-a8539238245b?w=480&fit=crop&q=80" },
  { id:3,  cat:"faral",   en:"Shankarpale",         mr:"शंकरपाळे",              dEn:"Sweet diamond-shaped biscuits",        dMr:"गोड शंकरपाळे",                   price:160, unit:"250g", img:"https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=480&fit=crop&q=80" },
  { id:4,  cat:"faral",   en:"Chivda",              mr:"चिवडा",                 dEn:"Spicy beaten rice snack mix",          dMr:"तिखट चिवडा",                     price:130, unit:"250g", img:"https://images.unsplash.com/photo-1598449125965-8a7d7e2b9ff5?w=480&fit=crop&q=80" },
  { id:5,  cat:"papad",   en:"Wheat Kurdaya",       mr:"गव्हाच्या कुरडया",      dEn:"Sun-dried wheat crispies",             dMr:"गव्हाच्या कुरडया",               price:100, unit:"100g", img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=480&fit=crop&q=80" },
  { id:6,  cat:"papad",   en:"Rice Papad",          mr:"तांदळाचे पापड",          dEn:"Thin crispy rice wafers",              dMr:"तांदळाचे पातळ पापड",             price:80,  unit:"100g", img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=480&fit=crop&q=80" },
  { id:7,  cat:"papad",   en:"Urad Papad",          mr:"उडीद पापड",             dEn:"Classic black gram wafers",            dMr:"उडीद पापड",                      price:90,  unit:"100g", img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=480&fit=crop&q=80" },
  { id:8,  cat:"papad",   en:"Matki Dadbive Papad", mr:"मटकीचे दाडबीवे पापड",  dEn:"Moth bean sun-dried papads",           dMr:"मटकीचे दाडबीवे पापड",           price:90,  unit:"100g", img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=480&fit=crop&q=80" },
  { id:9,  cat:"chutney", en:"Flaxseed Chutney",   mr:"जवस चटणी",              dEn:"Omega-rich roasted dry chutney",       dMr:"जवस चटणी",                       price:80,  unit:"100g", img:"https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=480&fit=crop&q=80" },
  { id:10, cat:"chutney", en:"Peanut Chutney",      mr:"शेंगदाणा चटणी",         dEn:"Classic roasted peanut chutney",       dMr:"शेंगदाणा चटणी",                  price:60,  unit:"100g", img:"https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=480&fit=crop&q=80" },
  { id:11, cat:"chutney", en:"Sesame Chutney",      mr:"तीळ चटणी",              dEn:"Nutty sesame dry chutney",             dMr:"तीळ चटणी",                       price:70,  unit:"100g", img:"https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=480&fit=crop&q=80" },
  { id:12, cat:"chutney", en:"Bitter Gourd Chutney",mr:"कारळे चटणी",            dEn:"Healthy bitter gourd dry chutney",     dMr:"कारळे चटणी",                     price:80,  unit:"100g", img:"https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=480&fit=crop&q=80" },
  { id:13, cat:"ladoo",   en:"Dryfruit Ladoo",      mr:"ड्रायफ्रूट लाडू",       dEn:"Premium mixed dry fruit sweet balls",  dMr:"ड्रायफ्रूट लाडू",               price:350, unit:"250g", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=480&fit=crop&q=80" },
  { id:14, cat:"ladoo",   en:"Peanut Ladoo",        mr:"शेंगदाणा लाडू",         dEn:"Traditional roasted peanut sweet balls",dMr:"शेंगदाणा लाडू",                price:150, unit:"250g", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=480&fit=crop&q=80" },
  { id:15, cat:"ladoo",   en:"Dates Ladoo",         mr:"खारीक लाडू",            dEn:"Natural date fruit sweet balls",       dMr:"खारीक लाडू",                     price:220, unit:"250g", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=480&fit=crop&q=80" },
  { id:16, cat:"other",   en:"Mix Sondge",          mr:"मिक्स सोंडगे",          dEn:"Mixed sun-dried vegetables",           dMr:"मिक्स सोंडगे",                   price:100, unit:"250g", img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=480&fit=crop&q=80" },
  { id:17, cat:"other",   en:"Potato Chips",        mr:"वटाटा चिप्स",           dEn:"Home-style crispy potato chips",       dMr:"घरगुती वटाटा चिप्स",            price:120, unit:"250g", img:"https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=480&fit=crop&q=80" },
];

const CATS = [
  { id:"all",     en:"All Products",    mr:"सर्व पदार्थ",     icon:"🛒" },
  { id:"faral",   en:"Diwali Faral",    mr:"दिवाळी फराळ",     icon:"🪔" },
  { id:"papad",   en:"Papad & Kurdaya", mr:"पापड व कुरडया",   icon:"🫓" },
  { id:"chutney", en:"Chutney",         mr:"चटणी",            icon:"🥣" },
  { id:"ladoo",   en:"Ladoo",           mr:"लाडू",            icon:"🍬" },
  { id:"other",   en:"Other Items",     mr:"इतर पदार्थ",      icon:"🍿" },
];

const T = {
  en: {
    blessing:"॥ Shree Ganeshaya Namah ॥", name:"Shree Datta Gruha Udyog",
    subtitle:"All types of homemade & delicious traditional items available!",
    shopNow:"Shop Now", products:"Our Products", addToCart:"Add to Cart",
    added:"Added ✓", cart:"Cart", emptyCart:"Your cart is empty",
    continueShopping:"Browse Products", total:"Total", checkout:"Proceed to Checkout",
    whatsapp:"📱 Order via WhatsApp", csv:"📊 Download Spreadsheet",
    nameLabel:"Your Name *", phoneLabel:"Phone Number *", addrLabel:"Delivery Address",
    placeOrder:"Send Order", specialService:"🚚 Home Delivery & Wholesale Rates Available",
    per:"per", orderSummary:"Order Summary", fillDetails:"Your Details",
    featuresTitle:"Why Choose Us?", contactUs:"Contact Us", note:"* = required field",
    switchLang:"मराठी", poweredBy:"Website by",
  },
  mr: {
    blessing:"॥ श्री गणेशाय नमः ॥", name:"श्री दत्त गृह उद्योग",
    subtitle:"सर्व प्रकारचे घरगुती व चविष्ट पदार्थ मिळतील!",
    shopNow:"खरेदी करा", products:"आमचे पदार्थ", addToCart:"कार्टमध्ये जोडा",
    added:"जोडले ✓", cart:"कार्ट", emptyCart:"कार्ट रिकामी आहे",
    continueShopping:"पदार्थ पहा", total:"एकूण", checkout:"ऑर्डर द्या",
    whatsapp:"📱 WhatsApp वर ऑर्डर द्या", csv:"📊 स्प्रेडशीट डाउनलोड करा",
    nameLabel:"तुमचे नाव *", phoneLabel:"फोन नंबर *", addrLabel:"डिलिव्हरी पत्ता",
    placeOrder:"ऑर्डर पाठवा", specialService:"🚚 होम डिलिव्हरी व घाऊक दर उपलब्ध",
    per:"प्रति", orderSummary:"ऑर्डर सारांश", fillDetails:"तुमचे तपशील",
    featuresTitle:"आम्ही का निवडायचे?", contactUs:"संपर्क", note:"* = आवश्यक",
    switchLang:"English", poweredBy:"वेबसाईट बनवली",
  },
};

const FEATURES = [
  { icon:"🏠", en:"100% Homemade", mr:"१००% घरगुती" },
  { icon:"🚚", en:"Home Delivery",  mr:"होम डिलिव्हरी" },
  { icon:"💰", en:"Wholesale Rates",mr:"घाऊक दर" },
  { icon:"📦", en:"Postal Delivery",mr:"पोस्ट डिलिव्हरी" },
  { icon:"✨", en:"Pure Ingredients",mr:"शुद्ध घटक" },
  { icon:"🙏", en:"Traditional Recipe",mr:"पारंपारिक कृती" },
];

const C = {
  primary:"#B84A0E", primaryDk:"#8C3508", gold:"#C9950C",
  goldLt:"#F5D680", cream:"#FDF8EE", cardBg:"#FFFCF3",
  dark:"#261404", text:"#3A2510", muted:"#7A5C45",
  border:"#E8D5A8", green:"#1A8C3C",
};

export default function App() {
  const [lang, setLang]           = useState("en");
  const [cart, setCart]           = useState({});
  const [cat, setCat]             = useState("all");
  const [cartOpen, setCartOpen]   = useState(false);
  const [coOpen, setCoOpen]       = useState(false);
  const [page, setPage]           = useState("home");
  const [form, setForm]           = useState({ name:"", phone:"", address:"" });
  const [addedId, setAddedId]     = useState(null);
  const [sent, setSent]           = useState(false);

  const t = T[lang];
  const isMr = lang === "mr";

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Yeseva+One&family=Noto+Sans+Devanagari:wght@400;600;700&family=Nunito:wght@400;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: #FDF8EE; font-family: 'Nunito', sans-serif; }
      .df { font-family: 'Yeseva One', serif; }
      .dev { font-family: 'Noto Sans Devanagari', 'Nunito', sans-serif; }
      ::-webkit-scrollbar { width: 5px; }
      ::-webkit-scrollbar-thumb { background: #B84A0E; border-radius: 4px; }
      @keyframes slideIn { from { transform: translateX(110%); } to { transform: translateX(0); } }
      @keyframes fadeUp  { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes pop     { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
      .slide { animation: slideIn 0.32s cubic-bezier(.22,.68,0,1.2); }
      .fade  { animation: fadeUp  0.4s ease both; }
      .card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
      .card:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(184,74,14,.16); }
      .btn  { transition: filter .2s, transform .18s; cursor: pointer; }
      .btn:hover  { filter: brightness(1.08); transform: translateY(-1px); }
      .btn:active { filter: brightness(.95); transform: translateY(0); }
      .overlay { position: fixed; inset: 0; background: rgba(38,20,4,.6); z-index: 40; backdrop-filter: blur(2px); }
      input, textarea { outline: none; transition: border-color .2s; }
      input:focus, textarea:focus { border-color: #B84A0E !important; }
      .notif { animation: pop .35s ease; }
      @media (max-width: 600px) {
        .hero-title { font-size: 36px !important; }
        .grid-cat { grid-template-columns: repeat(3,1fr) !important; }
        .grid-prod { grid-template-columns: repeat(2,1fr) !important; }
      }
    `;
    document.head.appendChild(style);
  }, []);

  /* ── Cart helpers ── */
  const items     = Object.entries(cart).map(([id, qty]) => ({ ...PRODUCTS.find(p => p.id === +id), qty })).filter(Boolean);
  const count     = Object.values(cart).reduce((s, q) => s + q, 0);
  const total     = items.reduce((s, i) => s + i.price * i.qty, 0);
  const filtered  = cat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);

  const add = (id) => {
    setCart(c => ({ ...c, [id]: (c[id]||0) + 1 }));
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1400);
  };
  const upd = (id, d) => {
    setCart(c => {
      const nq = (c[id]||0) + d;
      if (nq <= 0) { const { [id]:_, ...r } = c; return r; }
      return { ...c, [id]: nq };
    });
  };
  const del = (id) => setCart(c => { const { [id]:_, ...r } = c; return r; });

  /* ── WhatsApp ── */
  const sendWA = () => {
    if (!form.name.trim() || !form.phone.trim()) {
      alert(isMr ? "कृपया नाव आणि फोन नंबर भरा" : "Please enter your name and phone number");
      return;
    }
    let msg = `🛒 *Order — Shree Datta Gruha Udyog*\n\n👤 ${form.name}\n📞 ${form.phone}\n📍 ${form.address || "—"}\n\n*Items:*\n`;
    items.forEach(i => { msg += `• ${i.en} / ${i.mr} ×${i.qty} (${i.unit}) = ₹${i.price*i.qty}\n`; });
    msg += `\n💰 *Total: ₹${total}*\n\nPlease confirm! 🙏 धन्यवाद`;
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  /* ── CSV ── */
  const getCSV = () => {
    const rows = [["Product EN","Product MR","Qty","Unit","Unit Price","Subtotal"]];
    items.forEach(i => rows.push([i.en, i.mr, i.qty, i.unit, `Rs.${i.price}`, `Rs.${i.price*i.qty}`]));
    rows.push(["","","","","TOTAL", `Rs.${total}`]);
    if (form.name)  rows.push(["Customer","",form.name]);
    if (form.phone) rows.push(["Phone","",form.phone]);
    if (form.address) rows.push(["Address","",form.address]);
    const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    a.download = `order_${form.name||"customer"}.csv`;
    a.click();
  };

  const imgFallback = e => {
    e.target.style.display = "none";
    if (e.target.nextSibling) e.target.nextSibling.style.display = "flex";
  };

  /* ══════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════ */
  return (
    <div style={{ minHeight:"100vh", background:C.cream, color:C.text }}>

      {/* ── TOP HEADER ─────────────────────────────────── */}
      <header style={{
        position:"sticky", top:0, zIndex:30, background:C.dark,
        borderBottom:`3px solid ${C.gold}`,
        boxShadow:"0 4px 24px rgba(38,20,4,.45)",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 18px", height:62,
      }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }} onClick={()=>setPage("home")}>
          <span style={{ fontSize:28 }}>🐘</span>
          <div>
            <div className={`${isMr?"dev":"df"}`} style={{ fontSize:isMr?15:16, color:C.goldLt, lineHeight:1.1 }}>
              {t.name}
            </div>
            <div style={{ fontSize:9, color:C.gold, letterSpacing:"0.08em" }}>{t.blessing}</div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <button onClick={()=>setPage("shop")} className="btn"
            style={{ background:"none", border:"none", color:page==="shop"?C.goldLt:"#C8A87A",
              fontSize:13, fontWeight:700, cursor:"pointer",
              fontFamily: isMr ? "'Noto Sans Devanagari', sans-serif" : "inherit" }}>
            {t.products}
          </button>

          {/* Language toggle */}
          <button onClick={()=>setLang(l=>l==="en"?"mr":"en")} className="btn"
            style={{ background:C.gold, color:C.dark, border:"none", borderRadius:20,
              padding:"5px 13px", fontSize:11, fontWeight:800, cursor:"pointer",
              fontFamily:"'Noto Sans Devanagari', 'Nunito', sans-serif" }}>
            {t.switchLang}
          </button>

          {/* Cart button */}
          <button onClick={()=>setCartOpen(true)} className="btn notif"
            style={{ background:C.primary, color:"#fff", border:"none", borderRadius:22,
              padding:"7px 15px", fontSize:13, fontWeight:700, cursor:"pointer",
              display:"flex", alignItems:"center", gap:6, position:"relative" }}>
            🛒
            {count>0 && (
              <span style={{ background:C.gold, color:C.dark, borderRadius:"50%",
                width:20, height:20, fontSize:11, fontWeight:800,
                display:"flex", alignItems:"center", justifyContent:"center" }}>
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════════════
          HOME PAGE
      ══════════════════════════════════════════════ */}
      {page==="home" && (
        <>
          {/* Hero */}
          <section style={{
            minHeight:"88vh", position:"relative", overflow:"hidden",
            display:"flex", alignItems:"center", justifyContent:"center",
            background:`linear-gradient(135deg, ${C.dark} 0%, #4A1D06 60%, #7B3510 100%)`,
          }}>
            <div style={{
              position:"absolute", inset:0,
              backgroundImage:"url(https://images.unsplash.com/photo-1567337710282-00832b415979?w=1400&fit=crop&q=80)",
              backgroundSize:"cover", backgroundPosition:"center", opacity:0.22,
            }}/>
            {/* Decorative border */}
            <div style={{ position:"absolute", inset:14, border:`1px solid ${C.gold}`, opacity:.3, pointerEvents:"none", borderRadius:4 }}/>
            <div style={{ position:"absolute", inset:18, border:`1px solid ${C.gold}`, opacity:.15, pointerEvents:"none", borderRadius:3 }}/>

            <div className="fade" style={{ position:"relative", textAlign:"center", padding:"50px 24px", maxWidth:620 }}>
              <div style={{ fontSize:54, marginBottom:4 }}>🐘</div>
              <div className={isMr?"dev":""} style={{ fontSize:12, color:C.gold, letterSpacing:"0.2em", marginBottom:14 }}>
                {t.blessing}
              </div>
              <h1 className={`hero-title ${isMr?"dev":"df"}`}
                style={{ fontSize:52, color:"#FDF8EE", lineHeight:1.08, marginBottom:10,
                  textShadow:"0 4px 24px rgba(0,0,0,.6)" }}>
                {t.name}
              </h1>

              <div style={{ height:3, background:`linear-gradient(to right, transparent, ${C.gold}, transparent)`, margin:"18px auto", width:120 }}/>

              <p className={isMr?"dev":""} style={{ fontSize:isMr?17:19, color:"#EDD9B0", marginBottom:6, lineHeight:1.55 }}>
                {t.subtitle}
              </p>
              <p style={{ fontSize:13, color:C.gold, marginBottom:36, letterSpacing:"0.04em" }}>
                {t.specialService}
              </p>

              <button onClick={()=>setPage("shop")} className="btn"
                style={{ background:C.primary, color:"#fff", border:`2px solid ${C.gold}`,
                  borderRadius:50, padding:"15px 40px", fontSize:17, fontWeight:800,
                  cursor:"pointer", letterSpacing:"0.04em",
                  fontFamily: isMr ? "'Noto Sans Devanagari', sans-serif" : "inherit" }}>
                {t.shopNow} →
              </button>

              <div style={{ marginTop:42, display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap" }}>
                <a href="tel:8779082833" style={{ color:C.goldLt, textDecoration:"none", fontSize:15, fontWeight:700 }}>📞 87790 82833</a>
                <span style={{ color:"#7A5C45" }}>•</span>
                <a href="tel:7498134008" style={{ color:C.goldLt, textDecoration:"none", fontSize:15, fontWeight:700 }}>📞 74981 34008</a>
              </div>
            </div>
          </section>

          {/* Features strip */}
          <div style={{ background:C.primary, padding:"16px 20px", display:"flex", justifyContent:"center", flexWrap:"wrap", gap:"28px 40px" }}>
            {FEATURES.map((f,i)=>(
              <div key={i} style={{ textAlign:"center", color:"#FDF8EE" }}>
                <div style={{ fontSize:22 }}>{f.icon}</div>
                <div className={isMr?"dev":""} style={{ fontSize:11, fontWeight:700, marginTop:3 }}>{f[lang]}</div>
              </div>
            ))}
          </div>

          {/* Category cards */}
          <section style={{ padding:"56px 20px", maxWidth:1100, margin:"0 auto" }}>
            <h2 className={`df ${isMr?"dev":""}`} style={{ textAlign:"center", fontSize:30, color:C.primary, marginBottom:6 }}>
              {t.products}
            </h2>
            <div style={{ height:3, background:C.gold, width:56, margin:"0 auto 40px", borderRadius:2 }}/>

            <div className="grid-cat" style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:16 }}>
              {CATS.filter(c=>c.id!=="all").map(c=>(
                <div key={c.id} className="card btn"
                  onClick={()=>{setCat(c.id); setPage("shop");}}
                  style={{ background:C.cardBg, border:`1px solid ${C.border}`, borderRadius:14,
                    padding:"22px 14px", textAlign:"center", cursor:"pointer",
                    borderTop:`4px solid ${C.primary}` }}>
                  <div style={{ fontSize:34, marginBottom:8 }}>{c.icon}</div>
                  <div className={isMr?"dev":""} style={{ fontSize:13, fontWeight:800, color:C.primary, lineHeight:1.3 }}>
                    {c[lang]}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact section */}
          <section style={{ background:C.dark, padding:"40px 20px", textAlign:"center" }}>
            <h3 className={`df ${isMr?"dev":""}`} style={{ fontSize:22, color:C.gold, marginBottom:16 }}>{t.contactUs}</h3>
            <p className={isMr?"dev":""} style={{ color:"#C8A87A", fontSize:14, marginBottom:12 }}>
              {isMr ? "ऑर्डर किंवा चौकशीसाठी संपर्क करा" : "Contact us for orders or enquiries"}
            </p>
            <div style={{ display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap" }}>
              <a href="tel:8779082833" style={{ color:C.goldLt, textDecoration:"none", fontSize:16, fontWeight:700 }}>📞 87790 82833</a>
              <a href="tel:7498134008" style={{ color:C.goldLt, textDecoration:"none", fontSize:16, fontWeight:700 }}>📞 74981 34008</a>
              <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer"
                style={{ color:"#4ADE80", textDecoration:"none", fontSize:16, fontWeight:700 }}>
                💬 WhatsApp
              </a>
            </div>
            <p style={{ color:"#5C4030", fontSize:11, marginTop:20 }}>
              {t.poweredBy} Parth Gaikwad • Pune
            </p>
          </section>
        </>
      )}

      {/* ══════════════════════════════════════════════
          SHOP PAGE
      ══════════════════════════════════════════════ */}
      {page==="shop" && (
        <section style={{ maxWidth:1200, margin:"0 auto", padding:"28px 16px 60px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
            <button onClick={()=>setPage("home")} style={{ background:"none", border:"none", color:C.primary, cursor:"pointer", fontSize:14, fontWeight:700 }}>
              ← {isMr?"मुखपृष्ठ":"Home"}
            </button>
            <h2 className={`df ${isMr?"dev":""}`} style={{ fontSize:24, color:C.primary }}>
              {t.products}
            </h2>
          </div>

          {/* Category pills */}
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:28 }}>
            {CATS.map(c=>(
              <button key={c.id} onClick={()=>setCat(c.id)} className="btn"
                style={{ background:cat===c.id?C.primary:"transparent",
                  color:cat===c.id?"#fff":C.primary,
                  border:`1.5px solid ${C.primary}`, borderRadius:50,
                  padding:"8px 16px", fontSize:13, cursor:"pointer", fontWeight:700,
                  fontFamily: isMr ? "'Noto Sans Devanagari', sans-serif" : "inherit" }}>
                {c.icon} {c[lang]}
              </button>
            ))}
          </div>

          {/* Products grid */}
          <div className="grid-prod"
            style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:18 }}>
            {filtered.map(p=>(
              <div key={p.id} className="card"
                style={{ background:C.cardBg, border:`1px solid ${C.border}`,
                  borderRadius:16, overflow:"hidden",
                  boxShadow:"0 2px 12px rgba(184,74,14,.05)" }}>

                {/* Image */}
                <div style={{ height:168, overflow:"hidden", position:"relative", background:"#F5E6C8" }}>
                  <img src={p.img} alt={p.en} onError={imgFallback}
                    style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/>
                  <div style={{ display:"none", alignItems:"center", justifyContent:"center",
                    height:168, fontSize:52, position:"absolute", inset:0,
                    background:"linear-gradient(135deg, #F5E6C8, #E8D5A0)" }}>
                    🥘
                  </div>
                  <div style={{ position:"absolute", top:9, right:9, background:C.primary,
                    color:"#fff", borderRadius:20, padding:"4px 10px", fontSize:13, fontWeight:800 }}>
                    ₹{p.price}
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding:"13px 15px" }}>
                  <div className={isMr?"dev":""} style={{ fontSize:15, fontWeight:800, color:C.dark, marginBottom:2 }}>
                    {isMr ? p.mr : p.en}
                  </div>
                  {isMr && <div style={{ fontSize:11, color:C.muted, marginBottom:3 }}>{p.en}</div>}
                  <p style={{ fontSize:11.5, color:C.muted, marginBottom:8, lineHeight:1.45 }}>
                    {isMr ? p.dMr : p.dEn}
                  </p>
                  <div style={{ fontSize:11, color:C.muted, marginBottom:10 }}>
                    {t.per} {p.unit}
                  </div>

                  {/* Qty control or Add */}
                  {cart[p.id] ? (
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                      <button onClick={()=>upd(p.id,-1)}
                        style={{ width:30, height:30, borderRadius:"50%", border:`1.5px solid ${C.primary}`,
                          background:"transparent", color:C.primary, fontSize:18, cursor:"pointer",
                          fontWeight:800, lineHeight:1 }}>−</button>
                      <span style={{ fontWeight:800, fontSize:17, color:C.dark, minWidth:22, textAlign:"center" }}>
                        {cart[p.id]}
                      </span>
                      <button onClick={()=>upd(p.id,1)}
                        style={{ width:30, height:30, borderRadius:"50%", border:`1.5px solid ${C.primary}`,
                          background:C.primary, color:"#fff", fontSize:18, cursor:"pointer",
                          fontWeight:800, lineHeight:1 }}>+</button>
                    </div>
                  ) : (
                    <button onClick={()=>add(p.id)} className="btn"
                      style={{ width:"100%",
                        background:addedId===p.id?"#1A8C3C":C.primary,
                        color:"#fff", border:"none", borderRadius:8,
                        padding:"10px 0", fontSize:13, fontWeight:800, cursor:"pointer",
                        fontFamily: isMr ? "'Noto Sans Devanagari', sans-serif" : "inherit",
                        transition:"background .25s" }}>
                      {addedId===p.id ? t.added : t.addToCart}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════
          CART SIDEBAR
      ══════════════════════════════════════════════ */}
      {cartOpen && (
        <>
          <div className="overlay" onClick={()=>setCartOpen(false)}/>
          <div className="slide" style={{
            position:"fixed", top:0, right:0, bottom:0, width:"min(390px, 96vw)",
            background:C.cream, zIndex:50,
            borderLeft:`3px solid ${C.primary}`,
            boxShadow:"-12px 0 50px rgba(38,20,4,.35)",
            display:"flex", flexDirection:"column",
          }}>
            {/* Header */}
            <div style={{ padding:"18px 20px", background:C.dark, color:"#FDF8EE",
              display:"flex", justifyContent:"space-between", alignItems:"center",
              borderBottom:`2px solid ${C.gold}` }}>
              <span className={`df ${isMr?"dev":""}`} style={{ fontSize:20, color:C.goldLt }}>
                🛒 {t.cart}{count>0?` (${count})`:""}
              </span>
              <button onClick={()=>setCartOpen(false)}
                style={{ background:"none", border:"none", color:"#FDF8EE", fontSize:22, cursor:"pointer" }}>✕</button>
            </div>

            {/* Items */}
            <div style={{ flex:1, overflowY:"auto", padding:16 }}>
              {items.length===0 ? (
                <div style={{ textAlign:"center", padding:"64px 20px" }}>
                  <div style={{ fontSize:52, marginBottom:12 }}>🛒</div>
                  <p className={isMr?"dev":""} style={{ color:C.muted, fontSize:16, marginBottom:20 }}>{t.emptyCart}</p>
                  <button onClick={()=>{setCartOpen(false); setPage("shop");}} className="btn"
                    style={{ background:C.primary, color:"#fff", border:"none",
                      borderRadius:8, padding:"11px 24px", fontSize:14, fontWeight:700,
                      fontFamily: isMr ? "'Noto Sans Devanagari', sans-serif" : "inherit" }}>
                    {t.continueShopping}
                  </button>
                </div>
              ) : items.map(item=>(
                <div key={item.id} style={{ display:"flex", gap:11, padding:"12px 0",
                  borderBottom:`1px solid ${C.border}`, alignItems:"center" }}>
                  <img src={item.img} alt={item.en} onError={imgFallback}
                    style={{ width:58, height:58, objectFit:"cover", borderRadius:9, flexShrink:0 }}/>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div className={isMr?"dev":""} style={{ fontSize:13, fontWeight:800, color:C.dark, marginBottom:2 }}>
                      {isMr?item.mr:item.en}
                    </div>
                    <div style={{ fontSize:11, color:C.muted }}>{item.unit}</div>
                    <div style={{ fontSize:13, color:C.primary, fontWeight:800 }}>
                      ₹{item.price} × {item.qty} = ₹{item.price*item.qty}
                    </div>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                      <button onClick={()=>upd(item.id,-1)}
                        style={{ width:24, height:24, borderRadius:"50%", border:`1.5px solid ${C.primary}`,
                          background:"transparent", color:C.primary, cursor:"pointer", fontSize:16, fontWeight:800, lineHeight:1 }}>−</button>
                      <span style={{ fontWeight:800, minWidth:18, textAlign:"center", fontSize:15 }}>{item.qty}</span>
                      <button onClick={()=>upd(item.id,1)}
                        style={{ width:24, height:24, borderRadius:"50%", border:`1.5px solid ${C.primary}`,
                          background:C.primary, color:"#fff", cursor:"pointer", fontSize:16, fontWeight:800, lineHeight:1 }}>+</button>
                    </div>
                    <button onClick={()=>del(item.id)}
                      style={{ background:"none", border:"none", color:"#DC2626", cursor:"pointer", fontSize:17 }}>🗑</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            {items.length>0 && (
              <div style={{ padding:"16px 20px", borderTop:`2px solid ${C.border}`, background:C.cardBg }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14, fontSize:18, fontWeight:800 }}>
                  <span className={isMr?"dev":""}>{t.total}</span>
                  <span style={{ color:C.primary }}>₹{total}</span>
                </div>
                <button onClick={()=>{setCartOpen(false); setCoOpen(true);}} className="btn"
                  style={{ width:"100%", background:C.primary, color:"#fff", border:"none",
                    borderRadius:11, padding:"14px", fontSize:16, fontWeight:800, cursor:"pointer",
                    fontFamily: isMr ? "'Noto Sans Devanagari', sans-serif" : "inherit" }}>
                  {t.checkout} →
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════════
          CHECKOUT MODAL
      ══════════════════════════════════════════════ */}
      {coOpen && (
        <>
          <div className="overlay" onClick={()=>setCoOpen(false)}/>
          <div className="fade" style={{
            position:"fixed", top:"50%", left:"50%",
            transform:"translate(-50%,-50%)",
            width:"min(500px, 96vw)", maxHeight:"92vh", overflowY:"auto",
            background:C.cream, zIndex:50, borderRadius:18,
            boxShadow:"0 32px 80px rgba(38,20,4,.5)",
            border:`3px solid ${C.gold}`,
          }}>
            {/* Modal header */}
            <div style={{ padding:"18px 24px", background:C.dark, borderRadius:"14px 14px 0 0",
              display:"flex", justifyContent:"space-between", alignItems:"center",
              borderBottom:`2px solid ${C.gold}` }}>
              <span className={`df ${isMr?"dev":""}`} style={{ fontSize:20, color:C.goldLt }}>
                {t.orderSummary}
              </span>
              <button onClick={()=>setCoOpen(false)}
                style={{ background:"none", border:"none", color:"#FDF8EE", fontSize:22, cursor:"pointer" }}>✕</button>
            </div>

            <div style={{ padding:"20px 24px" }}>
              {/* Order items */}
              <div style={{ background:C.cardBg, borderRadius:11, padding:"14px 16px",
                marginBottom:20, border:`1px solid ${C.border}` }}>
                {items.map(item=>(
                  <div key={item.id} style={{ display:"flex", justifyContent:"space-between",
                    padding:"7px 0", fontSize:13, borderBottom:`1px solid ${C.border}` }}>
                    <span className={isMr?"dev":""}>
                      {isMr?item.mr:item.en} ×{item.qty} ({item.unit})
                    </span>
                    <span style={{ fontWeight:800, color:C.primary }}>₹{item.price*item.qty}</span>
                  </div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", paddingTop:12, fontWeight:800, fontSize:17 }}>
                  <span className={isMr?"dev":""}>{t.total}</span>
                  <span style={{ color:C.primary }}>₹{total}</span>
                </div>
              </div>

              {/* Customer form */}
              <h3 className={isMr?"dev":""} style={{ fontSize:16, fontWeight:800, color:C.dark, marginBottom:14 }}>
                {t.fillDetails}
              </h3>

              {[
                { key:"name",    label:t.nameLabel,  ph:isMr?"राहुल शर्मा":"Rahul Sharma",      type:"text" },
                { key:"phone",   label:t.phoneLabel, ph:"9876543210",                            type:"tel"  },
                { key:"address", label:t.addrLabel,  ph:isMr?"फ्लॅट नं., रस्ता, पुणे...":"Flat, Street, Pune...", type:"area" },
              ].map(f=>(
                <div key={f.key} style={{ marginBottom:14 }}>
                  <label className={isMr?"dev":""} style={{ display:"block", fontSize:13, color:C.muted, marginBottom:5, fontWeight:700 }}>
                    {f.label}
                  </label>
                  {f.type==="area" ? (
                    <textarea rows={2} value={form[f.key]} placeholder={f.ph}
                      onChange={e=>setForm(fm=>({...fm,[f.key]:e.target.value}))}
                      style={{ width:"100%", padding:"10px 13px", border:`1.5px solid ${C.border}`,
                        borderRadius:9, fontSize:14, resize:"none", fontFamily:"inherit",
                        background:C.cardBg, color:C.dark }}/>
                  ) : (
                    <input type={f.type} value={form[f.key]} placeholder={f.ph}
                      onChange={e=>setForm(fm=>({...fm,[f.key]:e.target.value}))}
                      style={{ width:"100%", padding:"10px 13px", border:`1.5px solid ${C.border}`,
                        borderRadius:9, fontSize:14, fontFamily:"inherit",
                        background:C.cardBg, color:C.dark }}/>
                  )}
                </div>
              ))}

              <p style={{ fontSize:11, color:C.muted, marginBottom:18 }}>{t.note}</p>

              {/* Send buttons */}
              <button onClick={sendWA} className="btn"
                style={{ width:"100%", background:sent?"#15803D":"#25D366", color:"#fff",
                  border:"none", borderRadius:11, padding:"15px", fontSize:16,
                  fontWeight:800, cursor:"pointer", marginBottom:10, display:"flex",
                  alignItems:"center", justifyContent:"center", gap:8,
                  fontFamily: isMr ? "'Noto Sans Devanagari', sans-serif" : "inherit",
                  transition:"background .25s" }}>
                {sent ? (isMr?"✅ ऑर्डर पाठवली!":"✅ Order Sent!") : t.whatsapp}
              </button>

              <button onClick={getCSV} className="btn"
                style={{ width:"100%", background:"transparent", color:C.primary,
                  border:`1.5px solid ${C.primary}`, borderRadius:11, padding:"13px",
                  fontSize:14, fontWeight:800, cursor:"pointer",
                  fontFamily: isMr ? "'Noto Sans Devanagari', sans-serif" : "inherit" }}>
                {t.csv}
              </button>

              <p style={{ textAlign:"center", fontSize:11, color:C.muted, marginTop:14, lineHeight:1.6 }}>
                📍 Pune, Maharashtra | 🚚 Home Delivery Available<br/>
                📞 87790 82833 • 74981 34008
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}