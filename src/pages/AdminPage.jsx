import { useState } from 'react';
import { BRANDS } from '../data/products';
import { useStore } from '../context/StoreContext';

const ADMIN_PASSCODE = 'surya2026';

/**
 * Resize and compress uploaded image files so multiple category and product
 * photos fit comfortably inside browser localStorage.
 */
function compressImageFile(file, maxSize = 900, quality = 0.78) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        resolve('');
        return;
      }
      if (file.type === 'image/svg+xml') {
        resolve(reader.result);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

export default function AdminPage() {
  const {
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
    addProductGalleryImages,
    removeProductGalleryImage,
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
    updates,
    careers,
    addUpdate,
    deleteUpdate,
    resetUpdates,
    addCareer,
    deleteCareer,
    resetCareers,
  } = useStore();

  const [authed, setAuthed] = useState(() => sessionStorage.getItem('surya_admin_auth') === '1');
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('inquiries');

  // Product form state
  const [prodForm, setProdForm] = useState({
    categoryId: '01',
    sno: '',
    name: '',
    brand: BRANDS[0].name,
    image: '',
  });
  const [catForm, setCatForm] = useState({
    id: '',
    title: '',
    image: '/assets/real-marble-shine.jpg',
  });
  const [prodSearch, setProdSearch] = useState('');
  const [prodCatFilter, setProdCatFilter] = useState('All');
  const [prodPhotoFilter, setProdPhotoFilter] = useState('all');
  const [prodNotice, setProdNotice] = useState('');

  // Service form state
  const [srvForm, setSrvForm] = useState({
    category: 'b2b',
    tag: '',
    title: '',
    desc: '',
    cta: 'Inquire Now →',
    to: '/contact',
    metaText: '',
    image: '/assets/facility.jpg',
  });
  const [srvNotice, setSrvNotice] = useState('');

  // Gallery product photo form state
  const [galProdForm, setGalProdForm] = useState({
    categoryId: '01',
    sno: '',
    name: '',
    brand: BRANDS[0].name,
    image: '/assets/gal-cat-01.jpg',
  });
  const [galNotice, setGalNotice] = useState('');

  // New Updates form state
  const [updForm, setUpdForm] = useState({
    tag: '',
    date: 'Surya Labs Bhopal',
    title: '',
    summary: '',
    body: '',
    src: '/assets/mosaic-editorial-lab.jpg',
    to: '/contact',
    cta: 'Learn More →',
  });
  const [updNotice, setUpdNotice] = useState('');

  // Careers / Job Roles form state
  const [carForm, setCarForm] = useState({
    dept: '',
    title: '',
    type: 'Full-Time',
    location: 'Govindpura Industrial Area, Bhopal',
    desc: '',
  });
  const [carNotice, setCarNotice] = useState('');

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const totalProducts = categories.reduce((sum, c) => sum + c.items.length, 0);
  const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      sessionStorage.setItem('surya_admin_auth', '1');
      setAuthed(true);
      setAuthError('');
    } else {
      setAuthError('Invalid passcode. Please use surya2026');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('surya_admin_auth');
    setAuthed(false);
    setPasscode('');
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!prodForm.sno.trim() || !prodForm.name.trim()) return;
    addProduct(prodForm.categoryId, prodForm);
    setProdNotice(`Added "${prodForm.name.trim()}" (#${prodForm.sno.trim()}) with photo to catalog.`);
    setProdForm((prev) => ({ ...prev, sno: '', name: '', image: '' }));
    setTimeout(() => setProdNotice(''), 3500);
  };

  const handleNewProdFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProdForm((p) => ({ ...p, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!catForm.title.trim()) return;
    addCategory(catForm);
    setProdNotice(`Added new category "${catForm.title.trim()}".`);
    setCatForm({ id: '', title: '', image: '/assets/real-marble-shine.jpg' });
    setTimeout(() => setProdNotice(''), 3500);
  };

  const handleNewCatFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCatForm((c) => ({ ...c, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!srvForm.title.trim() || !srvForm.tag.trim()) return;
    addService(srvForm);
    setSrvNotice(`Added service "${srvForm.title.trim()}" to Home B2B section.`);
    setSrvForm({
      category: 'b2b',
      tag: '',
      title: '',
      desc: '',
      cta: 'Inquire Now →',
      to: '/contact',
      metaText: '',
      image: '/assets/facility.jpg',
    });
    setTimeout(() => setSrvNotice(''), 3500);
  };

  const handleAddGalleryProduct = (e) => {
    e.preventDefault();
    if (!galProdForm.sno.trim() || !galProdForm.name.trim()) return;
    addProduct(galProdForm.categoryId, galProdForm);
    setGalNotice(`Added "${galProdForm.name.trim()}" with photo to Category ${galProdForm.categoryId} in Gallery.`);
    setGalProdForm((prev) => ({
      ...prev,
      sno: '',
      name: '',
    }));
    setTimeout(() => setGalNotice(''), 3500);
  };

  const handleGalProdFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setGalProdForm((g) => ({ ...g, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddUpdate = (e) => {
    e.preventDefault();
    if (!updForm.title.trim() || !updForm.summary.trim()) return;
    addUpdate(updForm);
    setUpdNotice(`Published update "${updForm.title.trim()}" to New Updates.`);
    setUpdForm({
      tag: '',
      date: 'Surya Labs Bhopal',
      title: '',
      summary: '',
      body: '',
      src: '/assets/mosaic-editorial-lab.jpg',
      to: '/contact',
      cta: 'Learn More →',
    });
    setTimeout(() => setUpdNotice(''), 3500);
  };

  const handleUpdateFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUpdForm((u) => ({ ...u, src: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCareer = (e) => {
    e.preventDefault();
    if (!carForm.title.trim() || !carForm.desc.trim()) return;
    addCareer(carForm);
    setCarNotice(`Added job role "${carForm.title.trim()}" to Career page.`);
    setCarForm({
      dept: '',
      title: '',
      type: 'Full-Time',
      location: 'Govindpura Industrial Area, Bhopal',
      desc: '',
    });
    setTimeout(() => setCarNotice(''), 3500);
  };

  const handleServiceFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSrvForm((s) => ({ ...s, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCategoryFileUpload = async (categoryId, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const dataUrl = await compressImageFile(file);
    if (!dataUrl) return;
    updateCategoryImage(categoryId, dataUrl);
    setProdNotice(`Updated photo for Category ${categoryId}.`);
    setGalNotice(`Updated photo for Category ${categoryId}.`);
    setTimeout(() => {
      setProdNotice('');
      setGalNotice('');
    }, 3500);
  };

  const handleProductFileUpload = async (categoryId, sno, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const dataUrl = await compressImageFile(file);
    if (!dataUrl) return;
    updateProductImage(categoryId, sno, dataUrl);
    setProdNotice(`Updated photo for Product #${sno}.`);
    setTimeout(() => setProdNotice(''), 3500);
  };

  const handleProductGalleryUpload = async (categoryId, sno, existingCount, e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;
    const compressed = [];
    for (let i = 0; i < files.length; i++) {
      const dataUrl = await compressImageFile(files[i]);
      if (dataUrl) {
        const viewIndex = existingCount + compressed.length;
        compressed.push({
          src: dataUrl,
          label: viewIndex === 0 ? 'Front View' : viewIndex === 1 ? 'Back Label' : `View ${viewIndex + 1}`,
        });
      }
    }
    if (compressed.length === 0) return;
    addProductGalleryImages(categoryId, sno, compressed);
    setProdNotice(`Added ${compressed.length} photo(s) to Product #${sno} gallery.`);
    setTimeout(() => setProdNotice(''), 3500);
  };

  const handleCategoryUrlPrompt = (cat) => {
    const nextUrl = window.prompt(
      `Enter image URL or /assets/... path for Category ${cat.id} (${cat.title}):`,
      cat.image && !cat.image.startsWith('data:') ? cat.image : '/assets/'
    );
    if (!nextUrl || !nextUrl.trim()) return;
    updateCategoryImage(cat.id, nextUrl.trim());
    setProdNotice(`Updated photo URL for Category ${cat.id}.`);
    setGalNotice(`Updated photo URL for Category ${cat.id}.`);
    setTimeout(() => {
      setProdNotice('');
      setGalNotice('');
    }, 3500);
  };

  const handleProductUrlPrompt = (categoryId, item) => {
    const nextUrl = window.prompt(
      `Enter image URL or /assets/... path for #${item.sno} ${item.name}:`,
      item.image && !item.image.startsWith('data:') ? item.image : '/assets/'
    );
    if (!nextUrl || !nextUrl.trim()) return;
    updateProductImage(categoryId, item.sno, nextUrl.trim());
    setProdNotice(`Updated photo URL for Product #${item.sno}.`);
    setTimeout(() => setProdNotice(''), 3500);
  };

  const handleExistingServiceFileUpload = async (serviceId, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const dataUrl = await compressImageFile(file);
    if (!dataUrl) return;
    updateServiceImage(serviceId, dataUrl);
    setSrvNotice('Updated service photo.');
    setTimeout(() => setSrvNotice(''), 3500);
  };

  if (!authed) {
    return (
      <section className="section-pad" style={{ minHeight: '84vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '500px' }}>
          <div className="admin-login-card reveal visible">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', gap: '12px' }}>
              <span className="corp-brand" style={{ pointerEvents: 'none' }}>
                <img src="/assets/logo.png" alt="Surya Labs" />
              </span>
              <span className="kicker" style={{ marginBottom: 0 }}>Admin Console</span>
            </div>
            <div className="galaxy-section-head" style={{ marginBottom: '10px' }}>
              <span className="galaxy-slash" aria-hidden="true">/</span>
              <h1 className="display-heading" style={{ fontSize: '2.1rem' }}>
                Admin <span className="serif">Portal</span>
              </h1>
            </div>
            <p className="lead-copy" style={{ fontSize: '0.95rem', marginBottom: '26px' }}>
              Manage your 85+ product catalog, divisions &amp; services, lab gallery photos, and
              incoming client inquiries.
            </p>

            <form onSubmit={handleLogin}>
              <div className="field">
                <label htmlFor="adminPass">Admin Passcode</label>
                <input
                  id="adminPass"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode (surya2026)"
                  required
                />
              </div>
              {authError && <p className="admin-error">{authError}</p>}
              <button type="submit" className="pill-btn pill-btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                Unlock Admin Panel
              </button>
            </form>

            <p className="admin-hint">
              Demo passcode: <code>surya2026</code>
            </p>
          </div>
        </div>
      </section>
    );
  }

  const normalizedProdSearch = prodSearch.trim().toLowerCase();
  const allProductsCount = categories.reduce((s, c) => s + c.items.length, 0);
  const pendingPhotoCount = categories.reduce(
    (s, c) => s + c.items.filter((i) => !i.image).length,
    0
  );
  const readyPhotoCount = allProductsCount - pendingPhotoCount;

  const groupedAdminCategories = categories
    .filter((cat) => prodCatFilter === 'All' || cat.id === prodCatFilter)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => {
        const matchesPhoto =
          prodPhotoFilter === 'all' ||
          (prodPhotoFilter === 'pending' && !item.image) ||
          (prodPhotoFilter === 'ready' && Boolean(item.image));
        const matchesSearch =
          !normalizedProdSearch ||
          item.name.toLowerCase().includes(normalizedProdSearch) ||
          item.brand.toLowerCase().includes(normalizedProdSearch) ||
          item.sno.includes(normalizedProdSearch) ||
          cat.title.toLowerCase().includes(normalizedProdSearch);
        return matchesPhoto && matchesSearch;
      }),
    }))
    .filter((cat) => cat.items.length > 0);
  const filteredTotalCount = groupedAdminCategories.reduce((s, c) => s + c.items.length, 0);

  return (
    <>
      <section className="page-banner" style={{ paddingBottom: '48px' }}>
        <div className="container admin-banner-row">
          <div>
            <span className="kicker">Surya Labs Management Console</span>
            <h1 className="display-heading">
              Admin <span className="serif">Dashboard</span>
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <a href="/" className="hero-ghost-dark-btn">
              View Live Site →
            </a>
            <button type="button" onClick={handleLogout} className="hero-ghost-dark-btn">
              Lock / Logout
            </button>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: '48px' }}>
        <div className="container">
          {/* KPI Summary Cards */}
          <div className="admin-kpi-grid admin-kpi-6">
            <div className="pg-stat-box">
              <strong>{totalProducts}</strong>
              <span>Active Products</span>
            </div>
            <div className="pg-stat-box">
              <strong>{categories.length}</strong>
              <span>Categories</span>
            </div>
            <div className="pg-stat-box">
              <strong>{BRANDS.length}</strong>
              <span>Surya Brands</span>
            </div>
            <div className="pg-stat-box">
              <strong>{services.length}</strong>
              <span>Services</span>
            </div>
            <div className="pg-stat-box">
              <strong>{gallery.length}</strong>
              <span>Gallery Photos</span>
            </div>
            <div className="pg-stat-box">
              <strong>{inquiries.length}</strong>
              <span>Inquiries ({newInquiriesCount} New)</span>
            </div>
          </div>

          {/* Admin Tabs */}
          <div className="admin-tabs">
            <button
              type="button"
              className={`filter-tab${activeTab === 'inquiries' ? ' active' : ''}`}
              onClick={() => setActiveTab('inquiries')}
            >
              Inquiries ({inquiries.length})
            </button>
            <button
              type="button"
              className={`filter-tab${activeTab === 'products' ? ' active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              Products ({totalProducts})
            </button>
            <button
              type="button"
              className={`filter-tab${activeTab === 'services' ? ' active' : ''}`}
              onClick={() => setActiveTab('services')}
            >
              Services ({services.length})
            </button>
            <button
              type="button"
              className={`filter-tab${activeTab === 'gallery' ? ' active' : ''}`}
              onClick={() => setActiveTab('gallery')}
            >
              Gallery ({categories.length})
            </button>
            <button
              type="button"
              className={`filter-tab${activeTab === 'updates' ? ' active' : ''}`}
              onClick={() => setActiveTab('updates')}
            >
              New Updates ({updates.length})
            </button>
            <button
              type="button"
              className={`filter-tab${activeTab === 'careers' ? ' active' : ''}`}
              onClick={() => setActiveTab('careers')}
            >
              Careers ({careers.length})
            </button>
            <button
              type="button"
              className={`filter-tab${activeTab === 'settings' ? ' active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              Site Settings
            </button>
          </div>

          {/* TAB 1: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="admin-panel-card">
              <div className="admin-card-head">
                <div>
                  <h3>Client &amp; Distributor Inquiries</h3>
                  <p>New submissions from the Contact page appear here automatically.</p>
                </div>
              </div>

              {inquiries.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', padding: '24px 0' }}>
                  No inquiries yet. Submit a test inquiry from the Contact page!
                </p>
              ) : (
                <div className="admin-inquiry-list">
                  {inquiries.map((inq) => (
                    <div className="admin-inquiry-row" key={inq.id}>
                      <div className="admin-inquiry-main">
                        <div className="admin-inquiry-top">
                          <strong>{inq.name}</strong>
                          <span className={`admin-status-pill status-${inq.status.toLowerCase()}`}>
                            {inq.status}
                          </span>
                          <span className="admin-date">{inq.createdAt}</span>
                        </div>
                        <div className="admin-inquiry-meta">
                          <span>{inq.phone}</span>
                          {inq.email && <span>• {inq.email}</span>}
                          <span>• {inq.interest}</span>
                        </div>
                        <p className="admin-inquiry-msg">{inq.message}</p>
                      </div>

                      <div className="admin-inquiry-actions">
                        <select
                          aria-label={`Status for ${inq.name}`}
                          value={inq.status}
                          onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                          className="admin-mini-select"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                        <a
                          href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-btn pill-btn-outline pill-btn-sm"
                        >
                          WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => deleteInquiry(inq.id)}
                          className="admin-delete-btn"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PRODUCTS */}
          {activeTab === 'products' && (
            <div className="admin-products-layout">
              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <div>
                    <h3>Add New Product</h3>
                    <p>Instantly publishes to the live Solutions catalog.</p>
                  </div>
                  <button type="button" onClick={resetCatalog} className="pill-btn pill-btn-outline pill-btn-sm">
                    Reset Default 85
                  </button>
                </div>

                <form onSubmit={handleAddProduct} className="admin-add-grid">
                  <div className="field">
                    <label htmlFor="prodCat">Category</label>
                    <select
                      id="prodCat"
                      value={prodForm.categoryId}
                      onChange={(e) => setProdForm((p) => ({ ...p, categoryId: e.target.value }))}
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id} — {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="prodBrand">Brand</label>
                    <select
                      id="prodBrand"
                      value={prodForm.brand}
                      onChange={(e) => setProdForm((p) => ({ ...p, brand: e.target.value }))}
                    >
                      {BRANDS.map((b) => (
                        <option key={b.name} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="prodSno">S.No. *</label>
                    <input
                      id="prodSno"
                      type="text"
                      placeholder="e.g. 086"
                      value={prodForm.sno}
                      onChange={(e) => setProdForm((p) => ({ ...p, sno: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="prodName">Product Name *</label>
                    <input
                      id="prodName"
                      type="text"
                      placeholder="e.g. Herbal Floor Disinfectant"
                      value={prodForm.name}
                      onChange={(e) => setProdForm((p) => ({ ...p, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="prodPhotoUpload">Product Photo (Upload or Choose Preset)</label>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <select
                        value={prodForm.image.startsWith('data:') ? 'custom' : prodForm.image}
                        onChange={(e) => {
                          if (e.target.value !== 'custom') {
                            setProdForm((p) => ({ ...p, image: e.target.value }));
                          }
                        }}
                        className="catalogue-select"
                        style={{ maxWidth: '240px' }}
                      >
                        <option value="">Use Category Photo (Auto)</option>
                        <option value="/assets/real-laundry-wash.jpg">Laundry Real Photo</option>
                        <option value="/assets/real-marble-shine.jpg">Floor &amp; Marble Photo</option>
                        <option value="/assets/real-toilet-care.jpg">Bathroom &amp; Toilet Photo</option>
                        <option value="/assets/real-dishwash-kitchen.jpg">Dish &amp; Kitchen Photo</option>
                        <option value="/assets/real-hand-wash.jpg">Hand Wash Photo</option>
                        <option value="/assets/real-pool-water.jpg">Water &amp; Pool Photo</option>
                        <option value="/assets/real-deep-phenyl.jpg">Deep Clean Phenyl Photo</option>
                        {prodForm.image.startsWith('data:') && <option value="custom">Uploaded Custom Photo</option>}
                      </select>
                      <label className="admin-upload-btn" htmlFor="prodPhotoUpload">
                        Upload Photo
                        <input
                          id="prodPhotoUpload"
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={handleNewProdFileUpload}
                        />
                      </label>
                      {prodForm.image && (
                        <img
                          src={prodForm.image}
                          alt="Product preview"
                          className="item-thumb"
                        />
                      )}
                    </div>
                  </div>
                  <div className="field full" style={{ marginBottom: 0 }}>
                    <button type="submit" className="pill-btn pill-btn-primary pill-btn-sm">
                      + Add Product to Catalog
                    </button>
                  </div>
                </form>
                {prodNotice && <div className="status-banner">{prodNotice}</div>}
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <div>
                    <h3>Add New Category ({categories.length} Active)</h3>
                    <p>Create a new product category with a cover photo.</p>
                  </div>
                </div>
                <form onSubmit={handleAddCategory} className="admin-add-grid">
                  <div className="field">
                    <label htmlFor="catId">Category No.</label>
                    <input
                      id="catId"
                      type="text"
                      placeholder={String(categories.length + 1).padStart(2, '0')}
                      value={catForm.id}
                      onChange={(e) => setCatForm((c) => ({ ...c, id: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="catTitle">Category Name *</label>
                    <input
                      id="catTitle"
                      type="text"
                      placeholder="e.g. Hospital & Lab Care"
                      value={catForm.title}
                      onChange={(e) => setCatForm((c) => ({ ...c, title: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="catCoverUpload">Category Photo</label>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <label className="admin-upload-btn" htmlFor="catCoverUpload">
                        Upload Category Photo
                        <input
                          id="catCoverUpload"
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={handleNewCatFileUpload}
                        />
                      </label>
                      {catForm.image && (
                        <img src={catForm.image} alt="Category preview" className="item-thumb" />
                      )}
                      <button type="submit" className="pill-btn pill-btn-primary pill-btn-sm">
                        + Add Category
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <div>
                    <h3>14 Categories &amp; {filteredTotalCount} Products</h3>
                    <p>Upload a new photo or paste an image URL for any of the 14 categories or 85 products.</p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
                    <select
                      className="catalogue-select"
                      style={{ maxWidth: '210px' }}
                      value={prodPhotoFilter}
                      onChange={(e) => setProdPhotoFilter(e.target.value)}
                      aria-label="Filter admin products by photo status"
                    >
                      <option value="all">All Photos ({allProductsCount})</option>
                      <option value="pending">Missing Photos ({pendingPhotoCount})</option>
                      <option value="ready">Photo Added ({readyPhotoCount})</option>
                    </select>
                    <select
                      className="catalogue-select"
                      style={{ maxWidth: '220px' }}
                      value={prodCatFilter}
                      onChange={(e) => setProdCatFilter(e.target.value)}
                      aria-label="Filter admin products by category"
                    >
                      <option value="All">All 14 Categories</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id} — {c.title}
                        </option>
                      ))}
                    </select>
                    <input
                      type="search"
                      className="catalogue-search"
                      style={{ maxWidth: '260px' }}
                      placeholder="Search products..."
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                    />
                  </div>
                </div>
                {prodNotice && <div className="status-banner" style={{ marginBottom: '16px' }}>{prodNotice}</div>}

                <div className="admin-table-wrap">
                  {groupedAdminCategories.map((cat) => (
                    <div className="admin-category-box" key={cat.id}>
                      <div style={{ background: 'linear-gradient(135deg, #0f252b 0%, #0f766e 100%)', color: '#ffffff', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {cat.image && (
                            <img
                              src={cat.image}
                              alt={cat.title}
                              style={{ width: '42px', height: '30px', objectFit: 'cover', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.25)' }}
                            />
                          )}
                          <strong style={{ fontSize: '0.9rem' }}>{cat.id} — {cat.title}</strong>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <label style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '999px', background: 'rgba(255,255,255,0.18)', cursor: 'pointer' }}>
                            Upload Photo
                            <input
                              type="file"
                              accept="image/*"
                              style={{ display: 'none' }}
                              onChange={(e) => handleCategoryFileUpload(cat.id, e)}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => handleCategoryUrlPrompt(cat)}
                            style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '999px', background: 'rgba(255,255,255,0.12)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.25)', cursor: 'pointer' }}
                          >
                            Paste URL
                          </button>
                          <span style={{ fontSize: '0.76rem', opacity: 0.85 }}>{cat.items.length} items</span>
                        </div>
                      </div>
                      {cat.items.map((item) => {
                        const previewSrc = item.image;
                        return (
                          <div className="admin-product-row" key={`${cat.id}-${item.sno}-${item.name}`}>
                            <span className="item-sno">{item.sno}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              {previewSrc ? (
                                <img
                                  src={previewSrc}
                                  alt={item.name}
                                  style={{ width: '42px', height: '42px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--hairline)', flexShrink: 0 }}
                                />
                              ) : (
                                <div
                                  style={{ width: '42px', height: '42px', borderRadius: '8px', border: '1px dashed rgba(154,114,67,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.62rem', opacity: 0.7, flexShrink: 0 }}
                                >
                                  Pending
                                </div>
                              )}
                              <div>
                                <strong className="item-name">{item.name}</strong>
                                <span className="admin-sub-meta">
                                  {item.brand} • {item.image ? `Photo Added${Array.isArray(item.images) && item.images.length > 1 ? ` (${item.images.length} views)` : ''}` : 'Photo Pending'}
                                </span>
                                {Array.isArray(item.images) && item.images.length > 0 && (
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                                    {item.images.map((g, gIdx) => (
                                      <div key={`${g.src}-${gIdx}`} style={{ position: 'relative', width: '30px', height: '30px' }}>
                                        <img
                                          src={g.src}
                                          alt={g.label || `View ${gIdx + 1}`}
                                          title={g.label || `View ${gIdx + 1}`}
                                          style={{ width: '30px', height: '30px', objectFit: 'cover', borderRadius: '5px', border: '1px solid var(--hairline)' }}
                                        />
                                        <button
                                          type="button"
                                          onClick={() => {
                                            removeProductGalleryImage(cat.id, item.sno, gIdx);
                                            setProdNotice(`Removed view ${gIdx + 1} from Product #${item.sno}.`);
                                            setTimeout(() => setProdNotice(''), 3000);
                                          }}
                                          title="Remove this photo"
                                          aria-label={`Remove ${g.label || 'photo'}`}
                                          style={{ position: 'absolute', top: '-5px', right: '-5px', width: '15px', height: '15px', borderRadius: '50%', border: 'none', background: '#b91c1c', color: '#fff', fontSize: '10px', lineHeight: '15px', padding: 0, cursor: 'pointer' }}
                                        >
                                          ×
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                              <label className="pill-btn pill-btn-outline pill-btn-sm" style={{ padding: '6px 12px', fontSize: '0.76rem', cursor: 'pointer' }}>
                                {item.image ? 'Change Front' : 'Add Photo'}
                                <input
                                  type="file"
                                  accept="image/*"
                                  style={{ display: 'none' }}
                                  onChange={(e) => handleProductFileUpload(cat.id, item.sno, e)}
                                />
                              </label>
                              <label className="pill-btn pill-btn-outline pill-btn-sm" style={{ padding: '6px 10px', fontSize: '0.75rem', cursor: 'pointer' }}>
                                + Back / Extra
                                <input
                                  type="file"
                                  accept="image/*"
                                  multiple
                                  style={{ display: 'none' }}
                                  onChange={(e) => handleProductGalleryUpload(cat.id, item.sno, Array.isArray(item.images) ? item.images.length : item.image ? 1 : 0, e)}
                                />
                              </label>
                              <button
                                type="button"
                                onClick={() => handleProductUrlPrompt(cat.id, item)}
                                className="pill-btn pill-btn-outline pill-btn-sm"
                                style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                              >
                                URL
                              </button>
                              {item.image && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateProductImage(cat.id, item.sno, '');
                                    setProdNotice(`Reset photo for Product #${item.sno} to category default.`);
                                    setTimeout(() => setProdNotice(''), 3000);
                                  }}
                                  className="pill-btn pill-btn-outline pill-btn-sm"
                                  style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                                >
                                  Reset
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => deleteProduct(cat.id, item.sno)}
                                className="admin-delete-btn"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SERVICES */}
          {activeTab === 'services' && (
            <div className="admin-products-layout">
              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <div>
                    <h3>Add New Service / Division</h3>
                    <p>Publishes directly to the Solutions section on Home &amp; Solutions pages.</p>
                  </div>
                  <button type="button" onClick={resetServices} className="pill-btn pill-btn-outline pill-btn-sm">
                    Reset Default Services
                  </button>
                </div>

                <form onSubmit={handleAddService} className="admin-add-grid">
                  <div className="field">
                    <label htmlFor="srvTitle">Service Title *</label>
                    <input
                      id="srvTitle"
                      type="text"
                      placeholder="e.g. Custom Bulk Formulations"
                      value={srvForm.title}
                      onChange={(e) => setSrvForm((s) => ({ ...s, title: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="srvTag">Code / Badge Tag *</label>
                    <input
                      id="srvTag"
                      type="text"
                      placeholder="e.g. 04 / EXPORT SUPPLY"
                      value={srvForm.tag}
                      onChange={(e) => setSrvForm((s) => ({ ...s, tag: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="srvCta">Button Label</label>
                    <input
                      id="srvCta"
                      type="text"
                      placeholder="e.g. Apply Now →"
                      value={srvForm.cta}
                      onChange={(e) => setSrvForm((s) => ({ ...s, cta: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="srvTo">Button Link</label>
                    <select
                      id="srvTo"
                      value={srvForm.to}
                      onChange={(e) => setSrvForm((s) => ({ ...s, to: e.target.value }))}
                    >
                      <option value="/contact">Contact / Quote Form</option>
                      <option value="/solutions">Products Catalog</option>
                      <option value="/gallery">Gallery</option>
                      <option value="/science">Quality &amp; R&amp;D</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="srvImg">Select Asset Photo</label>
                    <select
                      id="srvImg"
                      value={srvForm.image.startsWith('data:') ? '' : srvForm.image}
                      onChange={(e) => setSrvForm((s) => ({ ...s, image: e.target.value }))}
                    >
                      <option value="/assets/home-hygiene.jpg">Home Hygiene</option>
                      <option value="/assets/products-care.jpg">Personal Care</option>
                      <option value="/assets/institutional-care.jpg">Institutional Care</option>
                      <option value="/assets/private-label.jpg">Private Label R&amp;D</option>
                      <option value="/assets/cat-laundry.jpg">Laundry &amp; Fabric</option>
                      <option value="/assets/cat-auto-care.jpg">Automotive Care</option>
                      <option value="/assets/cat-chemicals-lab.jpg">Chemicals Lab</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="srvUpload">Or Upload Photo from Device</label>
                    <input
                      id="srvUpload"
                      type="file"
                      accept="image/*"
                      onChange={handleServiceFileUpload}
                    />
                  </div>
                  <div className="field full" style={{ flexDirection: 'row', alignItems: 'center', gap: '14px' }}>
                    <img
                      src={srvForm.image}
                      alt="Service preview"
                      style={{ width: '96px', height: '64px', objectFit: 'cover', borderRadius: '10px', border: '1px solid var(--hairline)' }}
                    />
                    <span className="admin-sub-meta">Selected service photo preview</span>
                  </div>
                  <div className="field full">
                    <label htmlFor="srvMeta">Key Highlights (comma separated)</label>
                    <input
                      id="srvMeta"
                      type="text"
                      placeholder="e.g. Custom R&D, Bulk 50L supply, ISO quality"
                      value={srvForm.metaText}
                      onChange={(e) => setSrvForm((s) => ({ ...s, metaText: e.target.value }))}
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="srvDesc">Description *</label>
                    <textarea
                      id="srvDesc"
                      rows="2"
                      placeholder="Describe this service..."
                      value={srvForm.desc}
                      onChange={(e) => setSrvForm((s) => ({ ...s, desc: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field full" style={{ marginBottom: 0 }}>
                    <button type="submit" className="pill-btn pill-btn-primary pill-btn-sm">
                      + Add Service
                    </button>
                  </div>
                </form>
                {srvNotice && <div className="status-banner">{srvNotice}</div>}
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h3>Active Services ({services.length})</h3>
                </div>
                <div className="admin-inquiry-list">
                  {services.map((srv) => (
                    <div className="admin-inquiry-row" key={srv.id}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <img
                          src={srv.image}
                          alt={srv.title}
                          style={{ width: '72px', height: '52px', objectFit: 'cover', borderRadius: '10px' }}
                        />
                        <div>
                          <strong>{srv.title}</strong>
                          <span className="admin-sub-meta">
                            {srv.tag} • {srv.category.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <label className="pill-btn pill-btn-outline pill-btn-sm" style={{ cursor: 'pointer' }}>
                          Change Photo
                          <input
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={(e) => handleExistingServiceFileUpload(srv.id, e)}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => deleteService(srv.id)}
                          className="admin-delete-btn"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: GALLERY */}
          {activeTab === 'gallery' && (
            <div className="admin-products-layout">
              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <div>
                    <h3>Add Product Photo to Gallery Category</h3>
                    <p>Adds a new product with its photo directly to the selected Gallery &amp; Products category.</p>
                  </div>
                  <button type="button" onClick={resetCatalog} className="pill-btn pill-btn-outline pill-btn-sm">
                    Reset Default Gallery
                  </button>
                </div>

                <form onSubmit={handleAddGalleryProduct} className="admin-add-grid">
                  <div className="field">
                    <label htmlFor="galCatSelect">Gallery Category *</label>
                    <select
                      id="galCatSelect"
                      value={galProdForm.categoryId}
                      onChange={(e) => setGalProdForm((g) => ({ ...g, categoryId: e.target.value }))}
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id} — {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="galProdSno">Product Code *</label>
                    <input
                      id="galProdSno"
                      type="text"
                      placeholder="e.g. 086"
                      value={galProdForm.sno}
                      onChange={(e) => setGalProdForm((g) => ({ ...g, sno: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="galProdName">Product Name *</label>
                    <input
                      id="galProdName"
                      type="text"
                      placeholder="e.g. Surya Power Gel"
                      value={galProdForm.name}
                      onChange={(e) => setGalProdForm((g) => ({ ...g, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="galProdBrand">Brand *</label>
                    <select
                      id="galProdBrand"
                      value={galProdForm.brand}
                      onChange={(e) => setGalProdForm((g) => ({ ...g, brand: e.target.value }))}
                    >
                      {BRANDS.map((b) => (
                        <option key={b.name} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="galUpload">Upload Photo from Device *</label>
                    <input
                      id="galUpload"
                      type="file"
                      accept="image/*"
                      onChange={handleGalProdFileUpload}
                    />
                  </div>
                  <div className="field" style={{ flexDirection: 'row', alignItems: 'center', gap: '14px' }}>
                    <img
                      src={galProdForm.image}
                      alt="Gallery preview"
                      style={{ width: '96px', height: '64px', objectFit: 'cover', borderRadius: '10px', border: '1px solid var(--hairline)' }}
                    />
                    <span className="admin-sub-meta">Selected photo preview</span>
                  </div>
                  <div className="field full" style={{ marginBottom: 0 }}>
                    <button type="submit" className="pill-btn pill-btn-primary pill-btn-sm">
                      + Add Product Photo to Gallery
                    </button>
                  </div>
                </form>
                {galNotice && <div className="status-banner">{galNotice}</div>}
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <div>
                    <h3>14 Category Gallery Photos ({categories.length})</h3>
                    <p>Change the cover photo of any category shown on the Gallery &amp; Products pages.</p>
                  </div>
                </div>
                <div className="admin-gallery-grid">
                  {categories.map((cat) => (
                    <div className="admin-gallery-item" key={cat.id}>
                      <img src={cat.image} alt={cat.title} />
                      <div className="admin-gallery-body">
                        <span className="admin-sub-meta">Category {cat.id} • {cat.items.length} Products</span>
                        <strong>{cat.title}</strong>
                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                          <label
                            className="pill-btn pill-btn-outline pill-btn-sm"
                            style={{ width: 'fit-content', cursor: 'pointer' }}
                          >
                            Upload Photo
                            <input
                              type="file"
                              accept="image/*"
                              style={{ display: 'none' }}
                              onChange={(e) => handleCategoryFileUpload(cat.id, e)}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => handleCategoryUrlPrompt(cat)}
                            className="pill-btn pill-btn-outline pill-btn-sm"
                          >
                            Paste URL
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: NEW UPDATES */}
          {activeTab === 'updates' && (
            <div className="admin-products-layout">
              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <div>
                    <h3>Publish New Update / Announcement</h3>
                    <p>Publishes directly to the New Updates (/updates) page.</p>
                  </div>
                  <button type="button" onClick={resetUpdates} className="pill-btn pill-btn-outline pill-btn-sm">
                    Reset Default Updates
                  </button>
                </div>

                <form onSubmit={handleAddUpdate} className="admin-add-grid">
                  <div className="field">
                    <label htmlFor="updTitle">Headline / Title *</label>
                    <input
                      id="updTitle"
                      type="text"
                      placeholder="e.g. New High-Speed Filling Line Commissioned"
                      value={updForm.title}
                      onChange={(e) => setUpdForm((u) => ({ ...u, title: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="updTag">Category Tag *</label>
                    <input
                      id="updTag"
                      type="text"
                      placeholder="e.g. MANUFACTURING"
                      value={updForm.tag}
                      onChange={(e) => setUpdForm((u) => ({ ...u, tag: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="updDate">Date / Subtitle</label>
                    <input
                      id="updDate"
                      type="text"
                      placeholder="e.g. December 2026"
                      value={updForm.date}
                      onChange={(e) => setUpdForm((u) => ({ ...u, date: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="updUpload">Upload Photo from Device</label>
                    <input
                      id="updUpload"
                      type="file"
                      accept="image/*"
                      onChange={handleUpdateFileUpload}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="updCta">CTA Button Label</label>
                    <input
                      id="updCta"
                      type="text"
                      placeholder="e.g. Explore Products →"
                      value={updForm.cta}
                      onChange={(e) => setUpdForm((u) => ({ ...u, cta: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="updTo">Target Page</label>
                    <select
                      id="updTo"
                      value={updForm.to}
                      onChange={(e) => setUpdForm((u) => ({ ...u, to: e.target.value }))}
                    >
                      <option value="/contact">Contact</option>
                      <option value="/solutions">Products</option>
                      <option value="/services">Services</option>
                      <option value="/gallery">Gallery</option>
                      <option value="/science">Quality &amp; R&amp;D</option>
                    </select>
                  </div>
                  <div className="field full">
                    <label htmlFor="updSummary">Short Summary *</label>
                    <input
                      id="updSummary"
                      type="text"
                      placeholder="1-line summary shown on the update card..."
                      value={updForm.summary}
                      onChange={(e) => setUpdForm((u) => ({ ...u, summary: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="updBody">Full Update Details</label>
                    <textarea
                      id="updBody"
                      rows="3"
                      placeholder="Detailed announcement shown when clicked..."
                      value={updForm.body}
                      onChange={(e) => setUpdForm((u) => ({ ...u, body: e.target.value }))}
                    />
                  </div>
                  <div className="field full" style={{ marginBottom: 0 }}>
                    <button type="submit" className="pill-btn pill-btn-primary pill-btn-sm">
                      + Publish Update
                    </button>
                  </div>
                </form>
                {updNotice && <div className="status-banner">{updNotice}</div>}
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h3>Active Updates ({updates.length})</h3>
                </div>
                <div className="admin-inquiry-list">
                  {updates.map((u) => (
                    <div className="admin-inquiry-row" key={u.id}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <img
                          src={u.src}
                          alt={u.title}
                          style={{ width: '72px', height: '52px', objectFit: 'cover', borderRadius: '10px' }}
                        />
                        <div>
                          <strong>{u.title}</strong>
                          <span className="admin-sub-meta">
                            {u.tag} • {u.date}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteUpdate(u.id)}
                        className="admin-delete-btn"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: CAREERS / JOB ROLES */}
          {activeTab === 'careers' && (
            <div className="admin-products-layout">
              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <div>
                    <h3>Add New Job Role</h3>
                    <p>Publishes directly to the Career (/career) page openings list.</p>
                  </div>
                  <button type="button" onClick={resetCareers} className="pill-btn pill-btn-outline pill-btn-sm">
                    Reset Default Roles
                  </button>
                </div>

                <form onSubmit={handleAddCareer} className="admin-add-grid">
                  <div className="field">
                    <label htmlFor="carTitle">Job Role Title *</label>
                    <input
                      id="carTitle"
                      type="text"
                      placeholder="e.g. R&D Formulation Chemist"
                      value={carForm.title}
                      onChange={(e) => setCarForm((c) => ({ ...c, title: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="carDept">Department *</label>
                    <input
                      id="carDept"
                      type="text"
                      placeholder="e.g. QUALITY & R&D"
                      value={carForm.dept}
                      onChange={(e) => setCarForm((c) => ({ ...c, dept: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="carType">Employment Type</label>
                    <select
                      id="carType"
                      value={carForm.type}
                      onChange={(e) => setCarForm((c) => ({ ...c, type: e.target.value }))}
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Internship">Internship</option>
                      <option value="Contract">Contract</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="carLoc">Location</label>
                    <input
                      id="carLoc"
                      type="text"
                      value={carForm.location}
                      onChange={(e) => setCarForm((c) => ({ ...c, location: e.target.value }))}
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="carDesc">Role Responsibilities *</label>
                    <textarea
                      id="carDesc"
                      rows="3"
                      placeholder="Describe responsibilities and qualifications..."
                      value={carForm.desc}
                      onChange={(e) => setCarForm((c) => ({ ...c, desc: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field full" style={{ marginBottom: 0 }}>
                    <button type="submit" className="pill-btn pill-btn-primary pill-btn-sm">
                      + Post Job Role
                    </button>
                  </div>
                </form>
                {carNotice && <div className="status-banner">{carNotice}</div>}
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h3>Open Job Roles ({careers.length})</h3>
                </div>
                <div className="admin-inquiry-list">
                  {careers.map((role) => (
                    <div className="admin-inquiry-row" key={role.id}>
                      <div>
                        <strong>{role.title}</strong>
                        <span className="admin-sub-meta">
                          {role.dept} • {role.type} • {role.location}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteCareer(role.id)}
                        className="admin-delete-btn"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="admin-panel-card">
              <div className="admin-card-head">
                <div>
                  <h3>Contact &amp; Leadership Settings</h3>
                  <p>Updates reflect across Leadership, Contact, and Footer.</p>
                </div>
              </div>

              <form onSubmit={handleSaveSettings} className="form-grid">
                <div className="field">
                  <label htmlFor="setLeader1">Leader 1</label>
                  <input
                    id="setLeader1"
                    type="text"
                    value={settingsForm.leader1}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, leader1: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="setLeader2">Leader 2</label>
                  <input
                    id="setLeader2"
                    type="text"
                    value={settingsForm.leader2}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, leader2: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="setPhone1">Phone 1</label>
                  <input
                    id="setPhone1"
                    type="text"
                    value={settingsForm.phone1}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, phone1: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="setPhone2">Phone 2</label>
                  <input
                    id="setPhone2"
                    type="text"
                    value={settingsForm.phone2}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, phone2: e.target.value }))}
                  />
                </div>
                <div className="field full">
                  <label htmlFor="setEmail">Official Email</label>
                  <input
                    id="setEmail"
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, email: e.target.value }))}
                  />
                </div>
                <div className="field full">
                  <label htmlFor="setAddress">Facility Address</label>
                  <textarea
                    id="setAddress"
                    rows="2"
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, address: e.target.value }))}
                  />
                </div>
                <div className="field full">
                  <button type="submit" className="pill-btn pill-btn-primary">
                    Save Website Settings
                  </button>
                </div>
              </form>
              {settingsSaved && (
                <div className="status-banner">Settings saved and updated across the website!</div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
