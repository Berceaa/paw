import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const MENU = [
  { label: "All", items: [] },
  { label: "Toys", items: ["Rope Toys", "Squeaky Toys", "Chew Toys"] },
  { label: "Pets", items: ["Dogs", "Cats", "Fish"] },
  { label: "Cats", items: ["Cat Toys", "Cat Trees", "Cat Food"] },
];

export default function Contact() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
        setScrolled(window.scrollY > 5);

        let current = "home";

        sections.forEach((section) => {
          const sectionTop = section.offsetTop - 220;
          const sectionHeight = section.clientHeight;

          if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
          ) {
          current = section.id;
          }
        });

        setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
    <>
      <div className="absolute inset-0 w-full h-full flex flex-col gap-10 items-center justify-start text-[#241F1B] font-inter font-medium selection:bg-[#ffa366] selection:text-white">

         <nav className="fixed top-0 w-full z-[90] flex flex-col">

         {/* TOP BAR */}
         {/* <div className="w-full bg-[#241F1B] flex items-center justify-center px-6 py-2">
            <p className="text-[13px] font-normal text-[#FED8AA]">🐾 Free delivery on orders over <span className="font-semibold text-white">$50</span></p>
         </div> */}

         {/* MAIN NAV */}
         <div className="w-full bg-white border-b border-[#f0eeec] shadow-[0px_1px_4px_0px_rgba(242,113,40,0.08)]">
            <div className="w-full max-w-[1200px] mx-auto flex flex-row items-center gap-4 px-6 py-3">

               {/* Logo */}
               <a href="/">
               <img height={100} width={100} fetchPriority="high" src="/../src/assets/logo.png" className="max-h-7 flex-shrink-0" alt="logo-header" />
               </a>

               {/* Search bar */}
               <div className="relative flex items-center flex-1 max-w-xl max-md:hidden">
               <div className="absolute left-3 text-[#79736f] pointer-events-none">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
               </div>
               <input
               type="text"
               placeholder="Search for products..."
               onKeyDown={(e) => {
                  if (e.key === "Enter") {
                     const val = (e.target as HTMLInputElement).value;
                     if (val.trim()) window.location.href = `/products?search=${val}`;
                  }
               }}
               className="w-full h-10 pl-9 pr-4 rounded-full text-sm text-[#241F1B] font-normal bg-[#fafafa] border border-[#dddad8] placeholder:text-[#79736f] focus:border-[#FFA366] focus:bg-white focus:shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.15)] outline-none transition-all duration-200"
               />
               </div>

               {/* Right side */}
               <div className="flex flex-row items-center gap-3 ml-auto">

               {/* Nav links — desktop */}
               <ul className="flex flex-row gap-0 items-center max-lg:hidden">
                  <li><Link to="/products" className="text-sm font-medium text-[#241F1B] h-9 px-4 inline-flex items-center hover:bg-[rgb(255,247,239)] hover:shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.3)] transition-all duration-200 rounded-full">Products</Link></li>
                  <li><Link to="/contact" className="text-sm font-medium text-[#241F1B] h-9 px-4 inline-flex items-center hover:bg-[rgb(255,247,239)] hover:shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.3)] transition-all duration-200 rounded-full">Contact</Link></li>
               </ul>

               {/* Cart icon */}
               <Link
               to="/products"
               className="relative w-10 h-10 flex items-center justify-center rounded-full bg-[rgba(254,216,170)] border border-[rgb(252,188,121)] shadow-[inset_0px_0.5px_0px_1px_rgb(255,247,239),_0px_2px_4px_-2px_rgba(242,113,40,0.3)] hover:bg-[#ffdeb3] transition-all duration-200 cursor-pointer flex-shrink-0"
               >
               <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#953017" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
               </svg>
               </Link>

               {/* Mobile menu button */}
               <div
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="w-10 h-10 hidden flex-col gap-1 items-center justify-center bg-[rgba(254,216,170)] border border-[rgb(252,188,121)] shadow-[inset_0px_0.5px_0px_1px_rgb(255,247,239)] hover:bg-[#ffdeb3] transition-all duration-200 cursor-pointer rounded-xl max-lg:flex flex-shrink-0"
               >
                  <div className="w-5 h-1 bg-[#ffa366] rounded-full"></div>
                  <div className="w-5 h-1 bg-[#ffa366] rounded-full"></div>
               </div>

               </div>
            </div>

            {/* MEGA MENU — hover dropdown */}
            <div className="w-full border-t border-[#f0eeec] max-lg:hidden">
               <div className="w-full max-w-[1200px] mx-auto flex flex-row px-6">
               {MENU.map((item) => (
                  <div key={item.label} className="relative group">
                     <button className="h-10 px-4 text-[13px] font-semibold uppercase tracking-wide text-[#241F1B] hover:text-[#953017] hover:bg-[#FFF7EF] transition-all duration-200 flex items-center gap-1">
                     {item.label}
                     {item.items.length > 0 && (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                           className="transition-transform duration-200 group-hover:rotate-180">
                           <polyline points="6 9 12 15 18 9" />
                        </svg>
                     )}
                     </button>

                     {item.items.length > 0 && (
                     <div className="absolute top-full left-0 w-48 bg-white border border-[#f0eeec] rounded-xl shadow-[0px_8px_24px_-4px_rgba(0,0,0,0.1)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                        <div className="flex flex-col py-2">
                           {item.items.map((sub) => (
                           <Link key={sub} to={`/products?category=${item.label}&sub=${sub}`}
                              className="px-4 py-2.5 text-[13px] font-normal text-[#534D49] hover:text-[#953017] hover:bg-[#FFF7EF] transition-all duration-150">
                              {sub}
                           </Link>
                           ))}
                        </div>
                     </div>
                     )}
                  </div>
               ))}
               </div>
            </div>
         </div>

         {/* MOBILE MENU */}
         <div className={`w-full bg-white border-b border-[#f0eeec] shadow-sm lg:hidden transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-screen" : "max-h-0"}`}>
            <div className="flex flex-col gap-1 px-4 py-3">
               <div className="relative flex items-center w-full mb-2">
               <div className="absolute left-3 text-[#79736f] pointer-events-none">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
               </div>
               <input type="text" placeholder="Search..." className="w-full h-10 pl-9 pr-4 rounded-full text-sm bg-[#fafafa] border border-[#dddad8] placeholder:text-[#79736f] focus:border-[#FFA366] outline-none transition-all duration-200" />
               </div>
               <Link to="/products" className="text-[15px] text-[#534D49] h-9 px-3 inline-flex items-center rounded-full hover:bg-[rgb(255,247,239)] hover:text-[#953017] transition-all duration-200">Products</Link>
               <Link to="/contact" className="text-[15px] text-[#534D49] h-9 px-3 inline-flex items-center rounded-full hover:bg-[rgb(255,247,239)] hover:text-[#953017] transition-all duration-200">Contact</Link>
            </div>
         </div>

         </nav>

        <main className="absolute inset-0 w-full h-fit flex flex-col items-center z-10 px-6">
          
          <section id="contact" className="mt-50 scroll-mt-30 relative w-full flex flex-row items-start justify-between gap-10 z-10 max-[865px]:flex-col max-w-[1200px] max-[620px]:mt-35">
            
            <div className="flex flex-col items-start h-full justify-between anim-FadeInFromLeft max-[865px]:gap-6">
              <div className="flex flex-col gap-5 items-start h-121 max-[865px]:h-min">
                <p className="font-semibold text-[14px] text-[#953017]">Contact Us</p>
                
                <div className="flex flex-col gap-2 items-start">
                  <h1 className="font-semibold text-[48px] max-w-xl text-start leading-14 text-[#241F1B] max-[620px]:text-[40px] max-[620px]:leading-11 max-[380px]:text-[35px] max-[380px]:leading-10">Get in Touch</h1>
                  <p className="font-normal text-[16px] text-start leading-6.5 text-[#534D49] max-w-md max-[865px]:text-sm max-[865px]:max-w-full">Have a question or special request? Reach out anytime and we’ll be happy to help, quickly and easily.</p>
                </div>
              </div>

              <ul className="flex flex-col gap-2 items-start">
                <li className="flex flex-row gap-2 items-center">
                  <img height={100} width={20} fetchPriority="high" src="/phone-icon.svg" className="max-h-5" draggable="false" alt="phone-icon" />
                  <a className="text-[16px] font-normal text-[#241F1B] max-[865px]:text-sm" href="tel:NR_DE_PUS">+1 (415) 555-0198</a>
                </li>
                <li className="flex flex-row gap-2 items-center">
                  <img height={100} width={20} fetchPriority="high" src="/location-icon.svg" className="max-h-5" draggable="false" alt="location-icon" />
                  <a className="text-[16px] font-normal text-[#241F1B] max-[865px]:text-sm" href="LINK MAPS">Pet Shop, Bucharest, RO 94107</a>
                </li>
              </ul>

            </div>

            <form className="flex flex-col gap-4 items-start px-5 py-4 rounded-lg bg-[#f9f8f8] border border-[#f3f2f1] anim-FadeInFromRight max-[865px]:w-full">
              
              <div className="flex flex-col gap-2 items-start max-[865px]:w-full">
                <p className="text-xs font-normal text-[#534D49]">Name</p>
                <input className="w-110 h-12 px-3 rounded-lg text-sm text-[#241f1b] font-normal bg-white border border-[#dddad8] placeholder:text-[#79736f] focus:border-[#FFA366] outline-0 transition-all duration-250 max-[865px]:w-full" type="text" placeholder="John Smith" aria-errormessage="dDDD" minLength={3} maxLength={45} spellCheck="false" name="name" aria-required="true"/>
              </div>
              
              <div className="flex flex-col gap-2 items-start max-[865px]:w-full">
                <p className="text-xs font-normal text-[#534D49]">Email</p>
                <input className="w-110 h-12 px-3 rounded-lg text-sm text-[#241f1b] font-normal bg-white border border-[#dddad8] placeholder:text-[#79736f] focus:border-[#FFA366] outline-0 transition-all duration-250 max-[865px]:w-full" type="text" placeholder="contact@pawsentials.ro" aria-errormessage="dDDD" minLength={3} maxLength={45} spellCheck="false" name="email" aria-required="true"/>
              </div>
              
              <div className="flex flex-col gap-2 items-start max-[865px]:w-full">
                <p className="text-xs font-normal text-[#534D49]">Message</p>
                <textarea rows={52} maxLength={500} cols={75} className="w-110 h-60 max-h-65 min-h-60 p-3 rounded-lg text-sm text-[#241f1b] font-normal bg-white border border-[#dddad8] placeholder:text-[#79736f] focus:border-[#FFA366] outline-0 transition-all duration-250 max-[865px]:w-full" name="msg" id=""></textarea>
              </div>

              <button className="w-full h-12 bg-[#241F1B] text-sm text-white font-medium rounded-md cursor-pointer active:translate-y-0.5 transition-all duration-250" type="submit">Send Message</button>

            </form>

          </section>

          <div className="mt-25 mb-25 max-w-[1200px] w-full h-px bg-black/10 max-md:mt-15 max-md:mb-15"></div>

          <footer className="pb-10 w-full scroll-mt-30 flex flex-col gap-6 items-center anim-FadeInFromBottom">
            <div className="w-full flex flex-row items-start justify-between max-w-[1200px] rounded-2xl max-md:flex-col max-md:gap-10">

              <div className="flex flex-col gap-3 items-start">
                <img height={100} width={100} fetchPriority="high" src="../src/assets/logo.png" className="w-30" draggable="false" alt="logo-footer" />
                <p className="font-normal text-sm leading-5 text-[#241F1B] max-w-md max-[620px]:text-[14px] max-[380px]:leading-4.5">Premium toys for dogs and cats, designed to keep them active, engaged, and happy every day.</p>
              </div>

              <div className="flex flex-col gap-3 items-start max-md:w-full">
                <p className="text-sm font-normal text-[#534D49]">Pages</p>
                <ul className="flex flex-col gap-2 items-start max-md:w-full">
                  <li className="text-[15px] font-medium text-[#241F1B] hover:translate-x-1 transition-all duration-250 max-md:w-full">
                    <Link to="/">Home Page</Link>
                  </li>
                  <li className="text-[15px] font-medium text-[#241F1B] hover:translate-x-1 transition-all duration-250 max-md:w-full">
                    <Link to="/products">Products</Link>
                  </li>
                  <li className="text-[15px] font-medium text-[#241F1B] hover:translate-x-1 transition-all duration-250 max-md:w-full">
                    <Link to="/contact">Contact</Link>
                  </li>
                </ul>
              </div>

            </div>
          </footer>

        </main>

        <div className="fixed left-0 top-0 w-full h-full z-0 bg-cercuri bg-[radial-gradient(circle_1px_at_center,_rgb(254,235,213)_99%,_transparent_100%)] bg-[length:16px_16px] bg-repeat"></div>

      </div>
    </>
    );
}