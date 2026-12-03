import { useState } from "react";
import { ArrowLeft, ArrowRight, Instagram, Mail, MessageCircle, Plus, Minus, Send } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export const ZOSMY_CONTACT = {
  email: "hello@zosmy.com",
  instagram: "",
  // Replace this example with the official ZOSMY WhatsApp number, country code included.
  whatsappNumber: "",
};
export const ZOSMY_SHIPPING = {
  freeShippingThreshold: "300",
  // Replace these editable policy values with your confirmed courier rates and coverage.
  deliveryCost: "Confirm with us before checkout",
  standardDelivery: "Delivery estimate confirmed when your order is placed",
  cities: "Major cities across Morocco; contact us to confirm your city",
  refundTime: "After the returned item is received and inspected, our team will confirm the refund timeline",
  responseTime: "Usually within 1–2 business days",
};

const waLink = ZOSMY_CONTACT.whatsappNumber ? `https://wa.me/${ZOSMY_CONTACT.whatsappNumber}` : "https://wa.me/";
const faqGroups = [
  { title: "Orders", items: [
    ["How do I place an order?", "Choose your products, add them to your bag, and complete the checkout form with your name, phone number, city and delivery address. Our team may contact you to confirm the details."],
    ["How do I track my order?", <>Use your tracking number on our <a href="/account?tracking=">order tracking page</a>. You can also open the Account page and enter your tracking number.</>],
    ["How do I use the ZOSMY2027 code?", "Enter ZOSMY2027 in the discount-code field at checkout and apply it. The current storefront applies a 10% discount to the order total before shipping."],
    ["Can I cancel or change my order?", "Contact us as soon as possible with your order details. We can request a change or cancellation before the parcel is handed to the delivery carrier; after dispatch, the return process may apply."],
  ]},
  { title: "Products", items: [
    ["Are your products authentic?", "ZOSMY products are presented through this official storefront. Contact us if you need product or ingredient details before ordering."],
    ["Where can I find the ingredients?", "Ingredient information currently appears in each product description where available. Message us if you need the complete ingredient list for a product."],
  ]},
  { title: "Skin", items: [
    ["How do I choose the right product?", "Explore the product descriptions and routine finder for a starting point. Introduce new skincare products gradually and stop use if irritation occurs."],
    ["Are the products suitable for sensitive skin?", "Skin can react differently from person to person. Review the full ingredient list and consider a patch test before regular use. Contact a qualified professional for personal medical advice."],
  ]},
  { title: "Payment", items: [
    ["Can I pay cash on delivery?", "Cash on delivery is available. Pay the courier when your order arrives, subject to confirmation for your delivery location."],
    ["Are online payments available?", "The current checkout is configured around order submission and cash on delivery. Contact us if you need to confirm another payment method."],
  ]},
];

function PageShell({ eyebrow, title, intro, children, onBack }) {
  return <main className="content-page section-pad">
    <button className="content-back" onClick={onBack}><ArrowLeft size={15}/> Back to ZOSMY</button>
    <header className="content-page-heading"><span className="eyebrow"><span className="eyebrow-line"/> {eyebrow}</span><h1>{title}</h1><p>{intro}</p></header>
    {children}
  </main>;
}

