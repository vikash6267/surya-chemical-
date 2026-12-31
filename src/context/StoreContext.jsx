import { createContext, useContext, useEffect, useState } from 'react';
import { CATEGORIES as DEFAULT_CATEGORIES } from '../data/products';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CATEGORIES: 'surya_labs_categories_v40',
  INQUIRIES: 'surya_labs_inquiries_v1',
  SETTINGS: 'surya_labs_settings_v1',
  SERVICES: 'surya_labs_services_v4',
  GALLERY: 'surya_labs_gallery_v1',
  UPDATES: 'surya_labs_updates_v1',
  CAREERS: 'surya_labs_careers_v1',
};

const DEFAULT_UPDATES = [
  {
    id: 'story-1',
    tag: 'SCIENCE & R&D',
    date: 'Surya Labs Bhopal',
    src: '/assets/mosaic-editorial-lab.jpg',
    title: 'Precision pH, viscosity & stability testing in every batch.',
    summary: 'Every formulation undergoes calibrated analytical verification before dispatch.',
    body: 'Every batch manufactured at our Govindpura Industrial Area facility undergoes calibrated analytical verification—including pH balancing, viscosity profiling, and accelerated stability trials—ensuring consistent efficacy across households and institutions.',
    to: '/science',
    cta: 'Explore Science & R&D →',
  },
  {
    id: 'story-2',
    tag: 'BRAND PORTFOLIO',
    date: 'Product Portfolio',
    src: '/assets/mosaic-formulation-craft.jpg',
    title: 'Seven specialized brands built for homes & hospitality.',
    summary: 'From Surya Hygiene and Surya Luxury to H2O Chlore and Hygiene Professional.',
    body: 'Surya Labs brings together batch-verified formulations across product categories serving everyday households, luxury personal care, swimming pool sanitation, and bulk institutional cleaning.',
    to: '/solutions#catalogue',
    cta: 'Explore All Products →',
  },
  {
    id: 'story-3',
    tag: 'PARTNERSHIPS',
    date: 'Since 1986',
    src: '/assets/mosaic-home-luxury.jpg',
    title: 'Scalable private-label & bulk manufacturing.',
    summary: 'Turnkey custom formulation and regional distribution from Govindpura.',
    body: 'Partner with Surya Labs for turnkey private-label formulation, bulk institutional supply, and regional distributorships backed by Surya Group (Since 1986) in Bhopal.',
    to: '/contact',
    cta: 'Partner With Us →',
  },
];

const DEFAULT_CAREERS = [
  {
    id: 'role-qc',
    dept: 'QUALITY & R&D',
    title: 'Quality Control Chemist',
    location: 'Govindpura Industrial Area, Bhopal',
    type: 'Full-Time',
    desc: 'Oversee batch-level pH, viscosity, active-matter titration, and stability testing across home care and institutional formulations.',
  },
  {
    id: 'role-prod',
    dept: 'MANUFACTURING',
    title: 'Production & Bottling Supervisor',
    location: 'Govindpura Industrial Area, Bhopal',
    type: 'Full-Time',
    desc: 'Manage daily blending schedules, automated filling & sealing lines, and dispatch readiness for bulk and retail packs.',
  },
  {
    id: 'role-sales',
    dept: 'B2B & DISTRIBUTION',
    title: 'Area Sales Executive (B2B / Institutional)',
    location: 'Madhya Pradesh & Central India',
    type: 'Full-Time',
    desc: 'Build regional distributor networks and institutional partnerships across hotels, hospitals, and commercial buyers.',
  },
  {
    id: 'role-pack',
    dept: 'SUPPLY CHAIN',
    title: 'Packaging & Dispatch Coordinator',
    location: 'Govindpura Industrial Area, Bhopal',
    type: 'Full-Time',
    desc: 'Coordinate bottle/jar inventory, labeling compliance, and pan-India transport scheduling.',
  },
];

