
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ShoppingCart,
  ArrowUpRight,
  PhoneCall,
} from "lucide-react";
import { useCart } from "../context/CartContext";

// ======================================================
// NAVIGATION DATA
// ======================================================

const navigationTabs = [
  // COMPANY
  {
    label: "Company",
    href: "/about",
    type: "dropdown",
    links: [
      { label: "Company Profile", href: "/about" },
      { label: "Our Approach", href: "/our-approach" },
      { label: "Certificates & Quality", href: "/certificates" },
      { label: "Mission & Vision", href: "/mission" },
      { label: "Our Team", href: "/team" },
      { label: "Company Culture", href: "/culture" },
      { label: "Gallery", href: "/gallery" },
      { label: "Press Releases", href: "/press-release" },
    ],
  },

  // SERVICES - MEGA MENU
  {
    label: "Services",
    href: "/services",
    type: "mega",
    columns: [
      {
        groups: [
          {
            title: "Mobile App Dev",
            links: [
              {
                label: "Mobile App Development",
                href: "/services/mobile-app-development",
              },
              {
                label: "Android App Dev",
                href: "/services/mobile-app-development",
              },
              {
                label: "iOS App Dev",
                href: "/services/mobile-app-development",
              },
              {
                label: "React Native",
                href: "/services/react-nextjs",
              },
            ],
          },
          {
            title: "Custom Software",
            links: [
              {
                label: "Software Development",
                href: "/services/software-development",
              },
              {
                label: "Custom Solutions",
                href: "/custom-software",
              },
              {
                label: "Fintech Development",
                href: "/fintech-development",
              },
            ],
          },
        ],
      },

      {
        groups: [
          {
            title: "Web & Fullstack",
            links: [
              {
                label: "Web Development",
                href: "/services/web-development",
              },
              {
                label: "React & Next.js",
                href: "/services/react-nextjs",
              },
              {
                label: "MERN Stack",
                href: "/services/mern-stack",
              },
              {
                label: "E-Commerce Dev",
                href: "/services/ecommerce",
              },
            ],
          },
          {
            title: "Enterprise Solutions",
            links: [
              {
                label: "ERP & CRM Solutions",
                href: "/services/erp-crm-solutions",
              },
              {
                label: "UI / UX Design",
                href: "/services/ui-ux-design",
              },
            ],
          },
        ],
      },

      {
        groups: [
          {
            title: "Cloud & Hosting",
            links: [
              {
                label: "VPS Servers",
                href: "/services/vps-servers",
              },
              {
                label: "Dedicated Servers",
                href: "/services/dedicated-servers",
              },
              {
                label: "Cloud Compute",
                href: "/services/cloud-compute",
              },
              {
                label: "Cloud Storage",
                href: "/services/cloud-storage",
              },
              {
                label: "Web Hosting",
                href: "/services/web-hosting",
              },
              {
                label: "Backup & Recovery",
                href: "/services/backup-recovery",
              },
              {
                label: "Server Management",
                href: "/services/server-management",
              },
            ],
          },
        ],
      },

      {
        groups: [
          {
            title: "Marketing & Growth",
            links: [
              {
                label: "Digital Marketing",
                href: "/services/digital-marketing",
              },
              {
                label: "Online Promotion",
                href: "/services/online-promotion",
              },
              {
                label: "Bulk SMS Services",
                href: "/services/bulk-sms",
              },
              {
                label: "Toll-Free & IVR",
                href: "/services/ivr",
              },
            ],
          },
          {
            title: "Web3 & Blockchain",
            links: [
              {
                label: "Blockchain Development",
                href: "/services/blockchain-development",
              },
            ],
          },
        ],
      },
    ],
  },

  // FINTECH
  {
    label: "Fintech",
    href: "/fintech",
  },

  // PORTFOLIO
  {
    label: "Portfolio",
    href: "/portfolio",
  },

  // STORE
  {
    label: "Store",
    href: "/store",
  },

  // CAREERS
  {
    label: "Careers",
    href: "/careers",
  },

  // BLOG
  {
    label: "Blog",
    href: "/blog",
  },

  // CONTACT
  {
    label: "Contact",
    href: "/contact",
  },
];

