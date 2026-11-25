<?php
/**
 * Front Page Template - Page Accueil RADICE
 */
get_header(); ?>

<main id="main-content">
  <!-- 1. Hero Slider -->
  <section class="hero-slider-section" aria-label="Carrousel des résidences de prestige">
    <div class="slider-track">
      <article class="slide is-active" data-slide="0">
        <div class="slide-media">
          <img src="<?php echo get_template_directory_uri(); ?>/../../assets/images/hero-skyline.jpg" alt="Skyline architecture prestige RADICE Oran">
          <div class="slide-overlay"></div>
        </div>
        <div class="container slide-content-wrap">
          <div class="slide-content">
            <span class="slide-eyebrow" data-i18n="hero1Eyebrow">Promotion Immobilière d'Exception • Oran</span>
            <h1 class="slide-title" data-i18n="hero1Title">L'architecture qui revient à l'essentiel.</h1>
            <p class="slide-subtitle" data-i18n="hero1Subtitle">
              Des résidences pensées pour bien vivre, façonnées avec rigueur et élégance au cœur des emplacements les plus recherchés d'Oran.
            </p>
            <div class="slide-actions">
              <a href="#residences" class="btn btn-primary-gold">
                <span data-i18n="hero1Cta1">Découvrir Nos Résidences</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="#register" class="btn btn-outline-white">
                <span data-i18n="hero1Cta2">Enregistrer Votre Intérêt</span>
              </a>
            </div>
          </div>
        </div>
      </article>

      <article class="slide" data-slide="1">
        <div class="slide-media">
          <video muted loop playsinline preload="auto">
            <source src="<?php echo get_template_directory_uri(); ?>/../../assets/videos/hero-liberte.mp4" type="video/mp4">
          </video>
          <div class="slide-overlay"></div>
        </div>
        <div class="container slide-content-wrap">
          <div class="slide-content">
            <span class="slide-eyebrow" data-i18n="hero2Eyebrow">Belgaïd – Bir El Djir, Oran</span>
            <h2 class="slide-title" data-i18n="hero2Title">Résidence Liberté</h2>
            <p class="slide-subtitle" data-i18n="hero2Subtitle">
              « Vivez à votre rythme » — Une harmonie architecturale exceptionnelle alliant sérénité, sécurité renforcée et confort contemporain.
            </p>
            <div class="slide-specs">
              <span class="spec-pill"><span data-i18n="hero2Spec1">3 Blocs Résidentiels</span></span>
              <span class="spec-pill"><span data-i18n="hero2Spec2">Typologies F3 à F6 (71 à 144 m²)</span></span>
              <span class="spec-pill"><span data-i18n="hero2Spec3">Emplacement Privilégié</span></span>
            </div>
            <div class="slide-actions">
              <a href="#residence-liberte" class="btn btn-primary-gold">
                <span data-i18n="hero2Cta1">Explorer la Résidence</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <button class="btn btn-outline-white" data-open-modal data-residence="Résidence Liberté">
                <span data-i18n="hero2Cta2">Télécharger la Brochure</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      <article class="slide" data-slide="2">
        <div class="slide-media">
          <video muted loop playsinline preload="auto">
            <source src="<?php echo get_template_directory_uri(); ?>/../../assets/videos/hero-renaissance.mp4" type="video/mp4">
          </video>
          <div class="slide-overlay"></div>
        </div>
        <div class="container slide-content-wrap">
          <div class="slide-content">
            <span class="slide-eyebrow" data-i18n="hero3Eyebrow">Belgaïd – Oran</span>
            <h2 class="slide-title" data-i18n="hero3Title">Résidence Renaissance</h2>
            <p class="slide-subtitle" data-i18n="hero3Subtitle">
              « Construire votre quotidien » — L'alliance magistrale d'espaces généreux, d'attiques avec terrasses et d'une conception familiale tournée vers l'avenir.
            </p>
            <div class="slide-specs">
              <span class="spec-pill"><span data-i18n="hero3Spec1">Typologies F3 à F6 (67 à 192 m²)</span></span>
              <span class="spec-pill"><span data-i18n="hero3Spec2">Espaces Attiques & Terrasses</span></span>
              <span class="spec-pill"><span data-i18n="hero3Spec3">Finitions Haut Standing</span></span>
            </div>
            <div class="slide-actions">
              <a href="#residence-renaissance" class="btn btn-primary-gold">
                <span data-i18n="hero3Cta1">Explorer la Résidence</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <button class="btn btn-outline-white" data-open-modal data-residence="Résidence Renaissance">
                <span data-i18n="hero3Cta2">Demander les Plans</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>

    <!-- Contrôles -->
    <div class="slider-controls">
      <div class="container slider-controls-inner">
        <div class="slider-pagination">
          <div class="pagination-item is-active" data-slide-index="0"></div>
          <div class="pagination-item" data-slide-index="1"></div>
          <div class="pagination-item" data-slide-index="2"></div>
        </div>
        <div class="slider-counter">
          <span class="counter-current">01</span><span class="counter-separator">/</span><span class="counter-total">03</span>
        </div>
        <div class="slider-arrows">
          <button class="arrow-btn arrow-btn-prev" aria-label="Précédent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
          <button class="arrow-btn arrow-btn-next" aria-label="Suivant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. Présentation RADICE -->
  <section class="section-about" id="about">
    <div class="container">
      <div class="about-grid">
        <div class="about-content">
          <span class="about-header-tag" data-i18n="aboutTag">Présentation RADICE</span>
          <h2 class="about-title" data-i18n="aboutTitle">Créateur de résidences d'exception à Oran</h2>
          <p class="about-lead" data-i18n="aboutLead">RADICE Promotion Immobilière réinvente les standards de l'habitat de standing à Oran à travers des réalisations emblématiques.</p>
          <p class="about-text" data-i18n="aboutText">Fondée sur une exigence intransigeante de qualité, notre démarche privilégie la pérennité architecturale, la noblesse des matériaux et le bien-être absolu des résidents.</p>
          <blockquote class="about-quote" data-i18n="aboutQuote">« L'architecture qui revient à l'essentiel. Des résidences pensées pour bien vivre. »</blockquote>
          <div class="stats-strip">
            <div class="stat-item"><span class="stat-number">100%</span><span class="stat-label" data-i18n="aboutStat1Label">Matériaux Nobles</span></div>
            <div class="stat-item"><span class="stat-number">2</span><span class="stat-label" data-i18n="aboutStat2Label">Projets d'Envergure</span></div>
            <div class="stat-item"><span class="stat-number">24/7</span><span class="stat-label" data-i18n="aboutStat3Label">Sécurité & Services</span></div>
          </div>
        </div>
        <div class="about-visual">
          <div class="about-img-frame">
            <img src="<?php echo get_template_directory_uri(); ?>/../../assets/images/manifeste-about.jpg" alt="Manifeste RADICE">
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. Résidences Phares -->
  <section class="section-residences" id="residences">
    <div class="container">
      <div class="section-head-center">
        <span class="section-eyebrow" data-i18n="residencesEyebrow">Nos Réalisations Emblématiques</span>
        <h2 class="section-main-title" data-i18n="residencesTitle">Des Adresses Rares, Pensées pour Vous</h2>
      </div>
      <div class="residences-grid">
        <!-- Liberté -->
        <article class="residence-card" id="residence-liberte">
          <div class="residence-image-box">
            <img src="<?php echo get_template_directory_uri(); ?>/../../assets/images/showcase-liberte.jpg" alt="Résidence Liberté">
            <span class="residence-status" data-i18n="statusLiberte">Commercialisation</span>
          </div>
          <div class="residence-card-content">
            <span class="residence-tagline" data-i18n="liberteTagline">« Vivez à votre rythme »</span>
            <h3 class="residence-name" data-i18n="liberteName">Résidence Liberté</h3>
            <p class="residence-brief" data-i18n="liberteDesc">Composée de 3 blocs élégants, la Résidence Liberté offre des appartements lumineux aux finitions soignées à Belgaïd.</p>
            <div class="specs-meta-grid">
              <div class="spec-meta-item"><span class="spec-meta-label">Configuration</span><span class="spec-meta-value">3 Blocs</span></div>
              <div class="spec-meta-item"><span class="spec-meta-label">Typologies</span><span class="spec-meta-value">F3, F4, F5, F6</span></div>
              <div class="spec-meta-item"><span class="spec-meta-label">Surfaces</span><span class="spec-meta-value">71 à 144 m²</span></div>
              <div class="spec-meta-item"><span class="spec-meta-label">Sécurité</span><span class="spec-meta-value">24/7</span></div>
            </div>
            <div class="residence-card-actions">
              <button class="btn btn-primary-navy" data-open-modal data-residence="Résidence Liberté"><span data-i18n="btnDetails">Fiche Détaillée</span></button>
              <a href="<?php echo get_template_directory_uri(); ?>/../../assets/docs/brochure-residence-liberte.pdf" target="_blank" class="btn-download-pdf"><span data-i18n="btnBrochure">Brochure PDF</span></a>
            </div>
          </div>
        </article>

        <!-- Renaissance -->
        <article class="residence-card" id="residence-renaissance">
          <div class="residence-image-box">
            <img src="<?php echo get_template_directory_uri(); ?>/../../assets/images/showcase-renaissance.jpg" alt="Résidence Renaissance">
            <span class="residence-status" data-i18n="statusRenaissance">En Lancement</span>
          </div>
          <div class="residence-card-content">
            <span class="residence-tagline" data-i18n="renaissanceTagline">« Construire votre quotidien »</span>
            <h3 class="residence-name" data-i18n="renaissanceName">Résidence Renaissance</h3>
            <p class="residence-brief" data-i18n="renaissanceDesc">Une signature contemporaine offrant des appartements d'exception du F3 au F6 avec grands attiques.</p>
            <div class="specs-meta-grid">
              <div class="spec-meta-item"><span class="spec-meta-label">Concept</span><span class="spec-meta-value">Attiques & Terrasses</span></div>
              <div class="spec-meta-item"><span class="spec-meta-label">Typologies</span><span class="spec-meta-value">F3 à F6</span></div>
              <div class="spec-meta-item"><span class="spec-meta-label">Surfaces</span><span class="spec-meta-value">67 à 192 m²</span></div>
              <div class="spec-meta-item"><span class="spec-meta-label">Cadre</span><span class="spec-meta-value">Design Épuré</span></div>
            </div>
            <div class="residence-card-actions">
              <button class="btn btn-primary-navy" data-open-modal data-residence="Résidence Renaissance"><span data-i18n="btnDetails">Fiche Détaillée</span></button>
              <a href="<?php echo get_template_directory_uri(); ?>/../../assets/docs/brochure-residence-renaissance.pdf" target="_blank" class="btn-download-pdf"><span data-i18n="btnBrochure">Brochure PDF</span></a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 4. Réassurance -->
  <section class="section-reassurance" id="reassurance">
    <div class="container">
      <div class="reassurance-head">
        <span class="section-eyebrow" data-i18n="reassurEyebrow">Les Piliers de l'Excellence</span>
        <h2 class="section-main-title" data-i18n="reassurTitle">Pourquoi Choisir RADICE ?</h2>
      </div>
      <div class="pillars-grid">
        <div class="pillar-card"><h3 class="pillar-title" data-i18n="pillar1Title">Emplacement Stratégique</h3><p class="pillar-text" data-i18n="pillar1Text">Idéalement situées à Belgaïd (Bir El Djir), accès immédiat aux commodités d'Oran.</p></div>
        <div class="pillar-card"><h3 class="pillar-title" data-i18n="pillar2Title">Architecture Intemporelle</h3><p class="pillar-text" data-i18n="pillar2Text">Lignes épurées contemporaines, apport optimal de lumière naturelle.</p></div>
        <div class="pillar-card"><h3 class="pillar-title" data-i18n="pillar3Title">Sécurité & Sérénité 24/7</h3><p class="pillar-text" data-i18n="pillar3Text">Contrôle d'accès électronique, conciergerie et vidéophonie.</p></div>
        <div class="pillar-card"><h3 class="pillar-title" data-i18n="pillar4Title">Standing & Matériaux Nobles</h3><p class="pillar-text" data-i18n="pillar4Text">Isolation renforcée, équipements sanitaires et boiseries haut de gamme.</p></div>
      </div>
    </div>
  </section>

  <!-- 5. Register Your Interest Form -->
  <section class="section-register" id="register">
    <div class="container">
      <div class="register-card-wrapper">
        <div class="register-layout">
          <div class="register-info-col">
            <div>
              <span class="register-eyebrow" data-i18n="regEyebrow">Accompagnement Sur-Mesure</span>
              <h2 class="register-main-title" data-i18n="regTitle">Enregistrez Votre Intérêt</h2>
              <p class="register-subtext" data-i18n="regSubtext">Nos conseillers dédiés vous répondent sous 24h pour vous faire découvrir nos opportunités.</p>
            </div>
            <div class="register-direct-contact">
              <div class="direct-item"><span>0660 67 39 38 / 0658 03 08 20</span></div>
              <div class="direct-item"><span>info@radicepromotion.com</span></div>
              <div class="direct-item"><span>311 Chemin de wilaya 75, Belgaïd, Oran</span></div>
            </div>
          </div>
          <div class="register-form-col">
            <form class="binaa-form" id="binaaLeadForm">
              <div class="form-row">
                <div class="form-group"><label for="leadFirstName"><span data-i18n="labelFirstName">Prénom</span> *</label><input type="text" id="leadFirstName" class="binaa-input" required></div>
                <div class="form-group"><label for="leadLastName"><span data-i18n="labelLastName">Nom</span> *</label><input type="text" id="leadLastName" class="binaa-input" required></div>
              </div>
              <div class="form-row">
                <div class="form-group"><label for="leadEmail"><span data-i18n="labelEmail">Email</span> *</label><input type="email" id="leadEmail" class="binaa-input" required></div>
                <div class="form-group"><label for="leadPhone"><span data-i18n="labelPhone">Téléphone</span> *</label><input type="tel" id="leadPhone" class="binaa-input" required></div>
              </div>
              <div class="form-row">
                <div class="form-group"><label for="leadResidence"><span data-i18n="labelResidence">Résidence</span> *</label>
                  <select id="leadResidence" class="binaa-select" required>
                    <option value="Résidence Liberté">Résidence Liberté</option>
                    <option value="Résidence Renaissance">Résidence Renaissance</option>
                    <option value="Les deux résidences">Les deux résidences</option>
                  </select>
                </div>
                <div class="form-group"><label for="leadTypology" data-i18n="labelTypology">Typologie</label>
                  <select id="leadTypology" class="binaa-select">
                    <option value="F3">Appartement F3</option>
                    <option value="F4">Appartement F4</option>
                    <option value="F5">Appartement F5</option>
                    <option value="F6">Appartement F6 / Attique</option>
                  </select>
                </div>
              </div>
              <button type="submit" class="btn-submit-lead" data-i18n="btnSubmitLead">Enregistrer Mon Intérêt</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>

<?php get_footer(); ?>