const DEFAULT_SERVICES = [
  {
    id: 'srv-distribution',
    category: 'b2b',
    image: '/assets/regional-distributorship.jpg',
    tag: '01 / DISTRIBUTION',
    title: 'Regional Distributorship',
    desc: 'Specialized brand lines with reliable factory margins and steady Bhopal dispatch.',
    meta: ['Pan-India supply', 'Factory margins', 'Steady dispatch'],
    to: '/contact',
    cta: 'Apply Now →',
  },
  {
    id: 'srv-institutional',
    category: 'b2b',
    image: '/assets/bulk-concentrates.jpg',
    tag: '02 / INSTITUTIONAL',
    title: 'Bulk Concentrates',
    desc: 'High-dilution S1–S9 commercial systems and H2O Chlore water treatment supply.',
    meta: ['S1–S9 concentrates', '5L to 50L bulk packs', 'H2O Chlore'],
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
    cta: 'View Bulk Range →',
  },
  {
    id: 'srv-oem',
    category: 'b2b',
    image: '/assets/oem-private-label.jpg',
    tag: '03 / CONTRACT MFG',
    title: 'OEM & Private Label',
    desc: 'Custom formulation, stability testing, and compliant packaging under your brand.',
    meta: ['Custom formula R&D', 'Batch documentation', 'Flexible MOQ'],
    to: '/contact',
    cta: 'Start OEM →',
  },
];

const DEFAULT_GALLERY = [
  {
    id: 'gal-1',
    image: '/assets/lab-glassware.jpg',
    tag: 'Precision Glassware',
    title: 'Volumetric & Formulation Bench',
    desc: 'Borosilicate Erlenmeyer flasks, graduated cylinders, and calibrated pipettes used for exact active-ingredient dosing.',
  },
  {
    id: 'gal-2',
    image: '/assets/lab-testing.jpg',
    tag: 'Analytical Testing',
    title: 'Quality & pH Verification',
    desc: 'Micropipette racks, test tubes, petri dishes, and analytical meters verify purity, viscosity, and stability.',
  },
  {
    id: 'gal-3',
    image: '/assets/pg-lifestyle.jpg',
    tag: 'Everyday Performance',
    title: 'Built for Modern Homes',
    desc: 'Every lab-tested batch translates into brighter fabrics, spotless surfaces, and gentle everyday hygiene.',
  },
];

const DEFAULT_SETTINGS = {
  address: 'Plot No. 19, FH Sector, Govindpura Industrial Area, Bhopal, Madhya Pradesh 462023',
  phone1: '+91 88396 98058',
  phone2: '+91 93031 36088',
  email: 'Suryalabsofficial@gmail.com',
  leader1: 'Mr. Rajendra Singh Chauhan',
  leader2: 'Abhishek Singh Chauhan',
};

const DEFAULT_INQUIRIES = [
  {
    id: 'inq-1',
    name: 'Aarav Sharma',
    phone: '+91 98260 11223',
    email: 'aarav@hospitalitybhopal.in',
    interest: 'Bulk / Institutional Supply',
    message: 'Interested in 50L bulk packs of S1, S6, and S7 concentrates for our hotel.',
    status: 'New',
    createdAt: '2026-12-14 11:20 AM',
  },
  {
    id: 'inq-2',
    name: 'Neha Verma',
    phone: '+91 94250 44556',
    email: 'neha.distributors@gmail.com',
    interest: 'Distributorship & Dealership',
    message: 'Looking for Surya Hygiene and Surya Luxury distributorship in Indore region.',
    status: 'Contacted',
    createdAt: '2026-12-13 04:45 PM',
  },
];

