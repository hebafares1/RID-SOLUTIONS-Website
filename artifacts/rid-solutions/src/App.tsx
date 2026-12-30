import { useEffect, useState, type ReactNode, type CSSProperties, type FormEvent } from 'react';
import { Menu, X, ArrowDownRight, ArrowUpRight } from 'lucide-react';

const base = import.meta.env.BASE_URL;
const img = (name: string) => `${base}images/${name}`;
const productLinks = [
  ['Formula', '#formula'], ['Saleem', '#saleem'], ['Saleem Wipes', '#saleem-wipes'], ['Prorid', '#prorid'], ['Thabit', '#thabit'],
];
const saleemWipesFormats = [
  ['saleem-wipes-slim-frosted.jpg', 'Slim pouch · frosted clear'],
  ['saleem-wipes-slim-metallic.jpg', 'Slim pouch · metallic silver'],
  ['saleem-wipes-flat-frosted.jpg', 'Flat pack · frosted clear'],
  ['saleem-wipes-flat-metallic.jpg', 'Flat pack · metallic silver'],
];
const saleemWipesMoments = [
  ['saleem-wipes-home.jpg', 'At home and in your bag'],
  ['saleem-wipes-travel-car.jpg', 'Road trips and travel'],
  ['saleem-wipes-body-refresh.jpg', 'Full-body refresh'],
  ['saleem-wipes-racket-kit.jpg', 'Tennis and padel'],
  ['saleem-wipes-court-bag.jpg', 'Court-side carry'],
  ['saleem-wipes-post-sport.jpg', 'After sport and training'],
  ['saleem-wipes-family-outdoors.jpg', 'Family and outdoor outings'],
  ['saleem-wipes-flight.jpg', 'Long flights'],
  ['saleem-wipes-camping.jpg', 'Desert trips and camping'],
  ['saleem-wipes-everyday.jpg', 'Everyday freshness'],
  ['saleem-wipes-beach.jpg', 'Beach and marine activities'],
];
const sectors = [
  ['Water treatment', 'Potable water disinfection; Legionella control in water networks; pipeline and distribution biofilm removal; wastewater and sewage; tanks, reservoirs and storage.'],
  ['Food & beverage', 'Production, packaging and bottling; beverage and dispense lines; membranes and filters; prep-area and surface sanitising; fruit and vegetable washing and longer shelf life.'],
  ['Agriculture & horticulture', 'Irrigation, spray and drip lines; hydrocoolers and post-harvest washing; greenhouse fogging; cold storage; tanks, reservoirs and equipment; red palm weevil control in date palms.'],
  ['Livestock & poultry', 'Animal drinking water; drinking-system biofilm; barns, floors, walls and equipment; claw/hoof hygiene and enclosure fogging; egg-production biosecurity and aquaculture.'],
  ['Healthcare', 'Wards, theatres and surgical rooms; dental equipment and unit waterlines; air conditioning and environmental decontamination; hydrotherapy and birthing pools; Legionella systems.'],
  ['Sports & leisure', 'Pools, aqua parks and hydrotherapy; hot tubs, saunas, spas and ice baths; gyms/shared fitness equipment; changing rooms/common surfaces; chlorine-free healthier bathing.'],
  ['Aviation & transport', 'Aircraft cabins and galley; onboard potable tanks; buses, metro and fleet vehicles; airport lounges and terminals.'],
  ['Maritime & cruise', 'Drinking water/Legionella; cabin fogging; spa/pool/fitness; galley, beverage lines and wastewater.'],
  ['Hospitality & facilities', 'Hotels, restaurants and cafés; malls, offices and residential towers; schools, nurseries and universities; mosques/public facilities.'],
  ['HVAC & cooling towers', 'Cooling/condenser water; AC ducts/coils/drip trays; biofilm and scale-related microbial control; humidifiers/air washers.'],
  ['Food processing', 'Meat/fish/poultry; dairy/bakery; central kitchens/catering; cold-chain containers.'],
  ['Pharma, cosmetics & labs', 'Process/rinse water; clean-room/surface disinfection; laboratory equipment hygiene; residue-free production environments.'],
];
const industries = [
  ['Food & Beverage', 'Manufacturing, handling, cafés, juice chains'], ['Water Parks & Pools', 'Aqua parks, swimming pools, spas, saunas'],
  ['Gyms & Fitness Centres', 'Equipment, changing rooms, ice baths'], ['Healthcare', 'Hospitals, clinics, medical facilities'],
  ['Dental & Orthodontics', 'Clinics, waterlines, aligner care'], ['Agriculture', 'Crop farms, greenhouses, irrigation'],
  ['Livestock & Poultry', 'Farms, hatcheries, aquaculture'], ['Aviation & Transport', 'Aircraft, airports, fleets'],
  ['Hospitality', 'Hotels, restaurants, catering'], ['Facilities & HVAC', 'Towers, malls, schools, cooling'],
  ['Beauty & Personal Care', 'Fragrance, cosmetics, wellness'], ['Retail & Distribution', 'Pharmacies, retail chains, B2B partners'],
];
const services = [
  ['Advanced disinfection', 'Silver-stabilised hydrogen peroxide RID Solutions Formula in multiple concentrations for disinfection, sterilisation and water treatment.'],
  ['Consumer hygiene and care', 'Saleem natural sanitiser spray and Wet Wipes, Prorid aligner cleanser and Thabit fragrance primer, available through pharmacies, clinics and retail.'],
  ['Custom hygiene programmes', 'Site-tailored programmes for disinfection, sterilisation, biofilm removal and microbial control.'],
  ['Dosing and fogging systems', 'Supply, installation and calibration of constant-dosing pumps, smart controls and fogging equipment.'],
  ['Consulting and compliance', 'Registration, Kuwait MOH support, hygiene planning, audits and regulatory documentation.'],
  ['Training and field support', 'Trials, staff training, dose-rate calculation and ongoing technical help.'],
];
const partners = [
  ['partner-pick.jpg','Pick'],['partner-dhahia-juice.jpg','Dhahia Juice'],['partner-alpha-cafe.jpg','Alpha Cafe'],['partner-tobys-estate.jpg',"Toby's Estate"],
  ['partner-oxygen-gym.jpg','Oxygen Gym'],['partner-flare-fitness.jpg','Flare Fitness'],['partner-platinum-gym.jpg','Platinum Gym'],
  ['partner-bay-zero.jpg','Bay Zero'],['partner-kuwait-airways.jpg','Kuwait Airways'],['partner-boutiqaat.jpg','Boutiqaat'],
];
function Photo({ name, alt, className = '', style }: { name: string; alt: string; className?: string; style?: CSSProperties }) {
  return <img className={className} src={img(name)} alt={alt} loading="lazy" style={style} />;
}
function Label({ children }: { children: ReactNode }) { return <span className="eyebrow mono">{children}</span>; }
function SectionTitle({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return <div><Label>{eyebrow}</Label><h2 className="heading">{title}</h2>{lead && <p className="lead">{lead}</p>}</div>;
}
function openEmailDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') ?? '');
  const email = String(form.get('email') ?? '');
  const organization = String(form.get('organization') ?? '');
  const message = String(form.get('message') ?? '');
  const subject = encodeURIComponent(`Website enquiry from ${name}`);
  const body = encodeURIComponent([
    `Name: ${name}`,
    `Email: ${email}`,
    `Organization: ${organization || 'Not provided'}`,
    '',
    message,
  ].join('\n'));
  window.location.href = `mailto:ceo@rid-solutions.com?subject=${subject}&body=${body}`;
}
function App() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    if (!targetId) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  return (
    <main>
      <div className="topbar"><div className="wrap">KUWAIT-BASED · SCIENCE-LED · SERVING THE GULF AND BEYOND</div></div>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#home" aria-label="RID Solutions home" onClick={closeMenu}><Photo name="brand-band.png" alt="RID Solutions — Research In Development" className="brand" /></a>
          <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={19}/> : <Menu size={19}/>}</button>
          <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
            <a href="#company" onClick={closeMenu}>Company</a><a href="#what-we-do" onClick={closeMenu}>What we do</a>
            <div className="nav-products">{productLinks.map(([name,href])=><a className="nav-product" key={name} href={href} onClick={closeMenu}>{name}</a>)}</div>
            <a href="#sectors" onClick={closeMenu}>Sectors</a><a href="#evidence" onClick={closeMenu}>Evidence</a><a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
        </div>
      </header>
      <section className="hero" id="home">
        <Photo name="laboratory.jpg" alt="Research work in a laboratory" className="hero-img" />
        <div className="wrap"><div className="hero-content">
          <span className="hero-brandline"><Photo name="rid-mark.png" alt="" className="hero-mark"/><span className="mono">Research in Development · Established 2020</span></span>
          <h1>Better hygiene.<br/>Built on science.</h1>
          <p>Science-driven, all-natural and eco-friendly hygiene, disinfection and personal care solutions, developed in Kuwait for the world.</p>
          <a className="btn" href="#company">Discover RID <ArrowDownRight size={16}/></a><a className="btn btn-outline" href="#contact">Talk to our team <ArrowUpRight size={15}/></a>
        </div></div>
      </section>
      <div className="wrap stats" aria-label="RID Solutions at a glance">
        <div className="stat"><strong>4</strong><span>Proprietary product lines</span></div><div className="stat"><strong>15+</strong><span>Sectors served</span></div>
        <div className="stat"><strong>99.9%</strong><span>Bacteria, viruses and mould eliminated on contact</span></div><div className="stat"><strong>0%</strong><span>Alcohol and chlorine · breaks down to water and oxygen</span></div>
      </div>
      <section id="company" className="section">
        <div className="wrap split">
          <div><Label>Welcome to RID Solutions</Label><h2 className="heading">Research with a wider purpose.</h2>
            <p className="lead">Welcome. RID Solutions (Research In Development) was established in 2020 and is headquartered in Sharq, Kuwait City. We develop proprietary all-natural and eco-friendly solutions based on research and patented technologies.</p>
            <p className="lead">Across industrial disinfection, water treatment, personal hygiene, oral care and fragrance care, our work is guided by scientific integrity and practical performance. We serve Kuwait and Saudi Arabia, with GCC expansion underway.</p>
            <div className="pill-row"><span className="pill">Kuwait</span><span className="pill">Saudi Arabia</span><span className="pill">GCC expansion underway</span></div>
          </div>
          <div className="photo-frame"><Photo name="research-team.jpg" alt="Research team examining a scientific sample" className="photo"/><div className="photo-caption">Research-led development, grounded in the needs of people, operations and the environment.</div></div>
        </div>
      </section>
      <section className="section dark-band" id="vision">
        <div className="wrap">
          <div className="split"><div><Label>Our direction</Label><h2 className="heading">A safer standard, made practical.</h2></div>
            <div><h3 className="subhead" style={{marginTop:0,color:'#e9a27d'}}>Vision</h3><p className="lead">To become a globally recognised leader in sustainable, research-driven solutions transforming public health, environmental safety and industrial hygiene; setting the benchmark for high-performance all-natural products built on scientific integrity; empowering households, clinics, farms and workplaces — for safer hygiene, sustainability as standard and innovation for the common good.</p>
              <h3 className="subhead" style={{color:'#e9a27d'}}>Mission</h3><p className="lead">To research, develop and deliver next-generation hygiene and disinfection solutions that prioritise safety, sustainability and scientific accuracy. Through partnerships, continuous improvement and regulatory excellence, we make advanced technology accessible to professionals and consumers across the Gulf and beyond — from farms and aircraft cabins to dental hygiene — as a responsible alternative to chemical-heavy practices.</p></div>
          </div>
          <div className="values">{[['Innovation','Continuous R&D and patented technology.'],['Integrity','Scientific accuracy and transparent claims.'],['Safety','Non-toxic products safe for people, animals and materials.'],['Sustainability','Biodegradable chemistry with no harmful by-products.'],['Partnership','Long-term support for clients, distributors and regulators.']].map(([a,b])=><article className="value" key={a}><h3>{a}</h3><p>{b}</p></article>)}</div>
        </div>
      </section>
      <section className="section" id="what-we-do">
        <div className="wrap"><SectionTitle eyebrow="What we do" title="Science, service and follow-through." lead="Solutions are paired with practical programmes, equipment and technical support — from first site assessment through ongoing optimisation."/>
          <div className="card-grid">{services.map(([title,copy],i)=><article className="card" key={title}><span className="number">0{i+1} / SERVICE</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
          <h3 className="subhead">A three-step delivery method</h3><div className="steps">
            <article className="step"><b>01 / ASSESS</b><h3>Understand the site</h3><p>Site survey, water and surface testing, risk mapping.</p></article>
            <article className="step"><b>02 / DESIGN</b><h3>Fit the solution</h3><p>Select product, concentration and delivery method.</p></article>
            <article className="step"><b>03 / DELIVER & MONITOR</b><h3>Verify and optimise</h3><p>Implementation, verification testing and continuous optimisation.</p></article>
          </div>
        </div>
      </section>
      <section className="section" id="portfolio" style={{background:'#eae6dc'}}>
        <div className="wrap"><SectionTitle eyebrow="Four product lines · five featured products" title="Purpose-built for every day and every scale." lead="From industrial water systems to personal care, each RID line answers a different hygiene need."/>
          <div className="product-strip">
            <a className="product-tile" href="#formula"><div><span className="mono">01 · Industrial</span><p/><b>RID Solutions Formula</b></div><p>Silver-stabilised hydrogen peroxide for water, air and surfaces.</p></a>
            <a className="product-tile" href="#saleem"><div><span className="mono">02 · Personal hygiene</span><p/><b>Saleem</b></div><p>45 ml all-natural, alcohol-free sanitiser for everyday use.</p></a>
            <a className="product-tile" href="#saleem-wipes"><div><span className="mono">03 · Personal hygiene</span><p/><b>Saleem Wet Wipes</b></div><p>Natural, alcohol-free sanitizer wipes for clean beyond the shower.</p></a>
            <a className="product-tile" href="#prorid"><div><span className="mono">04 · Oral care</span><p/><b>Prorid</b></div><p>Five-minute natural clean for aligners, retainers and night guards.</p></a>
            <a className="product-tile" href="#thabit"><div><span className="mono">05 · Fragrance care</span><p/><b>Thabit</b></div><p>An invisible preparatory mist for skin and fabric before fragrance.</p></a>
          </div>
        </div>
      </section>
      <section className="product-section" id="formula">
        <div className="wrap">
          <div className="product-head"><div><Label>01 · Industrial disinfection & water treatment</Label><h2 className="product-name">RID Solutions<br/>Formula</h2></div><p className="lead">Advanced silver-stabilised hydrogen peroxide: an ecological broad-spectrum disinfectant and biofilm remover for water, air and surfaces.</p></div>
          <div className="product-layout">
            <div className="product-art"><Photo name="formula-product-range.png" alt="RID Solutions Formula product range and certification marks"/></div>
            <div><h3 className="subhead" style={{marginTop:0}}>Formulation & benefits</h3><p className="lead" style={{fontSize:15}}>Hydrogen peroxide (H₂O₂) stabilised with proprietary ionic-silver chemistry. Oxidation disinfects water, air or surfaces and leaves residual protection. It contains no chlorine or alcohol, does not corrode common construction materials during application, and after use breaks down to water and oxygen.</p>
              <ul className="list">{['Non-toxic, non-corrosive and broad spectrum','Fully biodegradable; odour, colour and taste free','100% alcohol- and chlorine-free','Bactericide, virucide, sporicide, fungicide, algaecide and amoebicide','Effective biofilm removal; non-toxic and pH-neutral when dosed','Effective from 0–95 °C; no harmful by-products','Versatile and easy to apply; three-year shelf life'].map(x=><li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <div className="split" style={{marginTop:55}}>
            <div><h3 className="subhead">How the science works</h3><p className="lead" style={{fontSize:15}}>Negatively charged bacteria attract the formula. In catalase-producing bacteria it blocks defence so hydroxyl radicals attack the cell membrane. The dead bacterium loses its negative charge and the formula moves to the next cell. Silver ions re-stabilise with remaining peroxide and the cycle repeats.</p><p className="lead" style={{fontSize:15}}>A complex salt mixture around ionic silver acts as stabiliser and catalyst. Half-life in potable water: up to five weeks.</p></div>
            <div><h3 className="subhead">Safety & environmental profile</h3><ul className="list"><li>Continuous dosing approval for drinking-water supplies in France, Belgium and the Netherlands.</li><li>WHO, EPA and NASA guidance allows up to 50 ppb silver in drinking water; recommended dosage contains less than 10 ppb.</li><li>ISO 9001 quality management; residue-free end product that breaks down into naturally occurring water and oxygen.</li></ul></div>
          </div>
          <h3 className="subhead">Application methods</h3><div className="card-grid">
            {[['Constant dosing','Certified pumps provide continuous dosing.'],['Smart dosing','Ready-to-use smart dosing automatically adjusts and records dosage to lower costs without heavy installation.'],['Fogging','Mist for exposed surfaces and airborne bacteria; devices and instructions available.'],['Leave-in-place spray','For walls, floors and equipment to reduce downtime and chemical use.'],['Manual dosing','Dosing without equipment, with dose-rate support.']].map(([a,b])=><article className="card" key={a}><h3>{a}</h3><p>{b}</p></article>)}
          </div>
          <div className="split" style={{marginTop:48}}>
            <div><h3 className="subhead">Credentials & standards</h3><div className="approval-grid">{['NSF/ANSI/CAN 60 drinking-water treatment','Zerya residue-free agriculture','Halal','Manufactured under ISO 9001','Drinking-water approvals: Belgium, France & Netherlands','HSE ACOP HSG274 Part 2 · constant-dose Legionella biocide'].map(x=><span className="approval" key={x}>{x}</span>)}</div>
              <h3 className="subhead">Antimicrobial test standards</h3><div className="pill-row">{['EN 1656','EN 13697','EN 13623','EN 14349','EN 16438','EN 1276','EN 1500'].map(x=><span className="pill" key={x}>{x}</span>)}</div>
            </div>
            <div><h3 className="subhead">Tested organisms</h3><p className="lead" style={{fontSize:14}}>Aspergillus brasiliensis, Candida albicans, Escherichia coli, Proteus vulgaris, Salmonella typhimurium, Campylobacter jejuni, Enterococcus hirae, Legionella pneumophila, Pseudomonas aeruginosa and Staphylococcus aureus; also C. difficile, MRSA, adenovirus, poliovirus and norovirus.</p><p className="fine">Full efficacy data file available on request.</p></div>
          </div>
          <h3 className="subhead">Pack sizes</h3><div className="pill-row">{['500 ml trigger','1 L','5 L','10 L','20 L','1,000 L IBC'].map(x=><span className="pill" key={x}>{x}</span>)}</div>
        </div>
      </section>
      <section className="product-section" id="saleem">
        <div className="wrap"><div className="product-head"><div><Label>02 · Everyday personal hygiene</Label><h2 className="product-name">Saleem</h2></div><p className="lead">45 ml all-natural, alcohol-free sanitiser. Portable care for skin, home and the things people touch every day.</p></div>
          <div className="product-layout"><div className="product-art"><Photo name="saleem-spray.png" alt="Saleem portable sanitiser spray"/></div><div>
            <div className="pill-row"><span className="pill">45 ml</span><span className="pill">0% alcohol</span><span className="pill">All natural</span><span className="pill">99.9% germs eliminated on contact</span><span className="pill">Child & pet safe</span></div>
            <h3 className="subhead">A gentle, multipurpose formula</h3><ul className="list">{['Free from alcohol, harsh chemicals, dyes and fragrances.','Profile claims safe for daily use on skin, children, toys, pet accessories, household surfaces and electronics without irritation.','Eliminates 99.9% of bacteria, viruses and mould on contact.','Food safe: can be sprayed directly on fruit and vegetables, especially berries, to reduce surface microbes and extend freshness; no rinse.','Makeup-brush-safe: removes bacteria and impurities without damaging bristles.','Breaks down to water and oxygen with no residue or harmful by-products.','Use in the kitchen, bathroom, office, car and gym.'].map(x=><li key={x}>{x}</li>)}</ul>
            <p className="lead" style={{fontSize:14,marginTop:18}}>Laboratory efficacy testing. Available in pharmacies and gas stations across Kuwait. Scientific details on request.</p>
          </div></div>
          <div className="image-row"><Photo name="saleem-home.png" alt="Saleem safety in everyday home context"/><Photo name="saleem-produce.png" alt="Fresh produce for Saleem food-safe use"/><Photo name="makeup-brush.png" alt="Makeup brush care use case"/></div>
        </div>
      </section>
      <section className="product-section saleem-wipes-section" id="saleem-wipes">
        <div className="wrap">
          <div className="product-head">
            <div><Label>03 · Waterless personal hygiene</Label><h2 className="product-name">Saleem<br/>Wet Wipes</h2></div>
            <p className="lead">A little clean, wherever you go. Natural sanitizer wipes for every moment of life on the move.</p>
          </div>
          <div className="product-layout wipes-intro">
            <div className="product-art wipes-hero-art"><Photo name="saleem-wipes-slim-frosted.jpg" alt="Original Saleem Wet Wipes slim frosted-clear pouch packaging" className="wipes-hero-image"/></div>
            <div>
              <Label>Clean beyond the shower</Label>
              <h3 className="subhead wipes-tagline">No water. No rinse. Just freshness.</h3>
              <p className="lead" style={{fontSize:15}}>Saleem Wet Wipes are natural sanitizer wipes for everyday cleanups at home, in your bag and wherever life takes you. Inspired by Saleem spray, they carry the same alcohol-free sanitizer positioning, with antibacterial and antiviral performance and 99.99% germ-kill. Each resealable pouch is built to be carried, opened and used in seconds.</p>
              <div className="pill-row"><span className="pill">99.99% of germs killed</span><span className="pill">Antibacterial & antiviral</span><span className="pill">Alcohol-free · all natural</span><span className="pill">Resealable pouch</span></div>
              <h3 className="subhead">From everyday wipe to full-body freshness</h3>
              <p className="lead" style={{fontSize:15}}>Designed for body cleansing without water or rinsing, the wipes remove sweat and surface dirt, reduce odour through cleansing and leave a non-sticky finish. They offer a shower-free refresh after the gym, on a long flight, in the desert or at the beach. Saleem is positioned as a premium, functional personal hygiene solution—not a conventional wet wipe or baby wipe—and brings sanitizer-grade confidence to the whole body.</p>
              <p className="fine">The product concept states that Saleem Wipes completed all required testing and are approved by the Ministry of Health.</p>
            </div>
          </div>

          <h3 className="subhead">The original Saleem packaging</h3>
          <p className="lead" style={{fontSize:15}}>Slim pouch and flat-pack formats are shown in the supplied frosted-clear and metallic-silver packaging. The original package artwork is presented unchanged.</p>
          <div className="wipes-pack-grid">
            {saleemWipesFormats.map(([file,caption])=><figure className="wipes-pack-card" key={file}><Photo name={file} alt={`Original Saleem Wet Wipes packaging: ${caption}`} className="wipes-pack-image"/><figcaption>{caption}</figcaption></figure>)}
          </div>

          <div className="split wipes-pack-details">
            <div>
              <h3 className="subhead">Saleem Active XL</h3>
              <p className="lead" style={{fontSize:15}}>A full-body cleansing wipe for when shower facilities are unavailable. Each individually wrapped, single-use wipe measures 30 × 60 cm and uses a thick, soft, durable material.</p>
              <Photo name="saleem-wipes-xl-sachet.jpg" alt="Original Saleem Active XL individually wrapped sachet packaging" className="wipes-detail-image"/>
            </div>
            <div>
              <h3 className="subhead">Saleem Everyday</h3>
              <p className="lead" style={{fontSize:15}}>A regular-size body wipe for convenient daily freshness. Each wipe measures 15 × 20 cm; packs contain 20 or 30 wipes and use resealable, portable packaging for frequent use.</p>
              <Photo name="saleem-wipes-everyday-pouch.jpg" alt="Original Saleem Everyday resealable pouch packaging" className="wipes-detail-image"/>
            </div>
          </div>
          <div className="wipes-pack-grid wipes-pack-grid-secondary">
            <figure className="wipes-pack-card"><Photo name="saleem-wipes-xl-and-refill.jpg" alt="Original Saleem XL sachet shown with the larger multi-pack" className="wipes-pack-image"/><figcaption>Single large wipe and multi-pack</figcaption></figure>
            <figure className="wipes-pack-card"><Photo name="saleem-wipes-everyday-pack.jpg" alt="Original Saleem Everyday pack with individual wipes" className="wipes-pack-image"/><figcaption>Everyday wipes in a resealable pack</figcaption></figure>
          </div>
          <p className="fine">Each individual sachet holds one large wet wipe. The larger pack is a zip bag containing several individually wrapped wipes.</p>

          <h3 className="subhead">A reusable case, with refill pouches</h3>
          <p className="lead" style={{fontSize:15}}>The product concept pairs the wipes with a refillable case: buy the case once, then restock it with Saleem Wipes refill pouches. The Adult Collection is described as a clean, minimal design in soft, modern colours for a desk, bag or wherever wipes are needed. The Kids Collection uses bright colour combinations, easy-to-spot details and an attachment for backpacks and strollers. Choose a case, add a Saleem pouch, then replace the pouch when empty.</p>

          <h3 className="subhead">Key features</h3>
          <div className="wipes-feature-grid">
            {[['Waterless','No water and no rinsing.'],['Cleansing','Removes sweat and surface dirt.'],['Odour reduction','Freshness through cleansing.'],['Alcohol-free','Natural sanitizer positioning.'],['Soft and durable','Premium wipe material.'],['Non-sticky','Leaves a clean finish.'],['Fragrance-free option','For sensitive preferences.'],['For men and women','Convenient personal care.']].map(([title,copy])=><article className="card" key={title}><h3>{title}</h3><p>{copy}</p></article>)}
          </div>

          <h3 className="subhead">Made for everyday moments</h3>
          <div className="wipes-occasion-grid">
            {[
              ['Gym & fitness','Post-workout cleansing when a shower is unavailable.','XL / Daily'],
              ['Camping & outdoor activities','Hiking, desert trips and camping when water is limited.','XL / Daily'],
              ['Travel','Long flights, road trips and airport transfers.','XL / Daily'],
              ['Motorcycling & adventure','Long rides, off-road trips and outdoor adventures.','XL / Daily'],
              ['Sports','Padel, tennis, football, running, cycling and more. Wipe away sweat and dust between games or before heading home.','XL / Daily'],
              ['Family & outdoor outings','Freshen hands and arms at picnics, parks and school runs. Use as directed, with adult supervision for children.','Daily'],
              ['Beach & marine activities','Refresh after swimming, boating and beach visits; remove sweat and salt.','XL / Daily'],
              ['Everyday hygiene','Freshen up at work, between meetings or before social occasions.','Daily'],
              ['Outdoor & field workers','Practical cleansing during long shifts in hot environments.','XL / Daily'],
            ].map(([title,copy,format],i)=><article className="wipes-occasion" key={title}><span className="number">0{i+1} / {format}</span><h4>{title}</h4><p>{copy}</p></article>)}
          </div>
          <div className="wipes-moment-gallery" aria-label="Saleem Wet Wipes moments and uses">
            {saleemWipesMoments.map(([file,caption])=><figure key={file}><Photo name={file} alt={`Saleem Wet Wipes: ${caption.toLowerCase()}`} className="wipes-moment-image"/><figcaption>{caption}</figcaption></figure>)}
          </div>

          <div className="split wipes-commercial">
            <div><h3 className="subhead">Who it is made for</h3><p className="lead" style={{fontSize:15}}>Gym members, athletes, campers, travelers, motorcycle riders, chalet visitors, outdoor workers, office employees, families and everyday consumers. Corporate customers are an additional opportunity for recurring supply.</p></div>
            <div><h3 className="subhead">Distribution opportunity</h3><p className="lead" style={{fontSize:15}}>Retail (B2C) target channels listed in the product concept: Boutiqaat, pharmacies, supermarkets, sporting-goods stores, camping-supply stores, petrol stations, convenience stores, e-commerce and motorcycle-accessory stores.</p><p className="lead" style={{fontSize:15}}>Corporate (B2B) target channels: gyms, sports clubs, airlines, hotels and resorts, camping operators, oil and gas companies, construction companies, corporate wellness programs and sporting-event organizers.</p></div>
          </div>
          <div className="wipes-launch">
            <Label>Opportunity & launch approach</Label>
            <p>The product concept identifies Kuwait and the GCC as relevant markets because of the hot climate, active fitness lifestyles, and camping and chalet culture. It proposes Saleem Active XL as the hero format and Saleem Everyday for frequent repeat purchases. Together with the reusable case and refill pouches, the range is intended to support consumer sales and recurring corporate supply.</p>
          </div>
        </div>
      </section>
      <section className="product-section" id="prorid">
        <div className="wrap"><div className="product-head"><div><Label>04 · Dental & orthodontic care</Label><h2 className="product-name">Prorid</h2></div><p className="lead">A natural, alcohol-free formula for clear aligners, retainers and night guards. A clear routine for clear devices.</p></div>
          <div className="product-layout"><div className="product-art"><Photo name="prorid-cleanser.png" alt="Prorid aligner cleanser and clear dental aligner"/></div><div>
            <div className="pill-row"><span className="pill">5-minute soak</span><span className="pill">99.9% odour-causing bacteria eliminated</span><span className="pill">0% alcohol</span><span className="pill">100% biodegradable</span><span className="pill">Halal</span></div>
            <h3 className="subhead">Clean devices. A fresher feel.</h3><ul className="list">{['Naturally cleans and whitens clear aligners, retainers and night guards, removing stains in five minutes.','Removes unpleasant odours, freshens breath and eliminates 99.9% of odour-causing bacteria without irritation.','Suitable for devices and cases; gentle and safe for the mouth in line with medical quality standards.','Works without harsh chemicals, protects devices and helps extend their life.','Scientifically tested, biodegradable and eco-friendly.','Recommended by thousands of satisfied users; sold in dental clinics and pharmacies across Kuwait.'].map(x=><li key={x}>{x}</li>)}</ul>
            <h3 className="subhead">Simple five-minute instructions</h3><ol className="list"><li>Pour one capful into a container.</li><li>Add 100 ml water.</li><li>Immerse aligner and soak 5 minutes.</li></ol>
            <p className="fine">getprorid.com · Efficacy lab-confirmed; details on request.</p>
          </div></div>
          <div style={{marginTop:26}}><a className="btn" href="https://getprorid.com" target="_blank" rel="noreferrer">Visit getprorid.com <ArrowUpRight size={15}/></a></div>
        </div>
      </section>
      <section className="product-section" id="thabit">
        <div className="wrap"><div className="product-head"><div><Label>05 · Fragrance care</Label><h2 className="product-name">Thabit</h2></div><p className="lead">The primer for scent. Not a deodorant. Not a perfume. The invisible foundation for lasting fragrance.</p></div>
          <div className="product-layout"><div className="product-art" style={{padding:0}}><Photo name="thabit-ritual.jpg" alt="Thabit fragrance primer as part of a fragrance ritual" style={{width:'100%',height:350,objectFit:'cover'}}/></div><div>
            <h3 className="subhead" style={{marginTop:0}}>A foundation for fragrance</h3><p className="lead" style={{fontSize:15}}>GCC heat and humidity speed evaporation. Skin oils can distort top notes, while food, smoke and sweat odours cling to skin and clothing. People may reapply expensive perfumes three to four times daily. Thabit is a preparatory mist that resets skin and fabric before perfume.</p>
            <div className="card-grid" style={{gridTemplateColumns:'1fr'}}><article className="card"><span className="number">01 / NEUTRALISE</span><h3>Odour neutralisation</h3><p>Removes odour-causing residue.</p></article><article className="card"><span className="number">02 / BALANCE</span><h3>Surface balancing</h3><p>Returns skin to natural comfort so fragrance stays true.</p></article><article className="card"><span className="number">03 / CONDITION</span><h3>Moisture conditioning</h3><p>Glycerin and aloe improve adhesion and slow scent fade.</p></article></div>
          </div></div>
          <div className="split" style={{marginTop:45}}><div><h3 className="subhead">The ritual</h3><ol className="list"><li>Spray pulse points or clothing.</li><li>Wait 10–15 seconds.</li><li>Apply your favourite perfume.</li></ol></div><div><h3 className="subhead">Made for your fragrance, not over it</h3><ul className="list"><li>Alcohol-free feel; no dryness.</li><li>Non-sticky, invisible finish.</li><li>Neutralises odour, never masks.</li><li>Works with oud, musk, florals and fresh scents.</li><li>Safe for skin and luxury fabrics; invisible and weightless.</li></ul></div></div>
          <div className="image-row"><Photo name="thabit-on-the-go.jpg" alt="Thabit fragrance care on the go"/><Photo name="thabit-home.jpg" alt="Thabit fragrance primer at home"/><Photo name="thabit-ritual.jpg" alt="Thabit as part of a fragrance ritual"/></div>
        </div>
      </section>
      <section className="section" id="sectors">
        <div className="wrap"><SectionTitle eyebrow="Applications" title="One science. Many operating realities." lead="RID Solutions Formula is applied across these settings with the concentration and delivery method designed for the site."/>
          <div className="sector-grid">{sectors.map(([title,copy])=><article className="sector" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
          <div className="image-row" style={{marginTop:34}}><Photo name="water-treatment.jpg" alt="Water treatment visual"/><Photo name="greenhouse-crops.jpg" alt="Agricultural crop field"/><Photo name="poultry-farm.jpg" alt="Poultry farm"/><Photo name="pool-water.jpg" alt="Swimming pool water"/><Photo name="cruise-ship.jpg" alt="Cruise ship"/><Photo name="drinking-water.jpg" alt="Clean drinking water"/></div>
        </div>
      </section>
      <section className="section" id="case-study" style={{background:'#e9e5da'}}>
        <div className="wrap case"><div><Label>Field study · Al Qassim, Saudi Arabia</Label><h2 className="heading">Protecting the date palm, from the inside out.</h2>
          <p className="lead">Saudi Arabia is a leading date-producing region. The red palm weevil (Rhynchophorus ferrugineus) is the region's most destructive date-palm pest. Its larvae tunnel deep in trunks, often unseen until serious damage or collapse.</p>
          <p className="lead">The RID team conducted field tests on infested farms, identified infested palms, used tree-specific protocols, then repeatedly monitored and tested. Trials confirmed Formula kills red palm weevils in infested palms, giving growers an eco-friendly way to protect trees, harvest and livelihood.</p>
          <h3 className="subhead">Why growers choose Formula</h3><ul className="list"><li>Field-proven efficacy.</li><li>Residue-free/Zerya-certified, with no harmful residue on dates or soil.</li><li>Breaks down to water and oxygen and is safe for workers and farm environment.</li><li>Non-corrosive and compatible with irrigation/spraying equipment.</li><li>Also disinfects irrigation lines, tanks and post-harvest washing water.</li></ul><p className="fine">Detailed trial data available on request.</p>
        </div><div><Photo name="date-palm-farm.jpg" alt="Date palm farm in Al Qassim" className="photo"/><Photo name="red-palm-weevil.jpg" alt="Red palm weevil, Rhynchophorus ferrugineus" className="photo" style={{height:190,marginTop:12,objectFit:'cover'}}/></div></div>
      </section>
      <section className="section" id="evidence">
        <div className="wrap"><SectionTitle eyebrow="Performance & field evidence" title="Designed to replace trade-offs." lead="The profile compares RID Solutions Formula with common conventional disinfectant classes across safety, materials, ease of use, application and environmental impact."/>
          <div className="compare-wrap"><table className="compare"><thead><tr><th>Measure</th><th>RID Solutions Formula</th><th>Quats</th><th>Chlorine compounds</th><th>Alcohols</th></tr></thead><tbody>
            <tr><th>Safety</th><td>No throat/nose irritation at dose levels; no toxic gases or harmful by-products.</td><td>Toxic residues; skin/lung irritation; heavily regulated.</td><td>Skin/respiratory irritation, pungent; toxic gas risk if mixed with acids; asthma risk.</td><td>Toxic/flammable; irritates and dries skin.</td></tr>
            <tr><th>Materials</th><td>Non-corrosive at ready-to-use strength; compatible with many materials.</td><td>May discolour; foam/oily films.</td><td>Corrosive and discolouring.</td><td>May damage plastics and seals.</td></tr>
            <tr><th>Ease of use</th><td>Ready to use, no wiping; no colour, taste or odour; three-year stable shelf life.</td><td>Require wiping/dilution.</td><td>Unstable; often needs accurate dilution and wiping in food areas.</td><td>Evaporates rapidly with strong odour/taste.</td></tr>
            <tr><th>Application</th><td>Dosing, spray, fog or manual.</td><td>Spray/fog.</td><td>Spray/fog.</td><td>Spray.</td></tr>
            <tr><th>Environment</th><td>Fully biodegradable into water and oxygen.</td><td>Slow biodegradation and wastewater issues.</td><td>Partly biodegradable depending on composition.</td><td>Biodegradable.</td></tr>
          </tbody></table></div>
          <div className="evidence"><div><b>London 2012</b><p>2,500+ Olympic athletes protected. Ice-bath water passed 64 tests/day with zero reported athlete infections.</p></div>
            <div><b>Poultry · two years / 16 sheds</b><p>Treated drinking water reduced mortality and added 8–10 tonnes of weight gain per crop, with 1,500+ extra birds per crop.</p></div>
            <div><b>Grower field reports</b><p>Growers switching from chlorine dioxide report better irrigation-water quality with very little maintenance and no pH control needed.</p></div>
          </div>
          <div className="split" style={{marginTop:45}}><div><Photo name="fresh-produce.jpg" alt="Fresh produce under water" className="photo"/></div><div><Photo name="technical-support.jpg" alt="RID technical support and scientific work" className="photo"/></div></div>
        </div>
      </section>
      <section className="section" style={{background:'#eae6dc'}} id="industries">
        <div className="wrap"><SectionTitle eyebrow="Who we serve" title="Built for professional, industrial and consumer hygiene."/><div className="sector-grid">{industries.map(([title,copy])=><article className="sector" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></div>
      </section>
      <section className="section" id="partnerships">
        <div className="wrap"><div className="split"><div><Label>Achievements & partnerships</Label><h2 className="heading">Trust built in the field.</h2></div><div><ul className="list">
          <li><b>Food & Beverage:</b> Pick; Dhahia Juice (18 Kuwait branches, 15 Saudi branches); Alpha Cafe (Kuwait and Saudi Arabia); Toby's Estate.</li>
          <li><b>Fitness:</b> Oxygen Gym, Flare Fitness and Platinum Gym.</li><li><b>Recreation:</b> Finalising a Future Kid Company contract for Bay Zero, described in the profile as Kuwait's largest aqua park.</li>
          <li><b>Aviation:</b> Contracted by Kuwait Airways for aircraft disinfection during COVID-19.</li><li><b>Agriculture:</b> Successful red-palm-weevil trials in Al Qassim; field trials underway on farms in Kuwait and Saudi Arabia.</li>
          <li><b>Dental & retail:</b> Prorid sold in dental clinics and pharmacies across Kuwait; Saleem in pharmacies and gas stations nationwide.</li>
        </ul></div></div>
          <div className="logo-grid">{partners.map(([file,name])=><Photo key={file} name={file} alt={`${name} partner logo`}/>)}</div>
        </div>
      </section>
      <section className="section" id="approvals" style={{background:'#e9e5da'}}>
        <div className="wrap split"><div><Label>Approvals & credentials</Label><h2 className="heading">Recognised standards. Local understanding.</h2>
          <div className="approval-grid">{['MOH · Kuwait Ministry of Health','FDA · US Food & Drug Administration','EPA · Kuwait Environment Public Authority','MEWA · Saudi Ministry of Environment, Water & Agriculture','NSF/ANSI/CAN 60','Zerya','Halal','ISO 9001'].map(x=><span className="approval" key={x}>{x}</span>)}</div>
          <p className="fine">Specific approvals and certifications apply to the products and uses described in the company profile.</p>
        </div>
          <div><h3 className="subhead" style={{marginTop:0}}>Why partner with RID Solutions</h3><div className="card-grid" style={{gridTemplateColumns:'1fr 1fr'}}>
            {[['Science first','Research-led, lab-tested, recognised standards.'],['Safe by design','Non-toxic, non-corrosive, residue-free for people, animals, food and equipment.'],['Truly sustainable','Breaks down to water and oxygen, with no harmful by-products, chlorine or alcohol.'],['Lower total cost','Less downtime and chemical use, longer shelf life, no neutralisation chemicals.'],['Local expertise','Kuwait base and regulatory know-how in Kuwait and Saudi Arabia.'],['Complete support','Assessment, equipment, training and ongoing monitoring.']].map(([a,b])=><article className="card" key={a}><h3>{a}</h3><p>{b}</p></article>)}
          </div></div>
        </div>
      </section>
      <section className="section contact" id="contact">
        <div className="wrap">
          <div className="split"><div><Label>Contact RID Solutions</Label><h2 className="heading">Let’s find the right solution for your site.</h2><p className="lead">Talk directly with our team about your operation, product needs or technical information.</p>
            <a className="btn" href="tel:+96560076543">Call +965 60076543 <ArrowUpRight size={15}/></a></div>
            <div className="contact-grid" style={{gridTemplateColumns:'1fr',gap:10,marginTop:0}}>
              <div className="contact-item"><span className="mono">Telephone</span><a href="tel:+96560076543">+965 60076543</a></div>
              <div className="contact-item"><span className="mono">Email</span><a href="mailto:ceo@rid-solutions.com">ceo@rid-solutions.com</a></div>
              <div className="contact-item"><span className="mono">Website</span><a href="https://www.rid-solutions.com" target="_blank" rel="noreferrer">www.rid-solutions.com</a></div>
              <div className="contact-item"><span className="mono">Office</span><div>B8 Tower, 6th Floor, Unit 5,<br/>Ahmed Al Jaber Street, Sharq, Kuwait.</div></div>
            </div>
          </div>
          <div className="contact-form-wrap">
            <h3 className="subhead">Send an enquiry</h3>
            <p className="form-note">This form opens a draft addressed to ceo@rid-solutions.com in your email app. Review the message and send it there.</p>
            <form className="contact-form" onSubmit={openEmailDraft}>
              <div className="contact-form-fields">
                <label>Name<input name="name" autoComplete="name" required /></label>
                <label>Email<input name="email" type="email" autoComplete="email" required /></label>
                <label className="form-wide">Organization (optional)<input name="organization" autoComplete="organization" /></label>
                <label className="form-wide">How can we help?<textarea name="message" rows={5} required /></label>
              </div>
              <div className="form-footer">
                <button className="btn" type="submit">Prepare email <ArrowUpRight size={15}/></button>
                <span className="fine">Your message stays in your email app until you choose to send it.</span>
              </div>
            </form>
          </div>
          <div className="anchor-nav" aria-label="Explore company profile sections">{[['Company','#company'],['Vision & values','#vision'],['Services','#what-we-do'],['Formula','#formula'],['Saleem spray','#saleem'],['Saleem Wet Wipes','#saleem-wipes'],['Prorid','#prorid'],['Thabit','#thabit'],['Applications','#sectors'],['Al Qassim study','#case-study'],['Evidence','#evidence'],['Industries','#industries'],['Partnerships','#partnerships'],['Approvals','#approvals']].map(([a,b])=><a key={a} href={b}>{a}</a>)}</div>
        </div>
      </section>
      <footer className="footer"><div className="wrap footer-inner"><img src={img('rid-logo.png')} alt="RID mark" className="footer-mark"/><span>RID Solutions · Research In Development · Established 2020</span><a href="#home">Back to top ↑</a></div></footer>
    </main>
  );
}

export default App;
