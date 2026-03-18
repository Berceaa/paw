import { useState, useEffect } from "react";
// import { Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";

const MENU = [
  { label: "All", items: [] },
  { label: "Toys", items: ["Rope Toys", "Squeaky Toys", "Chew Toys"] },
  { label: "Pets", items: ["Dogs", "Cats", "Fish"] },
  { label: "Cats", items: ["Cat Toys", "Cat Trees", "Cat Food"] },
];

function App() {
  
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

  // ==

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
                  <li><a href="#about" className="text-sm font-medium text-[#241F1B] h-9 px-4 inline-flex items-center hover:bg-[rgb(255,247,239)] hover:shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.3)] transition-all duration-200 rounded-full">About Us</a></li>
                  <li><a href="#faq" className="text-sm font-medium text-[#241F1B] h-9 px-4 inline-flex items-center hover:bg-[rgb(255,247,239)] hover:shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.3)] transition-all duration-200 rounded-full">FAQ</a></li>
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
               <a href="#about" className="text-[15px] text-[#534D49] h-9 px-3 inline-flex items-center rounded-full hover:bg-[rgb(255,247,239)] hover:text-[#953017] transition-all duration-200">About Us</a>
               <a href="#faq" className="text-[15px] text-[#534D49] h-9 px-3 inline-flex items-center rounded-full hover:bg-[rgb(255,247,239)] hover:text-[#953017] transition-all duration-200">FAQ</a>
               <Link to="/products" className="text-[15px] text-[#534D49] h-9 px-3 inline-flex items-center rounded-full hover:bg-[rgb(255,247,239)] hover:text-[#953017] transition-all duration-200">Products</Link>
               <Link to="/contact" className="text-[15px] text-[#534D49] h-9 px-3 inline-flex items-center rounded-full hover:bg-[rgb(255,247,239)] hover:text-[#953017] transition-all duration-200">Contact</Link>
            </div>
         </div>

         </nav>

         <main className="absolute inset-0 w-full h-fit flex flex-col items-center z-10 px-6">

            <section id="hero" className="mt-42 scroll-mt-30 relative w-full flex flex-col gap-10 items-start z-10 max-w-[1200px] max-[620px]:mt-35">

               <div className="flex flex-row items-center justify-between w-full max-[1100px]:flex-col">

                  <div className="flex flex-col gap-3 items-start text-start max-[1100px]:text-center max-[1100px]:items-center">
                     <div className="flex flex-col gap-2 items-start anim-FadeInFromBottom max-[1100px]:text-center max-[1100px]:items-center">
                        <p className="font-semibold text-[14px] text-[#953017]">Pet Toys & More</p>
                        <h1 className="font-semibold text-[56px] leading-16 max-w-lg text-[#241F1B] max-[620px]:text-[40px] max-[620px]:leading-11 max-[380px]:text-[35px] max-[380px]:leading-10">Premium toys for dogs & cats</h1>
                        <p className="font-normal text-[17px] leading-6.5 text-[#534D49] max-w-md max-[620px]:text-[14px] max-[380px]:leading-4.5">Premium toys for dogs and cats, designed to keep them active, engaged, and happy every day.</p>
                     </div>

                     <ul className="mt-3 flex flex-row gap-2 items-center max-[620px]:flex-col max-[520px]:w-full anim-FadeInFromBottom-2">
                        <li>
                           <Link to="/products" className="inline-flex items-center h-10.5 px-5 bg-[rgba(254,216,170)] border border-[rgb(252,188,121)] shadow-[inset_0px_0.5px_0px_1px_rgb(255,247,239),_0px_2px_4px_-2px_rgba(242,113,40,0.3),_0px_4px_8px_-4px_rgba(242,113,40,0.3)] hover:bg-[#ffdeb3] hover:shadow-[inset_0px_1px_0px_0px_rgb(255,247,239),_0px_2px_4px_-2px_rgba(242,113,40,0.3),_0px_4px_8px_-4px_rgba(242,113,40,0.3)] transition-all duration-200 cursor-pointer rounded-[99px] max-[520px]:w-full max-[520px]:justify-center text-md font-medium text-[#953017]">Browse Products</Link>
                        </li>
                        <li>
                           <Link to="/contact" className="inline-flex items-center h-10.5 px-5 bg-transparent hover:bg-[rgba(254,216,170,.5)] transition-all duration-200 cursor-pointer rounded-[99px] max-[520px]:w-full max-[520px]:justify-center text-md font-medium text-[#534D49]">Contact Us</Link>
                        </li>
                     </ul>

                     <div className="mt-10 flex flex-col gap-2 items-start max-[520px]:gap-3 max-[520px]:mt-5 max-[520px]:items-center anim-FadeInFromBottom-3">
                        <p className="font-medium text-[16px] text-[#534D49]">Trusted by 10,000+ pet owners</p>
                        <div className="flex flex-row gap-2 items-center max-[320px]:flex-col max-[320px]:gap-1">
                           <div className="flex flex-row gap-1">
                              <svg className="fill-yellow-500 w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox={"0 0 24 24"}><path d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"></path></svg>
                              <svg className="fill-yellow-500 w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox={"0 0 24 24"}><path d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"></path></svg>
                              <svg className="fill-yellow-500 w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox={"0 0 24 24"}><path d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"></path></svg>
                              <svg className="fill-yellow-500 w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox={"0 0 24 24"}><path d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"></path></svg>
                              <svg className="fill-yellow-500 w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox={"0 0 24 24"}><path d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"></path></svg>
                           </div>
                           <p className="text-sm font-regular">4.2/5 <span className="text-[#79736F]">(45k) reviews</span></p>
                        </div>
                     </div>

                  </div>

                  <div className="relative flex items-center z-10 anim-FadeInFromRight">
                     <span className="anim-moveTag-1 absolute left-14 bottom-30 inline-flex items-center h-8 px-3 rounded-full bg-[#FFF7EF] text-[14px] text-[#953017] shadow-[inset_0px_0px_4px_0px_rgba(242,113,40,0.3),inset_0px_0px_4px_0px_rgba(242,113,40,0.3)] z-20 max-[580px]:hidden">Toy #1</span>
                     <span className="anim-moveTag-2 absolute left-70 bottom-10 inline-flex items-center h-8 px-3 rounded-full bg-[#FFF7EF] text-[14px] text-[#791D9C] shadow-[inset_0px_0px_4px_0px_rgba(193,78,243,0.3),inset_0px_0px_4px_0px_rgba(193,78,243,0.3)] z-20 max-[580px]:hidden">Jucarie</span>
                     <img height={100} width={100} fetchPriority="high" className="relative w-130 z-10 mt-10" src="../src/assets/hero-dog.png" draggable="false" alt="dog" />
                  </div>

               </div>

            </section>

            <section id="about" className="mt-40 scroll-mt-30 relative flex flex-col gap-2 items-center anim-FadeInFromBottom max-md:mt-20">
               <p className="font-semibold text-[14px] text-[#953017]">About Us</p>
               <h1 className="font-semibold text-[48px] max-w-xl text-center leading-14 text-[#241F1B] max-[620px]:text-[40px] max-[620px]:leading-11 max-[380px]:text-[35px] max-[380px]:leading-10">Toughtful pet toys for everyday joy</h1>
               <p className="mt-3 font-normal text-[16px] text-center leading-6.5 text-[#534D49] max-w-xl max-[620px]:text-[14px] max-[380px]:leading-4.5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta veniam illum impedit, in a non laborum incidunt ut suscipit! Deleniti alias incidunt neque ex culpa sed corporis earum consequuntur quis! lore</p>

               <img height={100} width={100} fetchPriority="high" className="absolute -left-25 top-24 w-12 rotate-15 anim-moveLaba max-md:hidden" draggable="false" src="/../src/assets/paw.png" alt="paw" />
               <img height={100} width={100} fetchPriority="high" className="absolute -right-20 bottom-0 w-8 -rotate-15 anim-moveLaba-2 max-md:hidden" draggable="false" src="/../src/assets/paw-2.png" alt="paw" />
            </section>

            <div className="mt-25 mb-25 max-w-[620px] w-full h-px bg-black/10 max-md:mt-15 max-md:mb-15 anim-FadeInFromBottom"></div>

            <section id="faq" className="w-full scroll-mt-30 flex flex-col gap-6 items-center">
               <div className="relative flex flex-col gap-2 items-center anim-FadeInFromBottom">
                  <p className="font-semibold text-[14px] text-[#953017] z-20">FAQ</p>
                  <h1 className="font-semibold text-[48px] max-w-xl text-center z-20 leading-14 text-[#241F1B] max-[620px]:text-[40px] max-[620px]:leading-11 max-[380px]:text-[35px] max-[380px]:leading-10">Frequently Asked Questions</h1>
                  <p className="absolute left-1/2 top-1/2 -translate-1/2 text-[#953017] text-[200px] rotate-10 opacity-10 z-10 pointer-events-none">?</p>
               </div>

               <div className="grid grid-cols-3 gap-3 w-[1200px] max-xl:w-full">

                  <div className="h-35 col-span-2 rounded-2xl bg-[#FFF7EF] border border-[rgb(254,235,213)] max-xl:col-span-3 max-xl:h-min max-xl:pb-3">
                     <div className="flex flex-col gap-2 items-start text-start pl-3 pt-3 pr-0.5">
                        <div className="flex flex-row gap-2 items-center max-md:flex-wrap">
                           <div className="w-10 h-10 flex items-center justify-center text-[#953017] text-xl font-bold rounded-lg bg-[rgba(254,235,213,.5)] shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.15)]">?</div>
                           <h1 className="font-medium text-lg text-[rgb(36,31,37)] max-[460px]:text-[16px] max-[460px]:leading-4.5 max-[460px]:text-[16px] max-[460px]:leading-4.5">Cum pot comanda online dasd as dasdasd djhasbhdj?</h1>
                        </div>
                        <p className="text-[#534D49] font-normal text-sm">Acutalizezi wishlist-ul cu produsele dorite, ne trimiti codul generat de wishlist prin intermediul formularului din sectiunea de contact. Te vom contacta inapoi pe e-mail sau telefonic</p>
                     </div>
                  </div>

                  <div className="h-35 col-span-1 rounded-2xl bg-[#FFF7EF] border border-[rgb(254,235,213)] max-xl:col-span-3 max-xl:h-min max-xl:pb-3">
                     <div className="flex flex-col gap-2 items-start text-start pl-3 pt-3 pr-0.5">
                        <div className="flex flex-row gap-2 items-center max-md:flex-wrap">
                           <div className="w-10 h-10 flex items-center justify-center text-[#953017] text-xl font-bold rounded-lg bg-[rgba(254,235,213,.5)] shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.15)]">?</div>
                           <h1 className="font-medium text-lg text-[rgb(36,31,37)] max-[460px]:text-[16px] max-[460px]:leading-4.5">Cum pot comanda online?</h1>
                        </div>
                        <p className="text-[#534D49] font-normal text-sm">Cauti produsele dorite. Vezi numarul minim pe care il poti cumpara. Adaugi in wishlist. Salvezi numarul comenzii si il prezinti in magazinul fizic.</p>
                     </div>
                  </div>

                  <div className="h-35 col-span-1 rounded-2xl bg-[#FFF7EF] border border-[rgb(254,235,213)] max-xl:col-span-3 max-xl:h-min max-xl:pb-3">
                     <div className="flex flex-col gap-2 items-start text-start pl-3 pt-3 pr-0.5">
                        <div className="flex flex-row gap-2 items-center max-md:flex-wrap">
                           <div className="w-10 h-10 flex items-center justify-center text-[#953017] text-xl font-bold rounded-lg bg-[rgba(254,235,213,.5)] shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.15)]">?</div>
                           <h1 className="font-medium text-lg text-[rgb(36,31,37)] max-[460px]:text-[16px] max-[460px]:leading-4.5">Cum pot comanda online?</h1>
                        </div>
                        <p className="text-[#534D49] font-normal text-sm">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsum soluta voluptate.</p>
                     </div>
                  </div>

                  <div className="h-35 col-span-1 rounded-2xl bg-[#FFF7EF] border border-[rgb(254,235,213)] max-xl:col-span-3 max-xl:h-min max-xl:pb-3">
                     <div className="flex flex-col gap-2 items-start text-start pl-3 pt-3 pr-0.5">
                        <div className="flex flex-row gap-2 items-center max-md:flex-wrap">
                           <div className="w-10 h-10 flex items-center justify-center text-[#953017] text-xl font-bold rounded-lg bg-[rgba(254,235,213,.5)] shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.15)]">?</div>
                           <h1 className="font-medium text-lg text-[rgb(36,31,37)] max-[460px]:text-[16px] max-[460px]:leading-4.5">Cum pot comanda online?</h1>
                        </div>
                        <p className="text-[#534D49] font-normal text-sm">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsum soluta voluptate.</p>
                     </div>
                  </div>

                  <div className="h-35 col-span-1 rounded-2xl bg-[#FFF7EF] border border-[rgb(254,235,213)] max-xl:col-span-3 max-xl:h-min max-xl:pb-3">
                     <div className="flex flex-col gap-2 items-start text-start pl-3 pt-3 pr-0.5">
                        <div className="flex flex-row gap-2 items-center max-md:flex-wrap">
                           <div className="w-10 h-10 flex items-center justify-center text-[#953017] text-xl font-bold rounded-lg bg-[rgba(254,235,213,.5)] shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.15)]">?</div>
                           <h1 className="font-medium text-lg text-[rgb(36,31,37)] max-[460px]:text-[16px] max-[460px]:leading-4.5">Cum pot comanda online?</h1>
                        </div>
                        <p className="text-[#534D49] font-normal text-sm">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsum soluta voluptate.</p>
                     </div>
                  </div>

                  <div className="h-35 col-span-3 rounded-2xl bg-[#FFF7EF] border border-[rgb(254,235,213)] max-xl:col-span-3 max-xl:h-min max-xl:pb-3">
                     <div className="flex flex-col gap-2 items-start text-start pl-3 pt-3 pr-0.5">
                        <div className="flex flex-row gap-2 items-center max-md:flex-wrap">
                           <div className="w-10 h-10 flex items-center justify-center text-[#953017] text-xl font-bold rounded-lg bg-[rgba(254,235,213,.5)] shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.15)]">?</div>
                           <h1 className="font-medium text-lg text-[rgb(36,31,37)] max-[460px]:text-[16px] max-[460px]:leading-4.5">Cum pot comanda online?</h1>
                        </div>
                        <p className="text-[#534D49] font-normal text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut velit eaque quas quos quis maiores at magnam autem beatae. Cum deserunt quia, exercitationem eaque inventore odit voluptatibus. Quae, veniam explicabo.</p>
                     </div>
                  </div>

               </div>
            </section>

            <div className="mt-25 mb-25 max-w-[1200px] w-full h-px bg-black/10 max-md:mt-15 max-md:mb-15"></div>

            <footer className="pb-10 w-full scroll-mt-30 flex flex-col gap-6 items-center anim-FadeInFromBottom">
               <div className="w-full flex flex-row items-start justify-between max-w-[1200px] rounded-2xl max-md:flex-col max-md:gap-10">

                  <div className="flex flex-col gap-3 items-start">
                     <img height={100} width={100} fetchPriority="high" src="/../src/assets/logo.png" className="w-30" draggable="false" alt="logo-footer" />
                     <p className="font-normal text-sm leading-5 text-[#241F1B] max-w-md max-[620px]:text-[14px] max-[380px]:leading-4.5">Premium toys for dogs and cats, designed to keep them active, engaged, and happy every day.</p>
                  </div>

                  <div className="flex flex-col gap-3 items-start max-md:w-full">
                     <p className="text-sm font-normal text-[#534D49]">Pages</p>
                     <ul className="flex flex-col gap-2 items-start max-md:w-full">
                        <li className="text-[15px] font-medium text-[#241F1B] hover:translate-x-1 transition-all duration-250 max-md:w-full">
                           <a href="#about">About Us</a>
                        </li>
                        <li className="text-[15px] font-medium text-[#241F1B] hover:translate-x-1 transition-all duration-250 max-md:w-full">
                           <a href="#faq">FAQ</a>
                        </li>
                        <li className="text-[15px] font-medium text-[#241F1B] hover:translate-x-1 transition-all duration-250 max-md:w-full">
                           <Link to="/products">Products</Link>
                        </li>
                        {/* <li className="text-[15px] font-medium text-[#241F1B] hover:translate-x-1 transition-all duration-250 max-md:w-full">
                           <a href="./Shops.tsx">Shops</a>
                        </li> */}
                        <li className="text-[15px] font-medium text-[#241F1B] hover:translate-x-1 transition-all duration-250 max-md:w-full">
                           <a href="./Contact.tsx">Contact</a>
                        </li>
                     </ul>
                  </div>

               </div>
            </footer>

         </main>

         <div className="fixed left-0 top-0 w-full h-full z-0 bg-cercuri bg-[radial-gradient(circle_1px_at_center,_rgb(254,235,213)_99%,_transparent_100%)] bg-[length:16px_16px] bg-repeat"></div>

      </div>

    </>
  )
}


export default App