export function StoreProvider({ children }) {
  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      if (!saved) return DEFAULT_CATEGORIES;
      const parsed = JSON.parse(saved);
      return parsed.map((cat) => {
        if (cat.id === '04' && cat.image === '/assets/gal-cat-04.jpg') {
          return { ...cat, image: '/assets/real-products/2W4A2415.JPG' };
        }
        if (cat.id === '13' && cat.image === '/assets/gal-cat-13.jpg') {
          return { ...cat, image: '/assets/mosaic-water-purity.jpg' };
        }
        return cat;
      });
    } catch {
      return DEFAULT_CATEGORIES;
    }
  });

  const [inquiries, setInquiries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      return saved ? JSON.parse(saved) : DEFAULT_INQUIRIES;
    } catch {
      return DEFAULT_INQUIRIES;
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [services, setServices] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SERVICES);
      return saved ? JSON.parse(saved) : DEFAULT_SERVICES;
    } catch {
      return DEFAULT_SERVICES;
    }
  });

  const [gallery, setGallery] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GALLERY);
      return saved ? JSON.parse(saved) : DEFAULT_GALLERY;
    } catch {
      return DEFAULT_GALLERY;
    }
  });

  const [updates, setUpdates] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.UPDATES);
      return saved ? JSON.parse(saved) : DEFAULT_UPDATES;
    } catch {
      return DEFAULT_UPDATES;
    }
  });

  const [careers, setCareers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CAREERS);
      return saved ? JSON.parse(saved) : DEFAULT_CAREERS;
    } catch {
      return DEFAULT_CAREERS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    } catch (err) {
      console.warn('Could not persist categories to localStorage:', err);
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    } catch (err) {
      console.warn('Could not persist inquiries to localStorage:', err);
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (err) {
      console.warn('Could not persist settings to localStorage:', err);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
    } catch (err) {
      console.warn('Could not persist services to localStorage:', err);
    }
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
    } catch (err) {
      console.warn('Could not persist gallery to localStorage:', err);
    }
  }, [gallery]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.UPDATES, JSON.stringify(updates));
    } catch (err) {
      console.warn('Could not persist updates to localStorage:', err);
    }
  }, [updates]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CAREERS, JSON.stringify(careers));
    } catch (err) {
      console.warn('Could not persist careers to localStorage:', err);
    }
  }, [careers]);

  const addProduct = (categoryId, { sno, name, brand, image }) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              items: [
                ...cat.items,
                {
                  sno: sno.trim(),
                  name: name.trim(),
                  brand,
                  image: image || cat.image,
                },
              ],
            }
          : cat
      )
    );
  };

  const addCategory = ({ id, title, image }) => {
    const cleanId = id.trim() || String(categories.length + 1).padStart(2, '0');
    setCategories((prev) => [
      ...prev,
      {
        id: cleanId,
        title: title.trim(),
        image: image || '/assets/real-marble-shine.jpg',
        items: [],
      },
    ]);
  };

  const deleteProduct = (categoryId, sno) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? { ...cat, items: cat.items.filter((item) => item.sno !== sno) }
          : cat
      )
    );
  };

  const resetCatalog = () => {
    setCategories(DEFAULT_CATEGORIES);
  };

  const updateCategoryImage = (categoryId, image) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === categoryId ? { ...cat, image } : cat))
    );
  };

  const updateProductImage = (categoryId, sno, image) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              items: cat.items.map((item) =>
                item.sno === sno
                  ? {
                      ...item,
                      image,
                      images: image
                        ? [
                            { src: image, label: 'Front View' },
                            ...(Array.isArray(item.images) ? item.images.slice(1) : []),
                          ]
                        : undefined,
                    }
                  : item
              ),
            }
          : cat
      )
    );
  };

  const addProductGalleryImages = (categoryId, sno, newImages) => {
    if (!Array.isArray(newImages) || newImages.length === 0) return;
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              items: cat.items.map((item) => {
                if (item.sno !== sno) return item;
                const existing =
                  Array.isArray(item.images) && item.images.length > 0
                    ? item.images
                    : item.image
                      ? [{ src: item.image, label: 'Front View' }]
                      : [];
                const merged = [...existing, ...newImages];
                return {
                  ...item,
                  image: merged[0]?.src || '',
                  backImage: merged[1]?.src || item.backImage || '',
                  images: merged,
                };
              }),
            }
          : cat
      )
    );
  };

  const removeProductGalleryImage = (categoryId, sno, imgIdx) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              items: cat.items.map((item) => {
                if (item.sno !== sno) return item;
                const existing =
                  Array.isArray(item.images) && item.images.length > 0
                    ? item.images
                    : item.image
                      ? [{ src: item.image, label: 'Front View' }]
                      : [];
                const next = existing.filter((_, idx) => idx !== imgIdx);
                return {
                  ...item,
                  image: next[0]?.src || '',
                  backImage: next[1]?.src || '',
                  images: next.length > 0 ? next : undefined,
                };
              }),
            }
          : cat
      )
    );
  };

  const addInquiry = (inquiry) => {
    const entry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      status: 'New',
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    setInquiries((prev) => [entry, ...prev]);
  };

  const updateInquiryStatus = (id, status) => {
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
  };

  const deleteInquiry = (id) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  };

  const updateSettings = (nextSettings) => {
    setSettings((prev) => ({ ...prev, ...nextSettings }));
  };

  const addService = (service) => {
    setServices((prev) => [
      ...prev,
      {
        id: `srv-${Date.now()}`,
        category: service.category || 'b2b',
        image: service.image || '/assets/facility.jpg',
        tag: service.tag.trim(),
        title: service.title.trim(),
        desc: service.desc.trim(),
        to: service.to?.trim() || '/contact',
        cta: service.cta?.trim() || 'Inquire Now →',
        meta: service.metaText
          ? service.metaText.split(',').map((m) => m.trim()).filter(Boolean)
          : [],
      },
    ]);
  };

  const deleteService = (id) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const updateServiceImage = (id, image) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, image } : s))
    );
  };

  const resetServices = () => setServices(DEFAULT_SERVICES);

  const addGalleryItem = (item) => {
    setGallery((prev) => [
      ...prev,
      {
        id: `gal-${Date.now()}`,
        image: item.image || '/assets/lab-glassware.jpg',
        tag: item.tag.trim(),
        title: item.title.trim(),
        desc: item.desc.trim(),
      },
    ]);
  };

  const deleteGalleryItem = (id) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
  };

  const resetGallery = () => setGallery(DEFAULT_GALLERY);

  const addUpdate = (u) => {
    setUpdates((prev) => [
      {
        id: `upd-${Date.now()}`,
        tag: (u.tag || 'NEWS').trim().toUpperCase(),
        date: (u.date || 'Surya Labs Bhopal').trim(),
        src: u.src || '/assets/mosaic-editorial-lab.jpg',
        title: u.title.trim(),
        summary: u.summary.trim(),
        body: (u.body || u.summary).trim(),
        to: u.to || '/contact',
        cta: (u.cta || 'Learn More →').trim(),
      },
      ...prev,
    ]);
  };

  const deleteUpdate = (id) => {
    setUpdates((prev) => prev.filter((u) => u.id !== id));
  };

  const resetUpdates = () => setUpdates(DEFAULT_UPDATES);

  const addCareer = (c) => {
    setCareers((prev) => [
      {
        id: `role-${Date.now()}`,
        dept: (c.dept || 'OPERATIONS').trim().toUpperCase(),
        title: c.title.trim(),
        location: (c.location || 'Govindpura Industrial Area, Bhopal').trim(),
        type: (c.type || 'Full-Time').trim(),
        desc: c.desc.trim(),
      },
      ...prev,
    ]);
  };

  const deleteCareer = (id) => {
    setCareers((prev) => prev.filter((c) => c.id !== id));
  };

  const resetCareers = () => setCareers(DEFAULT_CAREERS);

  return (
    <StoreContext.Provider
      value={{
        categories,
        inquiries,
        settings,
        services,
        gallery,
        updates,
        careers,
        addProduct,
        addCategory,
        deleteProduct,
        resetCatalog,
        updateCategoryImage,
        updateProductImage,
        addProductGalleryImages,
        removeProductGalleryImage,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        updateSettings,
        addService,
        deleteService,
        updateServiceImage,
        resetServices,
        addGalleryItem,
        deleteGalleryItem,
        resetGallery,
        addUpdate,
        deleteUpdate,
        resetUpdates,
        addCareer,
        deleteCareer,
        resetCareers,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
