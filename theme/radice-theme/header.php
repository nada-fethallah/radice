<?php
/**
 * The header for RADICE theme
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?> dir="<?php echo is_rtl() ? 'rtl' : 'ltr'; ?>">
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="<?php echo get_template_directory_uri(); ?>/../../assets/logos/symbol-navy.svg">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <a href="<?php echo esc_url(home_url('/')); ?>" class="header-logo" aria-label="<?php bloginfo('name'); ?>">
        <img src="<?php echo get_template_directory_uri(); ?>/../../assets/logos/logo-white.svg" alt="<?php bloginfo('name'); ?>" class="logo-light">
        <img src="<?php echo get_template_directory_uri(); ?>/../../assets/logos/logo-navy.svg" alt="<?php bloginfo('name'); ?>" class="logo-dark">
      </a>

      <nav class="header-nav" aria-label="Navigation principale">
        <ul class="nav-list">
          <li class="nav-item active"><a href="<?php echo esc_url(home_url('/')); ?>" class="nav-link" data-i18n="navHome">Accueil</a></li>
          <li class="nav-item"><a href="#about" class="nav-link" data-i18n="navAbout">À Propos</a></li>
          <li class="nav-item has-dropdown">
            <a href="#residences" class="nav-link">
              <span data-i18n="navResidences">Nos Résidences</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
            </a>
            <div class="mega-dropdown" role="region" aria-label="Sélection des résidences RADICE">
              <div class="mega-dropdown-header">
                <span class="mega-header-tag">Adresses d'exception à Oran</span>
                <a href="#residences" class="mega-header-link">Voir toutes les résidences ↗</a>
              </div>
              <div class="dropdown-grid">
                <a href="#residence-liberte" class="dropdown-card">
                  <div class="dropdown-card-img">
                    <img src="<?php echo get_template_directory_uri(); ?>/../../assets/images/showcase-liberte.jpg" alt="Résidence Liberté">
                    <span class="dropdown-badge" data-i18n="statusLiberte">Commercialisation</span>
                  </div>
                  <div class="dropdown-card-body">
                    <div class="dropdown-card-meta">
                      <span class="meta-tag">Belgaïd · Bir El Djir</span>
                      <span class="meta-types">F3 à F6</span>
                    </div>
                    <h4 data-i18n="dropLiberteTitle">Résidence Liberté</h4>
                    <p data-i18n="dropLiberteSub">3 Blocs résidentiels · 71 à 144 m² · Finitions soignées</p>
                    <span class="dropdown-link-arrow">
                      <span data-i18n="dropExplore">Découvrir la résidence</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </span>
                  </div>
                </a>
                <a href="#residence-renaissance" class="dropdown-card">
                  <div class="dropdown-card-img">
                    <img src="<?php echo get_template_directory_uri(); ?>/../../assets/images/showcase-renaissance.jpg" alt="Résidence Renaissance">
                    <span class="dropdown-badge badge-gold" data-i18n="statusRenaissance">En Lancement</span>
                  </div>
                  <div class="dropdown-card-body">
                    <div class="dropdown-card-meta">
                      <span class="meta-tag">Belgaïd · Oran</span>
                      <span class="meta-types">F3 à F6 Prestige</span>
                    </div>
                    <h4 data-i18n="dropRenaissanceTitle">Résidence Renaissance</h4>
                    <p data-i18n="dropRenaissanceSub">Attiques & Terrasses panoramiques · 67 à 192 m²</p>
                    <span class="dropdown-link-arrow">
                      <span data-i18n="dropExplore">Découvrir la résidence</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </span>
                  </div>
                </a>
              </div>
              <div class="mega-dropdown-footer">
                <div class="mega-footer-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>
                  <span>Espace Ventes : <strong>311 Chemin de wilaya 75, Belgaïd</strong></span>
                </div>
                <a href="tel:+213660673938" class="mega-footer-phone" aria-label="Téléphoner au service commercial">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span>0660 67 39 38</span>
                </a>
              </div>
            </div>
          </li>
          <li class="nav-item"><a href="#reassurance" class="nav-link" data-i18n="reassurEyebrow">Excellence</a></li>
          <li class="nav-item"><a href="#register" class="nav-link" data-i18n="navContact">Contact</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <!-- Hotline VIP Concierge -->
        <a href="tel:+213660673938" class="header-phone" aria-label="Appeler notre équipe commerciale">
          <span class="phone-pulse" aria-hidden="true"></span>
          <svg class="phone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span class="phone-text">0660 67 39 38</span>
        </a>

        <div class="lang-switcher" aria-label="Changer de langue">
          <button class="lang-btn active" data-lang="fr" aria-label="Version française">FR</button>
          <span class="lang-divider">|</span>
          <button class="lang-btn" data-lang="ar" aria-label="النسخة العربية">العربية</button>
        </div>
        <button class="btn-header-cta" data-open-modal aria-label="Prendre Rendez-vous">
          <span data-i18n="navCta">Prendre Rendez-vous</span>
          <svg class="cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M7 17L17 7M17 7H9M17 7V15"/>
          </svg>
        </button>
        <button class="burger-btn" aria-label="Menu Mobile" aria-expanded="false" aria-controls="mobileDrawer">
          <span class="burger-bar"></span>
          <span class="burger-bar"></span>
          <span class="burger-bar"></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Menu Tiroir Mobile Off-Canvas Haute Couture -->
  <aside class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
    <div class="drawer-backdrop" aria-hidden="true"></div>
    <div class="drawer-panel">
      <div class="drawer-top">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="drawer-logo" aria-label="<?php bloginfo('name'); ?>">
          <img src="<?php echo get_template_directory_uri(); ?>/../../assets/logos/logo-white.svg" alt="<?php bloginfo('name'); ?>">
        </a>
        <button class="drawer-close-btn" aria-label="Fermer le menu">&times;</button>
      </div>

      <div class="drawer-location-tag">
        <span>Belgaïd · Oran · Algérie</span>
      </div>

      <nav class="drawer-nav">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="drawer-link active">
          <span class="drawer-link-num">01</span>
          <span class="drawer-link-text" data-i18n="navHome">Accueil</span>
        </a>
        <a href="#about" class="drawer-link">
          <span class="drawer-link-num">02</span>
          <span class="drawer-link-text" data-i18n="navAbout">À Propos</span>
        </a>

        <!-- Accordion Résidences dans Drawer Mobile -->
        <div class="drawer-accordion">
          <div class="drawer-accordion-header" role="button" tabindex="0" aria-expanded="false">
            <div class="drawer-accordion-title">
              <span class="drawer-link-num">03</span>
              <span class="drawer-link-text" data-i18n="navResidences">Nos Résidences</span>
            </div>
            <svg class="drawer-accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          </div>
          <div class="drawer-accordion-body">
            <a href="#residence-liberte" class="drawer-residence-card">
              <div class="drawer-residence-thumb">
                <img src="<?php echo get_template_directory_uri(); ?>/../../assets/images/showcase-liberte.jpg" alt="Résidence Liberté">
              </div>
              <div class="drawer-residence-info">
                <span class="residence-badge" data-i18n="statusLiberte">Commercialisation</span>
                <strong data-i18n="dropLiberteTitle">Résidence Liberté</strong>
                <span>Belgaïd · Bir El Djir · F3 à F6</span>
              </div>
            </a>
            <a href="#residence-renaissance" class="drawer-residence-card">
              <div class="drawer-residence-thumb">
                <img src="<?php echo get_template_directory_uri(); ?>/../../assets/images/showcase-renaissance.jpg" alt="Résidence Renaissance">
              </div>
              <div class="drawer-residence-info">
                <span class="residence-badge badge-gold" data-i18n="statusRenaissance">En Lancement</span>
                <strong data-i18n="dropRenaissanceTitle">Résidence Renaissance</strong>
                <span>Belgaïd · Oran · F3 à F6 Prestige</span>
              </div>
            </a>
          </div>
        </div>

        <a href="#reassurance" class="drawer-link">
          <span class="drawer-link-num">04</span>
          <span class="drawer-link-text" data-i18n="reassurEyebrow">Excellence</span>
        </a>
        <a href="#register" class="drawer-link">
          <span class="drawer-link-num">05</span>
          <span class="drawer-link-text" data-i18n="navContact">Contact</span>
        </a>
      </nav>

      <div class="drawer-bottom">
        <div class="drawer-quick-contacts">
          <a href="tel:+213660673938" class="drawer-contact-item" aria-label="Téléphoner à RADICE">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>0660 67 39 38</span>
          </a>
          <a href="https://wa.me/213660673938" target="_blank" rel="noopener noreferrer" class="drawer-contact-item" aria-label="Contacter RADICE sur WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.07c-.24.67-1.38 1.28-1.92 1.36-.5.07-1.15.1-3.32-.8-2.77-1.15-4.57-3.95-4.71-4.13-.14-.19-1.13-1.5-1.13-2.87 0-1.37.72-2.04.97-2.32.25-.28.56-.35.75-.35.19 0 .37 0 .53.01.17.01.4.06.61.57.22.52.75 1.83.82 1.96.07.14.11.3.02.48-.09.19-.14.3-.28.46-.14.16-.3.35-.43.47-.14.14-.29.29-.12.58.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.29 2.34 1.44.29.14.46.12.63-.07.17-.19.74-.86.94-1.16.19-.29.39-.24.66-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.33.07.12.07.7-.17 1.37z"/></svg>
            <span>WhatsApp</span>
          </a>
        </div>

        <div class="drawer-lang-wrap">
          <div class="lang-switcher">
            <button class="lang-btn active" data-lang="fr">FRANÇAIS</button>
            <span class="lang-divider">|</span>
            <button class="lang-btn" data-lang="ar">العربية</button>
          </div>
        </div>

        <button class="btn btn-primary-gold drawer-cta-btn" data-open-modal style="width:100%;">
          <span data-i18n="navCta">Prendre Rendez-vous</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H9M17 7V15"/></svg>
        </button>
      </div>
    </div>
  </aside>
