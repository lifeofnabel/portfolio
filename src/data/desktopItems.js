export const desktopItems = [
  {
    id: "readme",
    title: "Readme.txt",
    icon: "📄",
    fileType: "txt",
    x: 8,
    y: 10,
    content: {
      en: {
        subtitle: "about me",
        text: "Hi, I’m Nabil. I build digital ideas with a mix of creativity, structure and curiosity. I like turning simple concepts into useful and playful products. This desktop space is a small map of my work, interests and direction.",
        points: [
          "creative digital projects",
          "design, code and product ideas",
          "playful but structured thinking",
          "open to many kinds of work"
        ]
      },
      de: {
        subtitle: "über mich",
        text: "Hi, ich bin Nabil. Ich baue digitale Ideen mit einer Mischung aus Kreativität, Struktur und Neugier. Ich mag es, einfache Konzepte in nützliche und verspielte Produkte zu verwandeln. Dieser Desktop-Bereich ist eine kleine Karte meiner Arbeit, Interessen und Richtung.",
        points: [
          "kreative digitale Projekte",
          "Design, Code und Produktideen",
          "verspielt, aber strukturiert",
          "offen für viele Einsatzbereiche"
        ]
      }
    }
  },

  {
    id: "spotify",
    title: "Spotify",
    icon: "🎵",
    fileType: "url",
    x: 84,
    y: 7,
    content: {
      en: {
        subtitle: "what i listen to",
        text: "A small window into my music taste and mood.",
        links: [
          {
            label: "Open Spotify",
            href: "https://open.spotify.com/user/11129196244?si=009faa7d879e42a9"
          }
        ]
      },
      de: {
        subtitle: "musik",
        text: "Ein kleiner Blick auf meinen Musikgeschmack und meine Stimmung.",
        links: [
          {
            label: "Spotify öffnen",
            href: "https://open.spotify.com/user/11129196244?si=009faa7d879e42a9"
          }
        ]
      }
    }
  },

  {
    id: "instagram",
    title: "Instagram",
    icon: "📸",
    fileType: "url",
    x: 80,
    y: 22,
    content: {
      en: {
        subtitle: "visual side",
        text: "A more personal and visual layer of my world.",
        links: [
          {
            label: "Open Instagram",
            href: "https://www.instagram.com/lifeofnabel"
          }
        ]
      },
      de: {
        subtitle: "visuelle seite",
        text: "Eine persönlichere und visuellere Seite meiner Welt.",
        links: [
          {
            label: "Instagram öffnen",
            href: "https://www.instagram.com/lifeofnabel"
          }
        ]
      }
    }
  },

  {
    id: "cv",
    title: "Resume 26Q1.pdf",
    icon: "📘",
    fileType: "pdf",
    x: 47,
    y: 36,
    autoOpen: true,
    content: {
      en: {
        subtitle: "curriculum vitae",
        text: "My resume with background, experience and direction.",
        links: [
          {
            label: "Open Resume",
            href: "/assets/Resume 26Q1.pdf"
          }
        ]
      },
      de: {
        subtitle: "lebenslauf",
        text: "Mein Lebenslauf mit Hintergrund, Erfahrung und Richtung.",
        links: [
          {
            label: "Lebenslauf öffnen",
            href: "/assets/Resume 26Q1.pdf"
          }
        ]
      }
    }
  },

  {
    id: "contact",
    title: "Contact",
    icon: "✉️",
    fileType: "mail",
    x: 46,
    y: 59,
    content: {
      en: {
        subtitle: "say hello",
        text: "If you want to collaborate, ask something or build something together, send me a message.",
        links: [
          {
            label: "Send Email",
            href: "mailto:yourmail@example.com"
          }
        ]
      },
      de: {
        subtitle: "kontakt",
        text: "Wenn du zusammenarbeiten, etwas fragen oder gemeinsam etwas bauen willst, schreib mir einfach.",
        links: [
          {
            label: "E-Mail senden",
            href: "mailto:yourmail@example.com"
          }
        ]
      }
    }
  },

  {
    id: "projects",
    title: "Projects",
    icon: "🗂️",
    fileType: "folder",
    x: 73,
    y: 70,
    content: {
      en: {
        subtitle: "selected work",
        text: "Some projects are already taking shape, others are still becoming. This is the area where ideas slowly turn into systems, tools and real products.",
        sections: [
          {
            title: "In Progress",
            items: [
              "Qrder",
              "Qlocker",
              "Qoucher",
              "Desktop portfolio website"
            ]
          },
          {
            title: "Creative Work",
            items: [
              "Poster concepts",
              "Menus and layouts",
              "Brand and visual ideas"
            ]
          },
          {
            title: "Next",
            items: [
              "Dedicated project pages",
              "Cleaner case studies",
              "More polished product concepts"
            ]
          }
        ]
      },
      de: {
        subtitle: "ausgewählte Projekte",
        text: "Einige Projekte nehmen schon Form an, andere entstehen noch. Hier werden Ideen langsam zu Systemen, Tools und echten Produkten.",
        sections: [
          {
            title: "In Arbeit",
            items: [
              "Qrder",
              "Qlocker",
              "Qoucher",
              "Desktop-Portfolio-Webseite"
            ]
          },
          {
            title: "Kreative Arbeit",
            items: [
              "Poster-Konzepte",
              "Menüs und Layouts",
              "Branding- und visuelle Ideen"
            ]
          },
          {
            title: "Als Nächstes",
            items: [
              "Eigene Projektseiten",
              "Sauberere Case Studies",
              "Reifere Produktkonzepte"
            ]
          }
        ]
      }
    }
  },

  {
    id: "github",
    title: "GitHub",
    icon: "💻",
    fileType: "url",
    x: 12,
    y: 78,
    content: {
      en: {
        subtitle: "code and experiments",
        text: "Projects, code, experiments and technical traces.",
        links: [
          {
            label: "Open GitHub",
            href: "https://github.com/lifeofnabel"
          }
        ]
      },
      de: {
        subtitle: "code und experimente",
        text: "Projekte, Code, Experimente und technische Spuren.",
        links: [
          {
            label: "GitHub öffnen",
            href: "https://github.com/lifeofnabel"
          }
        ]
      }
    }
  }
];