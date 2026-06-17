import type { Category, Comment, Post } from "./types";

export const siteConfig = {
  name: "PhysiQuest",
  description:
    "Accessible physics explainers on cosmology, astronomy, quantum mechanics, black holes, gravitational waves, space exploration, and emerging technology.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
};

export const categories: Category[] = [
  {
    slug: "physics",
    name: "Physics",
    description: "Core ideas, experiments, and concepts that shape modern physical science.",
    color: "#1d7a8c"
  },
  {
    slug: "cosmology",
    name: "Cosmology",
    description: "The origin, structure, expansion, and fate of the universe.",
    color: "#5f4bb6"
  },
  {
    slug: "astronomy",
    name: "Astronomy",
    description: "Planets, stars, galaxies, telescopes, and the discoveries they reveal.",
    color: "#b75d2a"
  },
  {
    slug: "quantum-mechanics",
    name: "Quantum Mechanics",
    description: "Matter, measurement, uncertainty, and the strange logic of the small.",
    color: "#c53d73"
  },
  {
    slug: "particle-physics",
    name: "Particle Physics",
    description: "Fields, forces, accelerators, and the particles beneath ordinary matter.",
    color: "#30715d"
  },
  {
    slug: "black-holes",
    name: "Black Holes",
    description: "Gravity at its most extreme, from event horizons to accretion disks.",
    color: "#2f3d56"
  },
  {
    slug: "gravitational-waves",
    name: "Gravitational Waves",
    description: "Ripples in spacetime and the observatories that listen for cosmic collisions.",
    color: "#7c5a12"
  },
  {
    slug: "space-exploration",
    name: "Space Exploration",
    description: "Missions, instruments, and human efforts to explore beyond Earth.",
    color: "#9d3f34"
  },
  {
    slug: "emerging-tech",
    name: "Emerging Technologies",
    description: "Quantum devices, fusion, detectors, and physics-led technologies.",
    color: "#3862a3"
  }
];

const articleImages = {
  physics:
    "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1400&q=80",
  cosmology:
    "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1400&q=80",
  astronomy:
    "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1400&q=80",
  quantum:
    "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=1400&q=80",
  particle:
    "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=1400&q=80",
  blackHole:
    "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=1400&q=80",
  waves:
    "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1400&q=80",
  space:
    "https://images.unsplash.com/photo-1517976547714-720226b864c1?auto=format&fit=crop&w=1400&q=80",
  tech:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80"
};

