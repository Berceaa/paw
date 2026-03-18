import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { useSearchParams } from "react-router-dom";

const PRODUCTS = [
  {
    id: 1,
    title: "Rope Tug Toy",
    description: "Durable braided rope toy perfect for interactive play and strengthening your dog's teeth.",
    price: "$12.99",
    category: "Toys",
    subCategory: "Rope Toys",
    image: "https://cdn.discordapp.com/attachments/1022587695597355038/1479155917227425875/IMG-20260214-WA0014.jpg?ex=69b58ecc&is=69b43d4c&hm=328370e593321b6d5f3057400ec1f1a7ee2ee7a228a5464abc681f39d5ec3341&",
  },
  {
    id: 2,
    title: "Golden Retriever Puppy",
    description: "Playful and energetic, this friendly companion loves cuddles and outdoor adventures.",
    price: "$499.00",
    category: "Pets",
    subCategory: "Dogs",
    image: "https://cdn.discordapp.com/attachments/1022587695597355038/1479155847958495383/IMG-20260214-WA0011.jpg?ex=69ab02bb&is=69a9b13b&hm=59296e7759ac024bb1532a368c86a2503e069610c3d2314cbfd5844ae37f08a1&",
  },
  {
    id: 3,
    title: "Feather Wand Cat Toy",
    description: "Stimulates your cat's natural hunting instincts with colorful feathers on a flexible wand.",
    price: "$8.49",
    category: "Cats",
    subCategory: "Cat Toys",
    image: "https://cdn.discordapp.com/attachments/1022587695597355038/1479155917227425875/IMG-20260214-WA0014.jpg?ex=69ab02cc&is=69a9b14c&hm=aa735e8949471483c48f4364780e528d536abaed73ca892b6b5a86f2e0d217b0&",
  },
  {
    id: 4,
    title: "Squeaky Ball Set",
    description: "Set of 3 squeaky rubber balls in different sizes, great for fetch and solo play.",
    price: "$9.99",
    category: "Toys",
    subCategory: "Squeaky Toys",
    image: "https://placehold.co/400x300/FFF7EF/953017?text=Squeaky+Balls",
  },
  {
    id: 14,
    title: "Persian Cat",
    description: "Calm and affectionate Persian cat, ideal for apartment living and gentle families.",
    price: "$350.00",
    category: "Cats",
    subCategory: "Cat Toys",
    image: "https://placehold.co/400x300/FED8AA/953017?text=Persian+Cat",
  },
  {
    id: 13,
    title: "Persian Cat",
    description: "Calm and affectionate Persian cat, ideal for apartment living and gentle families.",
    price: "$350.00",
    category: "Cats",
    subCategory: "Cat Toys",
    image: "https://placehold.co/400x300/FED8AA/953017?text=Persian+Cat",
  },
  {
    id: 15,
    title: "Persian Cat",
    description: "Calm and affectionate Persian cat, ideal for apartment living and gentle families.",
    price: "$350.00",
    category: "Cats",
    subCategory: "Cat Toys",
    image: "https://placehold.co/400x300/FED8AA/953017?text=Persian+Cat",
  },
  {
    id: 5,
    title: "Persian Cat",
    description: "Calm and affectionate Persian cat, ideal for apartment living and gentle families.",
    price: "$350.00",
    category: "Cats",
    subCategory: "Cat Toys",
    image: "https://placehold.co/400x300/FED8AA/953017?text=Persian+Cat",
  },
];

const MENU = [
  { label: "All", items: [] },
  { label: "Toys", items: ["Rope Toys", "Squeaky Toys", "Chew Toys"] },
  { label: "Pets", items: ["Dogs", "Cats", "Fish"] },
  { label: "Cats", items: ["Cat Toys", "Cat Trees", "Cat Food"] },
];