// ======================================================
// NAVBAR COMPONENT
// ======================================================

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const location = useLocation();
  const { itemCount } = useCart();

  // HANDLE SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // CLOSE MENUS ON ROUTE CHANGE
  useEffect(() => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
  }, [location.pathname]);

  // LOCK MOBILE BODY SCROLL
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // ACTIVE LINK CHECK
  const isActive = (href) => {
    if (href === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === href ||
      location.pathname.startsWith(`${href}/`)
    );
  };

  // CLOSE MENU
  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  // TOGGLE DROPDOWN
  const toggleDropdown = (label) => {
    setOpenDropdown((current) =>
      current === label ? null : label
    );
  };

  // ====================================================
  // MEGA MENU COMPONENT
  // ====================================================

  const MegaMenu = ({ columns, label }) => (
    <div
      className="
        absolute top-full left-0 right-0
        z-[9999]
        border-t-2 border-[#FE7E02]
        border-b border-[#1E2E48]
        rounded-b-2xl
        shadow-[0_25px_60px_rgba(0,0,0,0.9)]
        animate-in fade-in slide-in-from-top-2 duration-200
      "
      style={{
        backgroundColor: "#060D1A",
        opacity: 1,
        isolation: "isolate",
      }}
      onMouseEnter={() => setOpenDropdown(label)}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div className="max-w-[1550px] mx-auto px-6 lg:px-10 py-8 max-h-[75vh] overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {columns.map((column, index) => (
            <div
              key={index}
              className={`
                ${index !== columns.length - 1
                  ? "lg:border-r border-[#1E2E48] lg:pr-6"
                  : ""
                }
              `}
            >
              {column.groups.map((group) => (
                <div
                  key={group.title}
                  className="mb-7 last:mb-0"
                >
                  <h3 className="
                    text-[#FE7E02]
                    text-xs
                    font-extrabold
                    uppercase
                    tracking-widest
                    mb-4
                    flex items-center gap-2
                  ">
                    <span className="
                      w-2 h-2 rounded-full
                      bg-[#FE7E02]
                      shadow-[0_0_10px_#FE7E02]
                    " />

                    {group.title}
                  </h3>

                  <ul className="space-y-2">
                    {group.links.map((link) => (
                      <li key={link.href + link.label}>
                        <Link
                          to={link.href}
                          onClick={closeMenu}
                          className="
                            group
                            flex items-center justify-between
                            text-sm font-medium
                            text-slate-100
                            hover:text-[#FE7E02]
                            transition-all duration-200
                            py-2 px-3
                            rounded-lg
                            hover:bg-[#FFF7ED]
                          "
                        >
                          <span>{link.label}</span>

                          <ArrowUpRight
                            size={14}
                            className="
                              text-[#FE7E02]
                              opacity-0
                              group-hover:opacity-100
                              transition-all
                            "
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}

        </div>
      </div>
    </div>
  );

  // ====================================================
  // MAIN JSX
  // ====================================================

  return (
    <>
      {/* HEADER */}

      <header
        className={`
          fixed top-0 left-0 right-0
          z-[1000] isolate
          transition-all duration-300
          ${isScrolled
            ? "bg-[#060D1A] border-b border-[#1E2E48] shadow-[0_8px_32px_rgba(0,0,0,0.7)] py-0"
            : "bg-[#060D1A] border-b border-[#1E2E48]/60 py-1"
          }
        `}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">

          <div className="
            h-[80px]
            flex items-center
            justify-between
            gap-5
          ">

            {/* LOGO */}

            <Link
              to="/"
              onClick={closeMenu}
              className="
                flex items-center
                shrink-0
                group
                focus:outline-none
              "
              aria-label="Alprocoin Home"
            >
              <img
                src="/Logo.png"
                alt="Alprocoin"
                className="
                  h-16 sm:h-20
                  w-auto
                  object-contain
                  brightness-110
                  group-hover:scale-105
                  transition-transform duration-300
                "
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <span className="
                ml-3
                text-lg
                font-bold
                tracking-tight
                text-white
                hidden sm:inline-block
                whitespace-nowrap
              ">

              </span>
            </Link>

            {/* DESKTOP NAVIGATION */}

            <nav className="
              hidden lg:flex
              flex-1
              items-center
              justify-center
              gap-1 xl:gap-1.5
              h-full
              min-w-0
            ">

              {navigationTabs.map((tab) => {
                const hasDropdown = Boolean(tab.type);

                const active =
                  isActive(tab.href) ||
                  openDropdown === tab.label;

                return (
                  <div
                    key={tab.label}
                    className="
                      relative
                      h-full
                      flex items-center
                      shrink-0
                    "
                    onMouseEnter={() => {
                      if (hasDropdown) {
                        setOpenDropdown(tab.label);
                      }
                    }}
                  >
                    <Link
                      to={tab.href}
                      onClick={() => setOpenDropdown(null)}
                      className={`
                        relative
                        flex items-center
                        gap-1
                        px-2.5 xl:px-3
                        py-2
                        text-[13px] xl:text-[14px]
                        font-semibold
                        whitespace-nowrap
                        transition-all duration-200
                        rounded-lg
                        ${active
                          ? "text-[#FE7E02] bg-white/[0.04]"
                          : "text-slate-300 hover:text-white hover:bg-white/[0.03]"
                        }
                      `}
                    >
                      <span>{tab.label}</span>

                      {hasDropdown && (
                        <ChevronDown
                          size={13}
                          className={`
                            transition-transform duration-200
                            opacity-70
                            ${openDropdown === tab.label
                              ? "rotate-180 text-[#FE7E02]"
                              : ""
                            }
                          `}
                        />
                      )}

                      {active && (
                        <span className="
                          absolute bottom-0
                          left-3 right-3
                          h-[2px]
                          rounded-full
                          bg-[#FE7E02]
                          shadow-[0_0_10px_#FE7E02]
                        " />
                      )}
                    </Link>

                    {/* SIMPLE DROPDOWN */}

                    {tab.type === "dropdown" &&
                      openDropdown === tab.label && (
                        <div
                        className="
                            absolute top-full left-1/2
                            -translate-x-1/2
                            w-[280px]
                            max-h-[70vh]
                            overflow-y-auto
                            custom-scrollbar
                            bg-[#060D1A]
                            border-t-2 border-[#FE7E02]
                            border-x border-b border-[#1E2E48]
                            rounded-b-xl
                            shadow-[0_20px_50px_rgba(0,0,0,0.8)]
                            py-2
                            z-[9999]
                            animate-in fade-in duration-150
                          "
                        onMouseEnter={() =>
                          setOpenDropdown(tab.label)
                        }
                        onMouseLeave={() =>
                          setOpenDropdown(null)
                        }
                      >
                        {tab.links?.map((link) => (
                          <Link
                            key={link.href + link.label}
                            to={link.href}
                            onClick={closeMenu}
                            className="
                                group
                                flex items-center justify-between
                                px-5 py-2.5
                                text-[13.5px]
                                font-medium
                                text-slate-300
                                hover:text-[#FE7E02]
                                hover:bg-white/5
                                transition-colors
                              "
                          >
                            <span>{link.label}</span>

                            <ArrowUpRight
                              size={13}
                              className="
                                  text-[#FE7E02]
                                  opacity-0
                                  group-hover:opacity-100
                                  transition-opacity
                                "
                            />
                          </Link>
                        ))}
                        </div>
                      )}
                  </div>
                );
              })}

            </nav>

            {/* ACTION BUTTONS */}

            <div className="
              flex items-center
              gap-3
              shrink-0
            ">

              {/* CART */}

              <Link
                to="/cart"
                onClick={closeMenu}
                className="
                  relative
                  flex items-center justify-center
                  w-10 h-10
                  rounded-xl
                  border border-[#1E2E48]
                  bg-[#0A1628]/80
                  text-slate-300
                  hover:text-[#FE7E02]
                  hover:border-[#FE7E02]/50
                  hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]
                  transition-all duration-200
                "
                aria-label="Shopping Cart"
              >
                <ShoppingCart size={18} />

                {itemCount > 0 && (
                  <span className="
                    absolute -top-1.5 -right-1.5
                    min-w-[18px] h-[18px]
                    px-1
                    rounded-full
                    bg-[#FE7E02]
                    text-[#060D1A]
                    text-[10px]
                    font-black
                    flex items-center justify-center
                    shadow-[0_0_8px_#FE7E02]
                  ">
                    {itemCount > 99 ? "99+" : itemCount}
                  </span>
                )}
              </Link>

              {/* GET QUOTE */}

              <Link
                to="/contact"
                onClick={closeMenu}
                className="
                  hidden sm:inline-flex
                  items-center gap-2
                  px-4 py-2.5
                  rounded-xl
                  text-xs
                  font-bold
                  uppercase
                  tracking-wider
                  whitespace-nowrap
                  text-slate-950
                  bg-[#FE7E02]
                  hover:bg-cyan-300
                  hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]
                  transition-all duration-200
                  active:scale-95
                "
              >
                <PhoneCall size={14} />
                <span>Get Quote</span>
              </Link>

              {/* MOBILE MENU TOGGLE */}

              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen((prev) => !prev);
                  setOpenDropdown(null);
                }}
                className="
                  lg:hidden
                  w-10 h-10
                  flex items-center justify-center
                  rounded-xl
                  border border-[#1E2E48]
                  bg-[#0A1628]
                  text-white
                  hover:text-[#FE7E02]
                  hover:border-[#FE7E02]
                  transition-colors
                "
                aria-label={
                  isMenuOpen ? "Close menu" : "Open menu"
                }
              >
                {isMenuOpen ? (
                  <X size={20} />
                ) : (
                  <Menu size={20} />
                )}
              </button>

            </div>
          </div>
        </div>

        {/* MEGA MENU DROPDOWN */}

        {navigationTabs.map((tab) =>
          tab.type === "mega" &&
            openDropdown === tab.label &&
            tab.columns ? (
            <MegaMenu
              key={tab.label}
              label={tab.label}
              columns={tab.columns}
            />
          ) : null
        )}

      </header>

      {/* MOBILE NAVIGATION DRAWER */}

      <div
        className={`
          fixed inset-0
          z-[900]
          lg:hidden
          bg-[#060D1A]
          pt-[90px]
          px-5
          overflow-y-auto
          transition-all duration-300
          ${isMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
          }
        `}
      >
        <div className="max-w-xl mx-auto pb-12">

          {/* MOBILE CART BAR */}

          <Link
            to="/cart"
            onClick={closeMenu}
            className="
              flex items-center justify-between
              mb-4
              p-3.5
              rounded-xl
              bg-[#0A1628]
              border border-[#1E2E48]
              text-white
            "
          >
            <span className="
              flex items-center gap-2.5
              font-semibold
              text-sm
              text-slate-100
            ">
              <ShoppingCart
                size={18}
                className="text-[#FE7E02]"
              />

              Shopping Cart
            </span>

            <span className="
              text-xs
              px-2.5 py-0.5
              rounded-full
              bg-[#FE7E02]
              text-[#060D1A]
              font-bold
            ">
              {itemCount} Items
            </span>
          </Link>

          {/* MOBILE NAVIGATION LINKS */}

          <nav className="flex flex-col space-y-1">

            {navigationTabs.map((tab) => {
              const hasDropdown = Boolean(tab.type);
              const isOpen = openDropdown === tab.label;

              return (
                <div
                  key={tab.label}
                  className="
                    border-b border-[#1E2E48]/50
                    last:border-0
                  "
                >
                  {hasDropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          toggleDropdown(tab.label)
                        }
                        className={`
                          w-full
                          flex items-center justify-between
                          py-3.5 px-2
                          text-sm
                          font-semibold
                          transition-colors
                          ${isOpen
                            ? "text-[#FE7E02]"
                            : "text-slate-100"
                          }
                        `}
                      >
                        <span>{tab.label}</span>

                        <ChevronDown
                          size={16}
                          className={`
                            transition-transform duration-200
                            ${isOpen
                              ? "rotate-180 text-[#FE7E02]"
                              : "opacity-60"
                            }
                          `}
                        />
                      </button>

                      {/* MOBILE ACCORDION BODY */}

                      <div
                        className={`
                          overflow-hidden
                          transition-all duration-300
                          ${isOpen
                            ? "max-h-[1500px] opacity-100 pb-3"
                            : "max-h-0 opacity-0"
                          }
                        `}
                      >
                        <div className="
                          bg-[#0A1628]/90
                          border border-[#1E2E48]
                          rounded-xl
                          p-3
                          space-y-3
                        ">

                          {tab.columns ? (
                            tab.columns.map(
                              (column, cIdx) => (
                                <div
                                  key={cIdx}
                                  className="space-y-2"
                                >
                                  {column.groups.map(
                                    (group) => (
                                      <div key={group.title}>
                                        <h4 className="
                                          text-[#FE7E02]
                                          text-[10px]
                                          font-extrabold
                                          uppercase
                                          tracking-widest
                                          my-1.5
                                        ">
                                          {group.title}
                                        </h4>

                                        <div className="
                                          grid grid-cols-1
                                          gap-1 pl-2
                                        ">
                                          {group.links.map(
                                            (link) => (
                                              <Link
                                                key={
                                                  link.href +
                                                  link.label
                                                }
                                                to={link.href}
                                                onClick={closeMenu}
                                                className="
                                                  py-1.5
                                                  text-xs
                                                  font-medium
                                                  text-slate-300
                                                  hover:text-[#FE7E02]
                                                "
                                              >
                                                {link.label}
                                              </Link>
                                            )
                                          )}
                                        </div>
                                      </div>
                                    )
                                  )}
                                </div>
                              )
                            )
                          ) : (
                            <div className="
                              flex flex-col space-y-1
                            ">
                              {tab.links?.map((link) => (
                                <Link
                                  key={
                                    link.href + link.label
                                  }
                                  to={link.href}
                                  onClick={closeMenu}
                                  className="
                                    flex items-center justify-between
                                    py-2 px-3
                                    text-xs
                                    font-medium
                                    text-slate-300
                                    hover:text-[#FE7E02]
                                    hover:bg-white/5
                                    rounded-lg
                                  "
                                >
                                  <span>{link.label}</span>

                                  <ArrowUpRight
                                    size={12}
                                    className="text-[#FE7E02]"
                                  />
                                </Link>
                              ))}
                            </div>
                          )}

                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={tab.href}
                      onClick={closeMenu}
                      className={`
                        block
                        py-3.5 px-2
                        text-sm
                        font-semibold
                        transition-colors
                        ${isActive(tab.href)
                          ? "text-[#FE7E02]"
                          : "text-slate-100 hover:text-[#FE7E02]"
                        }
                      `}
                    >
                      {tab.label}
                    </Link>
                  )}
                </div>
              );
            })}

          </nav>

          {/* MOBILE FOOTER CTA */}

          <div className="
            mt-6
            p-4
            rounded-xl
            bg-[#0A1628]
            border border-[#1E2E48]
          ">
            <p className="
              text-xs
              font-bold
              text-white
              mb-1
            ">
              Need Custom Software?
            </p>

            <p className="
              text-[11px]
              text-slate-400
              mb-3
            ">
              Talk directly with our development team today.
            </p>

            <Link
              to="/contact"
              onClick={closeMenu}
              className="
                inline-flex
                items-center justify-center
                w-full
                py-2.5
                rounded-lg
                text-xs
                font-bold
                uppercase
                tracking-wider
                bg-[#FE7E02]
                text-slate-950
                hover:bg-cyan-300
                transition-colors
              "
            >
              Contact Us Now
            </Link>
          </div>

        </div>
      </div>

      {/* HEADER SPACER */}

      <div className="h-[80px]" />
    </>
  );
};

export default Navbar;
