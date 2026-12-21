import { createContext, useContext, useEffect, useState } from 'react';
import { CATEGORIES as DEFAULT_CATEGORIES } from '../data/products';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CATEGORIES: 'surya_labs_categories_v1',
  INQUIRIES: 'surya_labs_inquiries_v1',
  SETTINGS: 'surya_labs_settings_v1',
  SERVICES: 'surya_labs_services_v1',
  GALLERY: 'surya_labs_gallery_v1',
};

const DEFAULT_SERVICES = [
  {
    id: 'home-hygiene',
    category: 'home',
    image: '/assets/home-hygiene.jpg',
    tag: 'Home & Surface',
    title: 'Home Hygiene & Surface Care',
    desc: 'High-efficacy disinfectants, multi-surface cleaners, and fabric care liquids engineered for spotless, fresh living spaces.',
    meta: ['Surface & floor sanitizers', 'Kitchen & glass care', 'Botanical freshness'],
  },
  {
    id: 'personal-care',
    category: 'personal',
    image: '/assets/products-care.jpg',
    tag: 'Personal Wellness',
    title: 'Skin & Personal Care',
    desc: 'pH-balanced cleansers, moisturizing liquid hand washes, and gentle daily formulations crafted for everyday skin comfort.',
    meta: ['pH-balanced bases', 'Gentle hydration', 'Refined fragrances'],
  },
  {
    id: 'institutional-care',
    category: 'b2b',
    image: '/assets/institutional-care.jpg',
    tag: 'Commercial Grade',
    title: 'Institutional & Hospitality',
    desc: 'Concentrated hygiene systems tailored for hospitals, corporate offices, campuses, and hospitality partners.',
    meta: ['High-dilution efficiency', '5L to 50L bulk packs', 'Reliable dispatch'],
  },
  {
    id: 'private-label',
    category: 'b2b',
    image: '/assets/private-label.jpg',
    tag: 'Custom R&D',
    title: 'Contract & Private Label',
    desc: 'End-to-end bespoke formulation, stability testing, and turnkey manufacturing for emerging and established brands.',
    meta: ['Custom formula R&D', 'Batch documentation', 'Flexible MOQ'],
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
      return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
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

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
  }, [gallery]);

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
                item.sno === sno ? { ...item, image } : item
              ),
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
        category: service.category || 'home',
        image: service.image || '/assets/home-hygiene.jpg',
        tag: service.tag.trim(),
        title: service.title.trim(),
        desc: service.desc.trim(),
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

  return (
    <StoreContext.Provider
      value={{
        categories,
        inquiries,
        settings,
        services,
        gallery,
        addProduct,
        addCategory,
        deleteProduct,
        resetCatalog,
        updateCategoryImage,
        updateProductImage,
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