const CATEGORIES = ["All", "Toys", "Pets", "Cats"];

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

    const [searchParams] = useSearchParams();

    useEffect(() => {
    const cat = searchParams.get("category");
    const sub = searchParams.get("sub");
    if (cat) setActiveCategory(cat);
    if (sub) setActiveSub(sub);
    }, [searchParams]);

    useEffect(() => {
    const cat = searchParams.get("category");
    const sub = searchParams.get("sub");
    const search = searchParams.get("search");
    if (cat) setActiveCategory(cat);
    if (sub) setActiveSub(sub);
    if (search) setQuery(search);
    }, [searchParams]);


    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [activeSub, setActiveSub] = useState<string | null>(null);
    const toggleMenu = (label: string) => setOpenMenu((prev) => prev === label ? null : label);

    const filtered = PRODUCTS
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => !activeSub || p.subCategory === activeSub)
    .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

    const [cartOpen, setCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState<{id: number, title: string, price: string, image: string, qty: number}[]>([]);
    const [paymentMethod, setPaymentMethod] = useState("card");

    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);

    const addToCart = (product: typeof PRODUCTS[0]) => {
    setCartItems(prev => {
        const existing = prev.find(item => item.id === product.id);
        if (existing) return prev.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item);
        return [...prev, { id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 }];
    });
    };

    const removeFromCart = (id: number) => setCartItems(prev => prev.filter(item => item.id !== id));

    const updateQty = (id: number, qty: number) => {
    if (qty < 1) return removeFromCart(id);
    setCartItems(prev => prev.map(item => item.id === id ? {...item, qty} : item));
    };

    const totalPrice = cartItems.reduce((acc, item) => {
    const price = parseFloat(item.price.replace("$", ""));
    return acc + price * item.qty;
    }, 0);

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
                <button
                onClick={() => setCartOpen(true)}
                className="relative w-10 h-10 flex items-center justify-center rounded-full bg-[rgba(254,216,170)] border border-[rgb(252,188,121)] shadow-[inset_0px_0.5px_0px_1px_rgb(255,247,239),_0px_2px_4px_-2px_rgba(242,113,40,0.3)] hover:bg-[#ffdeb3] transition-all duration-200 cursor-pointer flex-shrink-0"
                >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#953017" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                </svg>
                {cartItems.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#953017] text-white text-[10px] font-bold flex items-center justify-center">
                    {cartItems.reduce((a, i) => a + i.qty, 0)}
                    </span>
                )}
                </button>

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
        
        <div className="absolute inset-0 w-full h-fit flex flex-col items-center px-6">
            <div className="mt-42 w-full max-w-[1200px] flex flex-row gap-8 px-5 items-start z-10 max-md:px-0">

            {/* SIDEBAR - doar pe desktop */}
            <aside className="hidden lg:flex flex-col w-[240px] flex-shrink-0 rounded-2xl border border-[#ebebeb] bg-white overflow-hidden sticky top-28 self-start">
                {MENU.map((item, i) => (
                <div key={item.label} className={i !== 0 ? "border-t border-[#f0eeec]" : ""}>
                    <button
                    onClick={() => {
                        setActiveCategory(item.label);
                        setActiveSub(null);
                        toggleMenu(item.label);
                    }}
                    className={`w-full flex flex-row items-center justify-between px-4 py-3.5 text-left transition-all duration-200 cursor-pointer
                        ${activeCategory === item.label ? "bg-[#FFF7EF]" : "hover:bg-[#FFF7EF]"}`}
                    >
                    <span className={`text-[12px] font-semibold tracking-wider uppercase transition-colors duration-200
                        ${activeCategory === item.label ? "text-[#953017]" : "text-[#241F1B] hover:text-[#953017]"}`}>
                        {item.label}
                    </span>
                    {item.items.length > 0 && (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={openMenu === item.label ? "#953017" : "#b5b0ad"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                        className={`transition-transform duration-300 flex-shrink-0 ${openMenu === item.label ? "rotate-90" : ""}`}>
                        <polyline points="9 18 15 12 9 6" />
                        </svg>
                    )}
                    </button>
                    <div className={`flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${openMenu === item.label ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="flex flex-col pb-2">
                        {item.items.map((sub) => (
                        <a key={sub} onClick={() => setActiveSub(sub)}
                            className={`px-5 py-2 text-[13px] font-normal cursor-pointer transition-all duration-150
                            ${activeSub === sub ? "text-[#953017] bg-[#FFF7EF]" : "text-[#534D49] hover:text-[#953017] hover:bg-[#FFF7EF]"}`}>
                            {sub}
                        </a>
                        ))}
                    </div>
                    </div>
                </div>
                ))}
            </aside>

            <div className="flex flex-col gap-10 flex-1 min-w-0">

                {/* MOBILE CATEGORIES - doar pe mobile */}
                <div className="lg:hidden flex flex-col gap-3">
                <div className="flex flex-row flex-wrap gap-2 max-md:items-center max-md:text-center max-md:justify-center">
                    {MENU.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => {
                        setActiveCategory(item.label);
                        setActiveSub(null);
                        toggleMenu(item.label);
                        }}
                        className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border
                        ${activeCategory === item.label
                            ? "bg-[#FED8AA] border-[#FCBC79] text-[#953017] shadow-[inset_0px_0.5px_0px_1px_rgb(255,247,239)]"
                            : "bg-white border-[#dddad8] text-[#241F1B] hover:bg-[#FFF7EF]"
                        }`}
                    >
                        {item.label}
                        {item.items.length > 0 && (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                            className={`transition-transform duration-300 ${openMenu === item.label ? "rotate-90" : ""}`}>
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                        )}
                    </button>
                    ))}
                </div>

                {openMenu && (MENU.find(m => m.label === openMenu)?.items ?? []).length > 0 && (
                    <div className="flex flex-row flex-wrap gap-2 pl-1 max-md:justify-center">
                    {(MENU.find(m => m.label === openMenu)?.items ?? []).map((sub) => (
                        <button
                        key={sub}
                        onClick={() => setActiveSub(sub)}
                        className={`inline-flex items-center h-7 px-3 rounded-full text-[12px] font-medium transition-all duration-200 cursor-pointer border
                            ${activeSub === sub
                            ? "bg-[#FED8AA] border-[#FCBC79] text-[#953017]"
                            : "bg-white border-[#dddad8] text-[#534D49] hover:bg-[#FFF7EF] hover:text-[#953017]"
                            }`}
                        >
                        {sub}
                        </button>
                    ))}
                    </div>
                )}
                </div>

                <div className="w-full max-w-[1200px] flex flex-col gap-10 px-5 max-md:px-0">

                <div id="header" className="flex flex-col gap-2 max-md:items-center">
                    <p className="font-semibold text-[14px] text-[#953017]">Our Products</p>
                    <h1 className="font-semibold text-[42px] leading-[1.15] text-[#241F1B] max-[620px]:text-[32px] max-md:text-center">
                    Shop by Category
                    </h1>
                    <p className="font-normal text-[16px] text-[#534D49] leading-6.5 max-w-md max-[620px]:text-sm max-md:text-center">
                    Browse our curated selection of premium toys, pets, and cat accessories.
                    </p>
                    <div className="relative flex items-center w-full max-w-md">
                    <div className="absolute left-3 text-[#79736f] pointer-events-none">
                        <SearchIcon />
                    </div>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search products.."
                        className="w-full h-10 pl-9 pr-4 rounded-full text-sm text-[#241F1B] font-normal bg-white border border-[#dddad8] placeholder:text-[#79736f] focus:border-[#FFA366] focus:shadow-[inset_0px_0px_8px_0px_rgba(242,113,40,0.15)] outline-none transition-all duration-200"
                    />
                    </div>
                </div>

                <div id="products" className="py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filtered.map((product, index) => {
                    const isFeature = activeCategory === "All" && index === 0;
                    return (
                        <div
                        key={product.id}
                        className="flex flex-col rounded-2xl bg-neutral-50 border border-[rgb(232_232_232)] overflow-hidden transition-all duration-200 hover:-translate-y-0.5"
                        >
                        <div
                            className="relative w-full overflow-hidden flex items-end justify-center"
                            style={{
                            background: `linear-gradient(160deg, rgb(245, 235, 230) 0%, rgb(255, 255, 255) 100%)`,
                            minHeight: "260px",
                            }}
                        >
                            <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover"
                            draggable="false"
                            style={{ maxHeight: "330px" }}
                            />
                            <div className="absolute bottom-3 left-3 flex flex-row items-center gap-1.5 bg-white/80 backdrop-blur-sm px-2.5 py-1.5 rounded-lg shadow-sm">
                            <span className="text-[12px] font-medium text-[#241F1B]">{product.category}</span>
                            </div>
                        </div>

                        <div className="flex flex-row items-center justify-between px-3 pt-3 pb-3 max-md:flex-col max-md:items-start max-md:gap-3">
                            <div className="flex flex-col gap-0.5">
                            <span className="text-[16px] font-semibold text-[#241F1B] leading-snug">{product.title}</span>
                            <span className="text-[14px] font-medium text-[#79736f]">{product.price}</span>
                            </div>
                            <span
                            onClick={() => addToCart(product)}
                            className="inline-flex shrink-0 items-center h-7 px-3 bg-[rgba(254,216,170)] border border-[rgb(252,188,121)] shadow-[inset_0px_0.5px_0px_1px_rgb(255,247,239),_0px_2px_4px_-2px_rgba(242,113,40,0.3),_0px_4px_8px_-4px_rgba(242,113,40,0.3)] hover:bg-[#ffdeb3] transition-all duration-200 cursor-pointer rounded-[99px] text-[12px] font-semibold text-[#953017] select-none active:translate-y-0.5 max-md:h-7.5 max-md:px-4 max-md:text-[14px]"
                            >
                            Add to Cart
                            </span>
                        </div>
                        </div>
                    );
                    })}

                    {filtered.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 gap-3">
                        <p className="text-[#79736f] text-sm font-normal">No products found in this category.</p>
                    </div>
                    )}
                </div>

                </div>
            </div>
            </div>

            {cartOpen && (
            <div
                className="fixed inset-0 bg-black/20 z-[98] backdrop-blur-sm"
                onClick={() => setCartOpen(false)}
            />
            )}

            {/* CART DRAWER */}
            <div className={`fixed top-0 right-0 h-full w-[420px] max-w-full bg-white !z-[99] flex flex-col shadow-[-8px_0px_32px_-8px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-in-out ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>
            
            {/* Header */}
            <div className="flex flex-row items-center justify-between px-6 py-5 border-b border-[#f0eeec]">
                <div className="flex flex-col gap-0.5">
                <span className="text-[18px] font-semibold text-[#241F1B]">Your Cart</span>
                <span className="text-[13px] font-normal text-[#79736f]">{cartItems.reduce((a, i) => a + i.qty, 0)} items</span>
                </div>
                <button onClick={() => setCartOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#FFF7EF] transition-all duration-150 cursor-pointer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#79736f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                </button>
            </div>

            {/* Items */}
            <div className="flex flex-col gap-3 px-6 py-4 overflow-y-auto flex-1">
                {cartItems.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full gap-3">
                    <span className="text-[40px]">🛒</span>
                    <p className="text-[14px] text-[#79736f] font-normal">Your cart is empty</p>
                </div>
                )}
                {cartItems.map(item => (
                <div key={item.id} className="flex flex-row gap-3 items-center p-3 rounded-xl border border-[#f0eeec] bg-[#fafafa]">
                    <img src={item.image} alt={item.title} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <span className="text-[13px] font-semibold text-[#241F1B] truncate">{item.title}</span>
                    <span className="text-[12px] font-medium text-[#79736f]">{item.price}</span>
                    <div className="flex flex-row items-center gap-2 mt-1">
                        <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-6 h-6 rounded-full border border-[#dddad8] flex items-center justify-center text-[#241F1B] hover:bg-[#FFF7EF] hover:border-[#FCBC79] transition-all duration-150 cursor-pointer text-sm">−</button>
                        <span className="text-[13px] font-semibold text-[#241F1B] w-4 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-6 h-6 rounded-full border border-[#dddad8] flex items-center justify-center text-[#241F1B] hover:bg-[#FFF7EF] hover:border-[#FCBC79] transition-all duration-150 cursor-pointer text-sm">+</button>
                    </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 transition-all duration-150 cursor-pointer flex-shrink-0">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#e05252" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                    </button>
                </div>
                ))}
            </div>

            {/* Payment + Checkout */}
            {cartItems.length > 0 && (
                <div className="flex flex-col gap-4 px-6 py-5 border-t border-[#f0eeec]">
                
                {/* Payment method */}
                <div className="flex flex-col gap-2">
                    <span className="text-[12px] font-semibold text-[#534D49] uppercase tracking-wider">Payment Method</span>
                    <div className="flex flex-row gap-2">
                    {["card", "paypal", "cash"].map(method => (
                        <button
                        key={method}
                        onClick={() => setPaymentMethod(method)}
                        className={`flex-1 h-9 rounded-lg text-[12px] font-semibold capitalize border transition-all duration-200 cursor-pointer
                            ${paymentMethod === method
                            ? "bg-[#FED8AA] border-[#FCBC79] text-[#953017] shadow-[inset_0px_0.5px_0px_1px_rgb(255,247,239)]"
                            : "bg-white border-[#dddad8] text-[#534D49] hover:bg-[#FFF7EF]"
                            }`}
                        >
                        {method === "card" ? "💳 Card" : method === "paypal" ? "🅿️ PayPal" : "💵 Cash"}
                        </button>
                    ))}
                    </div>
                </div>

                {/* Total */}
                <div className="flex flex-row items-center justify-between">
                    <span className="text-[14px] font-normal text-[#534D49]">Total</span>
                    <span className="text-[20px] font-semibold text-[#241F1B]">${totalPrice.toFixed(2)}</span>
                </div>

                {/* Checkout button */}
                <button className="w-full h-11 bg-[#241F1B] text-white text-sm font-semibold rounded-xl cursor-pointer hover:bg-[#3a332e] active:translate-y-0.5 transition-all duration-200">
                    Checkout · ${totalPrice.toFixed(2)}
                </button>

                </div>
            )}
            </div>

            <div className="mt-25 mb-25 max-w-[1200px] w-full h-px bg-black/10 max-md:mt-15 max-md:mb-15 z-10"></div>

            <footer className="pb-10 w-full flex flex-col gap-6 items-center anim-FadeInFromBottom z-10">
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
        </div>


        <div className="fixed left-0 top-0 w-full h-full z-0 bg-cercuri bg-[radial-gradient(circle_1px_at_center,_rgb(254,235,213)_99%,_transparent_100%)] bg-[length:16px_16px] bg-repeat"></div>

      </div>
  );
}