export function ContentPage({ path, navigate, onTrack }) {
  const [openFaq, setOpenFaq] = useState("Orders-0");
  const [contactStatus, setContactStatus] = useState("");
  const back = () => navigate("/");
  if (path === "/faq") return <PageShell eyebrow="HERE FOR YOU" title={<>A few helpful <em>answers.</em></>} intro="Everything you need to know before and after your ZOSMY order." onBack={back}>
    <div className="faq-groups">{faqGroups.map(group => <section className="faq-group" key={group.title}><h2>{group.title}</h2>
      {group.items.map(([q,a],i) => { const id=`${group.title}-${i}`; const active=openFaq===id; return <article className={`faq-item ${active?"is-open":""}`} key={id}>
        <button id={`faq-question-${id}`} aria-expanded={active} aria-controls={`faq-answer-${id}`} onClick={()=>setOpenFaq(active?"":id)}><span>{q}</span>{active?<Minus size={17}/>:<Plus size={17}/>}</button>
        <AnimatePresence initial={false}>
          {active && <motion.div
            className="faq-answer"
            id={`faq-answer-${id}`}
            role="region"
            aria-labelledby={`faq-question-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            {q.startsWith("How do I track") ? <>Use your tracking number on the <a href="/account" onClick={e=>{e.preventDefault();onTrack();}}>order tracking page</a>. You can also open Account and enter your tracking number.</> : a}
          </motion.div>}
        </AnimatePresence>
      </article>})}</section>)}</div>
  </PageShell>;

  if (path === "/shipping-returns") return <PageShell eyebrow="DELIVERY, WITH CARE" title={<>Shipping & <em>returns.</em></>} intro="The practical details, clearly explained. Please contact us to confirm the delivery quote for your address before dispatch." onBack={back}>
    <div className="policy-grid">
      <article><span>01</span><h2>Where we deliver</h2><p>{ZOSMY_SHIPPING.cities}.</p></article>
      <article><span>02</span><h2>Delivery times</h2><p>{ZOSMY_SHIPPING.standardDelivery}. Exact timing depends on the city and courier.</p></article>
      <article><span>03</span><h2>Shipping cost</h2><p>{ZOSMY_SHIPPING.deliveryCost}. The final fee should be confirmed before you approve the order.</p></article>
      <article><span>04</span><h2>Free shipping</h2><p>Free shipping applies to orders over {ZOSMY_SHIPPING.freeShippingThreshold} DH. Confirm the threshold with our team until the published offer is finalized.</p></article>
      <article><span>05</span><h2>Cash on delivery</h2><p>Pay the courier in cash when your parcel arrives. Please keep your phone available so the courier can coordinate delivery.</p></article>
      <article><span>06</span><h2>How to request a return</h2><p>Contact us with your order number, the item and the reason for the return. Wait for return instructions before sending anything back. Items should be unused and in their original packaging unless damaged or incorrect.</p></article>
      <article><span>07</span><h2>Refund timing</h2><p>{ZOSMY_SHIPPING.refundTime}. Cash-on-delivery refunds require our team to agree a suitable refund method with you.</p></article>
      <article><span>08</span><h2>Damaged or incorrect items</h2><p>Contact us as soon as possible and share clear photos of the parcel and item. Keep the packaging until our team responds so we can review and arrange a suitable solution.</p></article>
    </div>
    <p className="policy-note">These are storefront policy placeholders where courier-specific details are not yet configured. Please confirm rates, covered cities, delivery windows and return eligibility before publishing.</p>
  </PageShell>;

  if (path === "/our-story") return <PageShell eyebrow="A NOTE FROM THE FOUNDERS" title={<>A softer kind of <em>care.</em></>} intro="ZOSMY is about making everyday care feel simple, thoughtful and a little more joyful." onBack={back}>
    <section className="story-page-feature"><p>We believe skincare should feel like a small act of kindness—not another thing to get perfect. ZOSMY brings together feel-good essentials and uncomplicated rituals to help make space for yourself, one day at a time.</p><p>Our approach is guided by two values: thoughtful ingredient choices and kindness. We aim to make product information clear, treat every customer with care, and keep the experience welcoming.</p></section>
    <div className="values-row"><article><span>01 / INGREDIENTS</span><h2>Clean, considered choices.</h2><p>We value clear ingredient information and formulas chosen with care. Always check each product's ingredient list for the details that matter to you.</p></article><article><span>02 / PEOPLE</span><h2>Kindness, always.</h2><p>From the first question to the delivery at your door, we want every interaction to feel respectful, warm and helpful.</p></article></div>
    <blockquote className="founder-note"><span>A NOTE FROM THE FOUNDER</span><p>“I wanted ZOSMY to feel like a reminder that caring for yourself doesn't need to be complicated. Thank you for letting us be part of your everyday rituals.”</p><cite>With care, The ZOSMY founder</cite></blockquote>
    <div className="why-zosmy"><span>WHY ZOSMY</span><p>Thoughtful essentials <b>·</b> Simple routines <b>·</b> A human touch <b>·</b> Care without pressure</p></div>
  </PageShell>;

  if (path === "/contact") return <PageShell eyebrow="WE'RE HERE FOR YOU" title={<>Let's have a <em>little chat.</em></>} intro="Questions about a product, an order or delivery? Send us a note and we'll get back to you." onBack={back}>
    <div className="contact-layout"><form className="contact-form" onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);const subject=encodeURIComponent(`ZOSMY enquiry — ${data.get("topic")}`);const body=encodeURIComponent(`Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nOrder number: ${data.get("order")||"N/A"}\n\n${data.get("message")}`);window.location.href=`mailto:${ZOSMY_CONTACT.email}?subject=${subject}&body=${body}`;setContactStatus("Your email app should open with your message ready to send.");}}>
      <label>Your name<input name="name" required placeholder="Your name"/></label><label>Phone number<input name="phone" required type="tel" placeholder="+212 ..."/></label><label>What can we help with?<select name="topic"><option>Order & delivery</option><option>Product question</option><option>Returns</option><option>Other</option></select></label><label>Order number (optional)<input name="order" placeholder="e.g. tracking number"/></label><label className="contact-message">Your message<textarea name="message" required rows="5" placeholder="Write your message…"/></label><button className="button button-dark" type="submit">PREPARE MESSAGE <Send size={15}/></button>{contactStatus&&<p role="status">{contactStatus}</p>}</form>
      <aside className="contact-details"><a href={waLink} target="_blank" rel="noreferrer" className="contact-whatsapp"><MessageCircle/> Chat on WhatsApp <ArrowRight size={15}/></a><p><Mail size={16}/><a href={`mailto:${ZOSMY_CONTACT.email}`}>{ZOSMY_CONTACT.email}</a></p><p><Instagram size={16}/><a href={ZOSMY_CONTACT.instagram || "https://www.instagram.com/"} target="_blank" rel="noreferrer">Instagram</a></p><span>RESPONSE TIME</span><strong>{ZOSMY_SHIPPING.responseTime}</strong><small>Our team replies during business days.</small></aside>
    </div>
  </PageShell>;

  if (path === "/privacy" || path === "/terms") return <PageShell eyebrow="THE IMPORTANT DETAILS" title={path==="/privacy"?<>Your privacy, <em>respected.</em></>:<>Clear and fair <em>terms.</em></>} intro={path==="/privacy"?"How information is used when you browse or order from ZOSMY.":"The terms that apply when placing an order through the ZOSMY storefront."} onBack={back}>
    {path==="/privacy"?<div className="legal-copy"><h2>Information we collect</h2><p>When you place an order, we collect the details you submit, which may include your name, phone number, email address, delivery address, city, order contents and tracking information.</p><h2>Firebase and order records</h2><p>Order information is stored in Firebase Realtime Database to process orders, provide order tracking and support customer accounts and administration. Access is restricted according to the application's Firebase security rules and account permissions.</p><h2>Cookies, local storage and analytics</h2><p>The storefront uses browser local storage to remember your shopping bag. The app may use essential browser storage and analytics-related order summaries to operate and understand store performance. No advertising-cookie claims are made here; update this section if you add third-party analytics or marketing pixels.</p><h2>How we use information</h2><p>We use submitted information to confirm, prepare, deliver and support orders; answer enquiries; provide tracking; and protect the store. We do not ask customers to submit passwords or payment-card details through the contact form.</p><h2>Your choices</h2><p>For questions or requests about your personal information, contact <a href={`mailto:${ZOSMY_CONTACT.email}`}>{ZOSMY_CONTACT.email}</a>.</p><p className="policy-note">This is a plain-language draft, not legal advice. Review it against the services, analytics tools and applicable privacy requirements used by your business before publishing.</p></div>:<div className="legal-copy"><h2>Orders and confirmation</h2><p>Submitting checkout details sends an order request to ZOSMY. The team may contact you to verify your phone number, address, product availability and delivery details. An order is accepted when confirmed by ZOSMY.</p><h2>Prices and payment</h2><p>Prices are displayed in Moroccan dirhams (DH). Cash on delivery is available where confirmed. Any shipping fee should be communicated before the order is dispatched.</p><h2>Discount codes</h2><p>The ZOSMY2027 code currently applies a 10% discount through the storefront checkout. Codes may be subject to validity and eligibility conditions displayed with the offer.</p><h2>Changes and cancellations</h2><p>Contact us promptly to request a change or cancellation. Requests can be accommodated only before the order is handed to the courier; once dispatched, contact us about the return process.</p><h2>Returns, damaged goods and support</h2><p>Return requests and damaged or incorrect items are handled under the Shipping & Returns policy. Contact us with your order details and supporting photos where relevant.</p><h2>Contact</h2><p>Questions about these terms? Email <a href={`mailto:${ZOSMY_CONTACT.email}`}>{ZOSMY_CONTACT.email}</a>.</p><p className="policy-note">This is a business-policy draft. Confirm your final cancellation, returns, refund and consumer-law terms before publishing.</p></div>}
  </PageShell>;
  return null;
}

export function TrustStrip() {
  return <div className="trust-strip"><span><MessageCircle size={14}/> CASH ON DELIVERY</span><i>·</i><span>FREE SHIPPING OVER {ZOSMY_SHIPPING.freeShippingThreshold} DH</span></div>;
}