export const posts: Post[] = [
  {
    slug: "how-physics-builds-a-map-of-reality",
    title: "How Physics Builds a Map of Reality",
    subtitle: "A guided introduction to the habits that make physics powerful.",
    excerpt:
      "A starter explainer showing how observation, models, prediction, and revision work together in physical science.",
    category: "physics",
    tags: ["models", "experiments", "scientific method"],
    status: "published",
    featured: true,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-01",
    readingMinutes: 4,
    image: articleImages.physics,
    imageAlt: "A chalkboard filled with physics equations and diagrams.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder article explains physics as the craft of building reliable maps of nature. The finished version should use stories, examples, and visuals instead of long derivations."
      },
      {
        heading: "Why it matters",
        body:
          "Readers should leave with a clear sense of how physicists connect simple assumptions to measurable consequences."
      }
    ]
  },
  {
    slug: "dark-energy-and-the-expanding-universe",
    title: "Dark Energy and the Expanding Universe",
    subtitle: "What it means when space itself changes with time.",
    excerpt:
      "A skeletal cosmology article about expansion, distance, redshift, and the mystery behind cosmic acceleration.",
    category: "cosmology",
    tags: ["dark energy", "expansion", "redshift"],
    status: "published",
    featured: true,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-03",
    readingMinutes: 5,
    image: articleImages.cosmology,
    imageAlt: "A colorful star field and galaxy cluster in deep space.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder should later become a story-first guide to cosmic expansion and why dark energy is inferred from observations."
      },
      {
        heading: "Visual learning hook",
        body:
          "Use an expanding grid or raisin-bread analogy carefully, noting where the analogy helps and where it breaks."
      }
    ]
  },
  {
    slug: "what-new-telescopes-teach-us-about-exoplanets",
    title: "What New Telescopes Teach Us About Exoplanets",
    subtitle: "How light reveals worlds we cannot visit.",
    excerpt:
      "A placeholder astronomy piece on transit observations, spectra, atmospheres, and planetary discovery.",
    category: "astronomy",
    tags: ["exoplanets", "telescopes", "spectroscopy"],
    status: "published",
    featured: false,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-05",
    readingMinutes: 4,
    image: articleImages.astronomy,
    imageAlt: "Earth seen from space above clouds and ocean.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder introduces the idea that tiny changes in starlight can reveal orbiting planets."
      },
      {
        heading: "Reader takeaway",
        body:
          "The final article should help readers understand why indirect evidence can still be strong evidence."
      }
    ]
  },
  {
    slug: "quantum-superposition-without-the-mystique",
    title: "Quantum Superposition Without the Mystique",
    subtitle: "A plain-language route into one of physics' strangest ideas.",
    excerpt:
      "A skeletal quantum mechanics explainer focused on states, measurements, and why everyday intuition struggles.",
    category: "quantum-mechanics",
    tags: ["superposition", "measurement", "wavefunction"],
    status: "published",
    featured: false,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-07",
    readingMinutes: 6,
    image: articleImages.quantum,
    imageAlt: "A close-up of illuminated laboratory equipment.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder frames superposition as a rule for predicting outcomes, avoiding misleading claims that particles simply make ordinary choices."
      },
      {
        heading: "Where visuals help",
        body:
          "Use arrows, waves, and probability bars to show how states combine before measurement."
      }
    ]
  },
  {
    slug: "inside-a-particle-collider",
    title: "Inside a Particle Collider",
    subtitle: "Why smashing particles can reveal hidden structure.",
    excerpt:
      "A placeholder particle physics guide to accelerators, detectors, collisions, and event reconstruction.",
    category: "particle-physics",
    tags: ["colliders", "standard model", "detectors"],
    status: "published",
    featured: false,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-09",
    readingMinutes: 5,
    image: articleImages.particle,
    imageAlt: "A rocket launch plume at night representing high-energy exploration.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder explains colliders as microscopes that trade ordinary lenses for energy, statistics, and carefully layered detectors."
      },
      {
        heading: "Story angle",
        body:
          "Follow one collision from beam pipe to detector signal to reconstructed event display."
      }
    ]
  },
  {
    slug: "black-holes-as-cosmic-laboratories",
    title: "Black Holes as Cosmic Laboratories",
    subtitle: "Extreme gravity, horizons, and the edge of known physics.",
    excerpt:
      "A placeholder black hole article about event horizons, accretion disks, jets, and tests of gravity.",
    category: "black-holes",
    tags: ["event horizon", "gravity", "accretion"],
    status: "published",
    featured: true,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-11",
    readingMinutes: 5,
    image: articleImages.blackHole,
    imageAlt: "A dark star field with a bright band of the Milky Way.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder should later explain black holes through gravity, escape speed, and spacetime curvature without leaning on equations."
      },
      {
        heading: "Visual learning hook",
        body:
          "Use horizon diagrams and accretion disk views to distinguish what is observed from what is inferred."
      }
    ]
  },
  {
    slug: "how-gravitational-wave-detectors-listen",
    title: "How Gravitational-Wave Detectors Listen",
    subtitle: "Measuring tiny stretches in spacetime from massive cosmic events.",
    excerpt:
      "A skeletal guide to interferometers, waveforms, and the signals made by merging compact objects.",
    category: "gravitational-waves",
    tags: ["LIGO", "interferometry", "spacetime"],
    status: "published",
    featured: false,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-13",
    readingMinutes: 5,
    image: articleImages.waves,
    imageAlt: "A spacecraft ascending against a blue sky.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder introduces gravitational waves as passing distortions that can be detected through changes in laser path lengths."
      },
      {
        heading: "Reader takeaway",
        body:
          "The finished explainer should make the scale of the measurement feel astonishing but credible."
      }
    ]
  },
  {
    slug: "space-missions-as-scientific-instruments",
    title: "Space Missions as Scientific Instruments",
    subtitle: "How spacecraft turn engineering into discovery.",
    excerpt:
      "A placeholder space exploration article on mission design, payloads, constraints, and scientific returns.",
    category: "space-exploration",
    tags: ["missions", "spacecraft", "instrumentation"],
    status: "published",
    featured: false,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-15",
    readingMinutes: 4,
    image: articleImages.space,
    imageAlt: "A rocket launching with a bright exhaust plume.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder explains that missions are built around questions, instruments, trajectories, and tradeoffs."
      },
      {
        heading: "Story angle",
        body:
          "Use a mission timeline to connect design choices with the data that reaches scientists years later."
      }
    ]
  },
  {
    slug: "physics-behind-emerging-quantum-technologies",
    title: "The Physics Behind Emerging Quantum Technologies",
    subtitle: "From lab effects to practical sensors, clocks, and computers.",
    excerpt:
      "A placeholder emerging technology article on how physics concepts become useful devices.",
    category: "emerging-tech",
    tags: ["quantum technology", "sensors", "innovation"],
    status: "published",
    featured: false,
    author: "PhysiQuest Editorial Desk",
    publishedAt: "2026-06-17",
    readingMinutes: 5,
    image: articleImages.tech,
    imageAlt: "A close-up of a circuit board with electronic components.",
    sections: [
      {
        heading: "The central idea",
        body:
          "This placeholder turns emerging technologies into understandable physical principles, from quantum states to measurement precision."
      },
      {
        heading: "Reader takeaway",
        body:
          "The finished version should clarify what is already real, what is experimental, and what remains speculative."
      }
    ]
  }
];

export const seedComments: Comment[] = [
  {
    id: "comment-1",
    postSlug: "dark-energy-and-the-expanding-universe",
    author: "Aditi Rao",
    body: "The placeholder already makes the article direction clear. A visual timeline of expansion would be helpful.",
    createdAt: "2026-06-04",
    status: "visible"
  },
  {
    id: "comment-2",
    postSlug: "black-holes-as-cosmic-laboratories",
    author: "Marcus Lee",
    body: "Please include a distinction between the event horizon and the singularity in the finished piece.",
    createdAt: "2026-06-12",
    status: "visible"
  }
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByCategory(slug: string) {
  return posts.filter((post) => post.category === slug && post.status === "published");
}

export function searchPosts(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return posts.filter((post) => post.status === "published");

  return posts.filter((post) => {
    const haystack = [
      post.title,
      post.subtitle,
      post.excerpt,
      post.category,
      ...post.tags
    ]
      .join(" ")
      .toLowerCase();

    return post.status === "published" && haystack.includes(normalized);
  });
}

export function getRelatedPosts(post: Post) {
  return posts
    .filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category)
    .slice(0, 3);
}
