/**
 * ============================================
 * CV MASTER PRO - APPLICATION JAVASCRIPT
 * ============================================
 * Générateur de CV professionnel avec :
 * - Support multilingue (FR/EN)
 * - 3 templates et 6 thèmes de couleurs
 * - Réorganisation des sections
 * - Export PDF avec mode 1 page
 * - Date picker calendrier
 * ============================================
 */

// ==================== TRADUCTIONS ====================
const translations = {
    fr: {
        // Header
        onePageMode: '1 Page Strict',
        downloadPdf: 'Télécharger PDF',
        livePreview: 'Prévisualisation en temps réel',

        // Sections
        sectionIdentity: 'Identité',
        sectionSummary: 'Résumé Professionnel',
        sectionExperience: 'Expérience Professionnelle',
        sectionEducation: 'Formation',
        sectionProjects: 'Projets',
        sectionCertifications: 'Certifications',
        sectionSkills: 'Compétences',
        sectionLanguages: 'Langues',
        sectionInterests: "Centres d'intérêt",

        // Labels
        labelPhoto: 'Photo de profil',
        uploadPhoto: 'Charger une photo',
        labelName: 'Nom complet',
        labelTitle: 'Titre professionnel',
        labelPhone: 'Téléphone',
        labelAddress: 'Ville / Pays',
        labelSummaryHint: 'Décrivez votre profil en 3-5 lignes',
        labelInterestsHint: 'Séparez par des virgules',

        // Boutons
        addExperience: 'Ajouter une expérience',
        addEducation: 'Ajouter une formation',
        addProject: 'Ajouter un projet',
        addCertification: 'Ajouter une certification',
        addSkill: 'Ajouter une compétence',
        addLanguage: 'Ajouter une langue',

        // Placeholders
        phPosition: 'Poste occupé',
        phCompany: 'Entreprise',
        phStartDate: 'Date début',
        phEndDate: 'Date fin (ou "Présent")',
        phDescription: 'Description des responsabilités...',
        phDiploma: 'Diplôme / Certification',
        phSchool: 'Établissement',
        phProjectName: 'Nom du projet',
        phProjectDesc: 'Description du projet...',
        phCertName: 'Nom de la certification',
        phCertOrg: 'Organisme',
        phCertDate: 'Date obtention',
        phSkillName: 'Compétence',
        phLanguage: 'Langue',

        // Niveaux
        levelBeginner: 'Débutant',
        levelIntermediate: 'Intermédiaire',
        levelAdvanced: 'Avancé',
        levelExpert: 'Expert',
        levelNative: 'Natif',
        levelFluent: 'Courant',
        levelBasic: 'Notions',

        // CV Labels
        cvContact: 'Contact',
        cvSkills: 'Compétences',
        cvLanguages: 'Langues',
        cvProfile: 'Profil',
        cvExperience: 'Expérience',
        cvEducation: 'Formation',
        cvProjects: 'Projets',
        cvCertifications: 'Certifications',
        cvInterests: "Centres d'intérêt",
        cvPresent: 'Présent',

        // PDF
        pdfPrompt: '📄 Entrez le nom du fichier PDF :',
        pdfDefaultName: 'Mon_CV',
        pdfGenerating: 'Génération en cours...',
        pdfError: 'Une erreur est survenue lors de la génération du PDF.'
    },
    en: {
        // Header
        onePageMode: 'Strict 1 Page',
        downloadPdf: 'Download PDF',
        livePreview: 'Live Preview',

        // Sections
        sectionIdentity: 'Identity',
        sectionSummary: 'Professional Summary',
        sectionExperience: 'Work Experience',
        sectionEducation: 'Education',
        sectionProjects: 'Projects',
        sectionCertifications: 'Certifications',
        sectionSkills: 'Skills',
        sectionLanguages: 'Languages',
        sectionInterests: 'Interests',

        // Labels
        labelPhoto: 'Profile Photo',
        uploadPhoto: 'Upload photo',
        labelName: 'Full Name',
        labelTitle: 'Job Title',
        labelPhone: 'Phone',
        labelAddress: 'City / Country',
        labelSummaryHint: 'Describe your profile in 3-5 lines',
        labelInterestsHint: 'Separate with commas',

        // Boutons
        addExperience: 'Add experience',
        addEducation: 'Add education',
        addProject: 'Add project',
        addCertification: 'Add certification',
        addSkill: 'Add skill',
        addLanguage: 'Add language',

        // Placeholders
        phPosition: 'Position',
        phCompany: 'Company',
        phStartDate: 'Start date',
        phEndDate: 'End date (or "Present")',
        phDescription: 'Job responsibilities...',
        phDiploma: 'Degree / Certification',
        phSchool: 'Institution',
        phProjectName: 'Project name',
        phProjectDesc: 'Project description...',
        phCertName: 'Certification name',
        phCertOrg: 'Organization',
        phCertDate: 'Date obtained',
        phSkillName: 'Skill',
        phLanguage: 'Language',

        // Niveaux
        levelBeginner: 'Beginner',
        levelIntermediate: 'Intermediate',
        levelAdvanced: 'Advanced',
        levelExpert: 'Expert',
        levelNative: 'Native',
        levelFluent: 'Fluent',
        levelBasic: 'Basic',

        // CV Labels
        cvContact: 'Contact',
        cvSkills: 'Skills',
        cvLanguages: 'Languages',
        cvProfile: 'Profile',
        cvExperience: 'Experience',
        cvEducation: 'Education',
        cvProjects: 'Projects',
        cvCertifications: 'Certifications',
        cvInterests: 'Interests',
        cvPresent: 'Present',

        // PDF
        pdfPrompt: '📄 Enter the PDF filename:',
        pdfDefaultName: 'My_Resume',
        pdfGenerating: 'Generating...',
        pdfError: 'An error occurred while generating the PDF.'
    }
};

// ==================== ÉTAT DE L'APPLICATION ====================
const cvData = {
    // Infos personnelles
    photo: null,
    nom: '',
    titre: '',
    email: '',
    tel: '',
    adresse: '',
    linkedin: '',
    github: '',
    resume: '',
    interets: '',

    // Listes dynamiques
    experiences: [],
    formations: [],
    projets: [],
    certifications: [],
    competences: [],
    langues: [],

    // Paramètres
    template: 'sidebar',
    theme: 'bleu-nuit',
    language: 'fr',
    onePageMode: false,

    // Ordre des sections (pour la réorganisation)
    sectionOrder: ['resume', 'experiences', 'formations', 'projets', 'certifications', 'competences', 'langues', 'interets']
};

// Compteurs pour IDs uniques
let idCounters = {
    experiences: 0,
    formations: 0,
    projets: 0,
    certifications: 0,
    competences: 0,
    langues: 0
};

// ==================== INITIALISATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSelector();
    initTemplateButtons();
    initColorButtons();
    initOnePageMode();
    initSectionToggles();
    initFormListeners();
    initPdfExport();
    initDatePickers();

    // Ajouter les entrées initiales
    addExperience();
    addFormation();
    addCompetence();
    addLangue();

    // Première mise à jour
    updatePreview();
});

// ==================== GESTION DES LANGUES ====================
function initLanguageSelector() {
    const selector = document.getElementById('language-selector');
    selector.addEventListener('change', (e) => {
        cvData.language = e.target.value;
        applyTranslations();
        updatePreview();
    });
}

function applyTranslations() {
    const lang = cvData.language;
    const t = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    // Mettre à jour les placeholders
    updatePlaceholders();

    // Mettre à jour Flatpickr
    if (typeof flatpickr !== 'undefined') {
        flatpickr.localize(lang === 'fr' ? flatpickr.l10ns.fr : flatpickr.l10ns.default);
    }
}

function updatePlaceholders() {
    const lang = cvData.language;
    const t = translations[lang];

    // Placeholders personnels
    const placeholderMap = {
        'input-nom': lang === 'fr' ? 'Jean Dupont' : 'John Doe',
        'input-titre': lang === 'fr' ? 'Développeur Full-Stack' : 'Full-Stack Developer',
        'input-email': 'email@example.com',
        'input-tel': '+33 6 12 34 56 78',
        'input-adresse': lang === 'fr' ? 'Paris, France' : 'New York, USA',
        'input-resume': lang === 'fr' ? 'Professionnel expérimenté...' : 'Experienced professional...',
        'input-interets': lang === 'fr' ? 'Voyages, Photographie...' : 'Travel, Photography...'
    };

    Object.entries(placeholderMap).forEach(([id, placeholder]) => {
        const el = document.getElementById(id);
        if (el) el.placeholder = placeholder;
    });
}

function t(key) {
    return translations[cvData.language][key] || key;
}

// ==================== GESTION DES TEMPLATES ====================
function initTemplateButtons() {
    const buttons = document.querySelectorAll('.template-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            cvData.template = btn.id.replace('template-', '');

            const cvContainer = document.getElementById('cv-preview');
            cvContainer.className = `cv-container cv-${cvData.template === 'header' ? 'header-style' : cvData.template} theme-${cvData.theme}`;
            if (cvData.onePageMode) cvContainer.classList.add('one-page-mode');

            updatePreview();
        });
    });
}

// ==================== GESTION DES COULEURS ====================
function initColorButtons() {
    const buttons = document.querySelectorAll('.color-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            cvData.theme = btn.dataset.color;

            // Mettre à jour la variable CSS
            const themeColors = {
                'bleu-nuit': '#1e3a8a',
                'gris-anthracite': '#374151',
                'marron-chocolat': '#451a03',
                'vert-foret': '#064e3b',
                'bordeaux': '#7f1d1d',
                'noir-classique': '#000000'
            };
            document.documentElement.style.setProperty('--primary-color', themeColors[cvData.theme]);

            const cvContainer = document.getElementById('cv-preview');
            // Retirer les anciennes classes de thème
            cvContainer.className = cvContainer.className.replace(/theme-[\w-]+/g, '').trim();
            cvContainer.classList.add(`theme-${cvData.theme}`);

            updatePreview();
        });
    });
}

// ==================== MODE UNE PAGE ====================
function initOnePageMode() {
    const checkbox = document.getElementById('one-page-mode');
    checkbox.addEventListener('change', (e) => {
        cvData.onePageMode = e.target.checked;

        const cvContainer = document.getElementById('cv-preview');
        if (cvData.onePageMode) {
            cvContainer.classList.add('one-page-mode');
        } else {
            cvContainer.classList.remove('one-page-mode');
        }

        updatePreview();
    });
}

// ==================== SECTIONS ACCORDÉON ====================
function initSectionToggles() {
    document.querySelectorAll('.section-header').forEach(header => {
        header.addEventListener('click', (e) => {
            // Ne pas toggle si on clique sur les boutons de déplacement
            if (e.target.closest('.section-move-btn')) return;

            const sectionName = header.dataset.section;
            const content = document.getElementById(`section-${sectionName}`);
            const chevron = header.querySelector('.fa-chevron-down:last-child');

            if (content) {
                content.classList.toggle('collapsed');
                if (chevron) {
                    chevron.style.transform = content.classList.contains('collapsed') ? 'rotate(-90deg)' : '';
                }
            }
        });
    });
}

// ==================== DÉPLACEMENT DES SECTIONS ====================
function moveSection(button, direction) {
    const formSection = button.closest('.form-section');
    const sectionId = formSection.dataset.sectionId;
    const container = document.getElementById('form-container');
    const sections = Array.from(container.querySelectorAll('.form-section[data-section-id]'));

    // Trouver l'index actuel (en excluant la section identité qui ne bouge pas)
    const movableSections = sections.filter(s => s.dataset.sectionId !== 'identity');
    const currentIndex = movableSections.indexOf(formSection);

    if (currentIndex === -1) return;

    const newIndex = currentIndex + direction;
    if (newIndex < 0 || newIndex >= movableSections.length) return;

    // Échanger les positions dans le DOM
    const targetSection = movableSections[newIndex];

    if (direction === -1) {
        targetSection.parentNode.insertBefore(formSection, targetSection);
    } else {
        targetSection.parentNode.insertBefore(targetSection, formSection);
    }

    // Mettre à jour l'ordre dans cvData
    const idx = cvData.sectionOrder.indexOf(sectionId);
    if (idx !== -1) {
        cvData.sectionOrder.splice(idx, 1);
        cvData.sectionOrder.splice(idx + direction, 0, sectionId);
    }

    updatePreview();
}

// ==================== LISTENERS DU FORMULAIRE ====================
function initFormListeners() {
    // Champs simples
    const simpleFields = ['nom', 'titre', 'email', 'tel', 'adresse', 'linkedin', 'github', 'resume', 'interets'];

    simpleFields.forEach(field => {
        const input = document.getElementById(`input-${field}`);
        if (input) {
            input.addEventListener('input', (e) => {
                cvData[field] = e.target.value;
                updatePreview();
            });
        }
    });

    // Photo
    document.getElementById('input-photo').addEventListener('change', handlePhotoUpload);

    // Boutons d'ajout
    document.getElementById('btn-add-experience').addEventListener('click', addExperience);
    document.getElementById('btn-add-formation').addEventListener('click', addFormation);
    document.getElementById('btn-add-projet').addEventListener('click', addProjet);
    document.getElementById('btn-add-certification').addEventListener('click', addCertification);
    document.getElementById('btn-add-competence').addEventListener('click', addCompetence);
    document.getElementById('btn-add-langue').addEventListener('click', addLangue);
}

// ==================== GESTION DE LA PHOTO ====================
function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        cvData.photo = event.target.result;

        const miniPreview = document.getElementById('photo-preview-mini');
        miniPreview.innerHTML = `<img src="${cvData.photo}" class="w-full h-full object-cover rounded-full">`;

        updatePreview();
    };
    reader.readAsDataURL(file);
}

// ==================== DATE PICKERS ====================
function initDatePickers() {
    // Configuration Flatpickr
    flatpickr.localize(flatpickr.l10ns.fr);
}

function createDatePicker(input) {
    flatpickr(input, {
        dateFormat: 'm/Y',
        locale: cvData.language === 'fr' ? 'fr' : 'default',
        allowInput: true,
        plugins: []
    });
}

// ==================== GESTION DES EXPÉRIENCES ====================
function addExperience() {
    const id = idCounters.experiences++;
    const container = document.getElementById('experiences-container');

    const exp = {
        id,
        poste: '',
        entreprise: '',
        dateDebut: '',
        dateFin: '',
        description: ''
    };
    cvData.experiences.push(exp);

    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.id = `experience-${id}`;
    card.innerHTML = `
        <button type="button" class="btn-remove-card" onclick="removeExperience(${id})">
            <i class="fas fa-times"></i>
        </button>
        <div class="space-y-2">
            <input type="text" placeholder="${t('phPosition')}" class="form-input text-sm"
                onchange="updateExperience(${id}, 'poste', this.value)"
                oninput="updateExperience(${id}, 'poste', this.value)">
            <input type="text" placeholder="${t('phCompany')}" class="form-input text-sm"
                onchange="updateExperience(${id}, 'entreprise', this.value)"
                oninput="updateExperience(${id}, 'entreprise', this.value)">
            <div class="grid grid-cols-2 gap-2">
                <input type="text" placeholder="${t('phStartDate')}" class="form-input text-sm date-input" id="exp-start-${id}"
                    onchange="updateExperience(${id}, 'dateDebut', this.value)">
                <input type="text" placeholder="${t('phEndDate')}" class="form-input text-sm date-input" id="exp-end-${id}"
                    onchange="updateExperience(${id}, 'dateFin', this.value)">
            </div>
            <textarea placeholder="${t('phDescription')}" rows="2" class="form-input text-sm resize-none"
                onchange="updateExperience(${id}, 'description', this.value)"
                oninput="updateExperience(${id}, 'description', this.value)"></textarea>
        </div>
    `;

    container.appendChild(card);

    // Initialiser les date pickers
    createDatePicker(document.getElementById(`exp-start-${id}`));
    createDatePicker(document.getElementById(`exp-end-${id}`));
}

function updateExperience(id, property, value) {
    const exp = cvData.experiences.find(e => e.id === id);
    if (exp) {
        exp[property] = value;
        updatePreview();
    }
}

function removeExperience(id) {
    cvData.experiences = cvData.experiences.filter(e => e.id !== id);
    const card = document.getElementById(`experience-${id}`);
    if (card) card.remove();
    updatePreview();
}

// ==================== GESTION DES FORMATIONS ====================
function addFormation() {
    const id = idCounters.formations++;
    const container = document.getElementById('formations-container');

    const form = {
        id,
        diplome: '',
        etablissement: '',
        dateDebut: '',
        dateFin: '',
        description: ''
    };
    cvData.formations.push(form);

    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.id = `formation-${id}`;
    card.innerHTML = `
        <button type="button" class="btn-remove-card" onclick="removeFormation(${id})">
            <i class="fas fa-times"></i>
        </button>
        <div class="space-y-2">
            <input type="text" placeholder="${t('phDiploma')}" class="form-input text-sm"
                onchange="updateFormation(${id}, 'diplome', this.value)"
                oninput="updateFormation(${id}, 'diplome', this.value)">
            <input type="text" placeholder="${t('phSchool')}" class="form-input text-sm"
                onchange="updateFormation(${id}, 'etablissement', this.value)"
                oninput="updateFormation(${id}, 'etablissement', this.value)">
            <div class="grid grid-cols-2 gap-2">
                <input type="text" placeholder="${t('phStartDate')}" class="form-input text-sm date-input" id="form-start-${id}"
                    onchange="updateFormation(${id}, 'dateDebut', this.value)">
                <input type="text" placeholder="${t('phEndDate')}" class="form-input text-sm date-input" id="form-end-${id}"
                    onchange="updateFormation(${id}, 'dateFin', this.value)">
            </div>
            <textarea placeholder="${t('phDescription')}" rows="2" class="form-input text-sm resize-none"
                onchange="updateFormation(${id}, 'description', this.value)"
                oninput="updateFormation(${id}, 'description', this.value)"></textarea>
        </div>
    `;

    container.appendChild(card);
    createDatePicker(document.getElementById(`form-start-${id}`));
    createDatePicker(document.getElementById(`form-end-${id}`));
}

function updateFormation(id, property, value) {
    const form = cvData.formations.find(f => f.id === id);
    if (form) {
        form[property] = value;
        updatePreview();
    }
}

function removeFormation(id) {
    cvData.formations = cvData.formations.filter(f => f.id !== id);
    document.getElementById(`formation-${id}`)?.remove();
    updatePreview();
}

// ==================== GESTION DES PROJETS ====================
function addProjet() {
    const id = idCounters.projets++;
    const container = document.getElementById('projets-container');

    const projet = {
        id,
        nom: '',
        description: '',
        lien: ''
    };
    cvData.projets.push(projet);

    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.id = `projet-${id}`;
    card.innerHTML = `
        <button type="button" class="btn-remove-card" onclick="removeProjet(${id})">
            <i class="fas fa-times"></i>
        </button>
        <div class="space-y-2">
            <input type="text" placeholder="${t('phProjectName')}" class="form-input text-sm"
                onchange="updateProjet(${id}, 'nom', this.value)"
                oninput="updateProjet(${id}, 'nom', this.value)">
            <textarea placeholder="${t('phProjectDesc')}" rows="2" class="form-input text-sm resize-none"
                onchange="updateProjet(${id}, 'description', this.value)"
                oninput="updateProjet(${id}, 'description', this.value)"></textarea>
            <input type="url" placeholder="URL (optionnel)" class="form-input text-sm"
                onchange="updateProjet(${id}, 'lien', this.value)"
                oninput="updateProjet(${id}, 'lien', this.value)">
        </div>
    `;

    container.appendChild(card);
}

function updateProjet(id, property, value) {
    const projet = cvData.projets.find(p => p.id === id);
    if (projet) {
        projet[property] = value;
        updatePreview();
    }
}

function removeProjet(id) {
    cvData.projets = cvData.projets.filter(p => p.id !== id);
    document.getElementById(`projet-${id}`)?.remove();
    updatePreview();
}

// ==================== GESTION DES CERTIFICATIONS ====================
function addCertification() {
    const id = idCounters.certifications++;
    const container = document.getElementById('certifications-container');

    const cert = {
        id,
        nom: '',
        organisme: '',
        date: ''
    };
    cvData.certifications.push(cert);

    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.id = `certification-${id}`;
    card.innerHTML = `
        <button type="button" class="btn-remove-card" onclick="removeCertification(${id})">
            <i class="fas fa-times"></i>
        </button>
        <div class="space-y-2">
            <input type="text" placeholder="${t('phCertName')}" class="form-input text-sm"
                onchange="updateCertification(${id}, 'nom', this.value)"
                oninput="updateCertification(${id}, 'nom', this.value)">
            <div class="grid grid-cols-2 gap-2">
                <input type="text" placeholder="${t('phCertOrg')}" class="form-input text-sm"
                    onchange="updateCertification(${id}, 'organisme', this.value)"
                    oninput="updateCertification(${id}, 'organisme', this.value)">
                <input type="text" placeholder="${t('phCertDate')}" class="form-input text-sm date-input" id="cert-date-${id}"
                    onchange="updateCertification(${id}, 'date', this.value)">
            </div>
        </div>
    `;

    container.appendChild(card);
    createDatePicker(document.getElementById(`cert-date-${id}`));
}

function updateCertification(id, property, value) {
    const cert = cvData.certifications.find(c => c.id === id);
    if (cert) {
        cert[property] = value;
        updatePreview();
    }
}

function removeCertification(id) {
    cvData.certifications = cvData.certifications.filter(c => c.id !== id);
    document.getElementById(`certification-${id}`)?.remove();
    updatePreview();
}

// ==================== GESTION DES COMPÉTENCES ====================
function addCompetence() {
    const id = idCounters.competences++;
    const container = document.getElementById('competences-container');

    const comp = {
        id,
        nom: '',
        niveau: 3
    };
    cvData.competences.push(comp);

    const card = document.createElement('div');
    card.className = 'dynamic-card flex items-center gap-3';
    card.id = `competence-${id}`;
    card.innerHTML = `
        <input type="text" placeholder="${t('phSkillName')}" class="form-input text-sm flex-1"
            onchange="updateCompetence(${id}, 'nom', this.value)"
            oninput="updateCompetence(${id}, 'nom', this.value)">
        <select class="level-select" onchange="updateCompetence(${id}, 'niveau', parseInt(this.value))">
            <option value="1">${t('levelBeginner')}</option>
            <option value="2">${t('levelIntermediate')}</option>
            <option value="3" selected>${t('levelAdvanced')}</option>
            <option value="4">${t('levelExpert')}</option>
        </select>
        <button type="button" class="btn-remove-card static" onclick="removeCompetence(${id})">
            <i class="fas fa-times"></i>
        </button>
    `;

    container.appendChild(card);
}

function updateCompetence(id, property, value) {
    const comp = cvData.competences.find(c => c.id === id);
    if (comp) {
        comp[property] = value;
        updatePreview();
    }
}

function removeCompetence(id) {
    cvData.competences = cvData.competences.filter(c => c.id !== id);
    document.getElementById(`competence-${id}`)?.remove();
    updatePreview();
}

// ==================== GESTION DES LANGUES ====================
function addLangue() {
    const id = idCounters.langues++;
    const container = document.getElementById('langues-container');

    const lang = {
        id,
        nom: '',
        niveau: 'Courant'
    };
    cvData.langues.push(lang);

    const card = document.createElement('div');
    card.className = 'dynamic-card flex items-center gap-3';
    card.id = `langue-${id}`;
    card.innerHTML = `
        <input type="text" placeholder="${t('phLanguage')}" class="form-input text-sm flex-1"
            onchange="updateLangue(${id}, 'nom', this.value)"
            oninput="updateLangue(${id}, 'nom', this.value)">
        <select class="level-select" onchange="updateLangue(${id}, 'niveau', this.value)">
            <option value="${t('levelBasic')}">${t('levelBasic')}</option>
            <option value="${t('levelIntermediate')}">${t('levelIntermediate')}</option>
            <option value="${t('levelAdvanced')}">${t('levelAdvanced')}</option>
            <option value="${t('levelFluent')}" selected>${t('levelFluent')}</option>
            <option value="${t('levelNative')}">${t('levelNative')}</option>
        </select>
        <button type="button" class="btn-remove-card static" onclick="removeLangue(${id})">
            <i class="fas fa-times"></i>
        </button>
    `;

    container.appendChild(card);
}

function updateLangue(id, property, value) {
    const lang = cvData.langues.find(l => l.id === id);
    if (lang) {
        lang[property] = value;
        updatePreview();
    }
}

function removeLangue(id) {
    cvData.langues = cvData.langues.filter(l => l.id !== id);
    document.getElementById(`langue-${id}`)?.remove();
    updatePreview();
}

// ==================== PRÉVISUALISATION ====================
function updatePreview() {
    const container = document.getElementById('cv-preview');

    switch (cvData.template) {
        case 'sidebar':
            container.innerHTML = generateSidebarTemplate();
            break;
        case 'header':
            container.innerHTML = generateHeaderTemplate();
            break;
        case 'standard':
            container.innerHTML = generateStandardTemplate();
            break;
        default:
            container.innerHTML = generateSidebarTemplate();
    }
}

// ==================== TEMPLATE SIDEBAR ====================
function generateSidebarTemplate() {
    const photoHtml = cvData.photo
        ? `<img src="${cvData.photo}" class="sidebar-photo" alt="Photo">`
        : `<div class="sidebar-photo-placeholder"><i class="fas fa-user"></i></div>`;

    const expValides = cvData.experiences.filter(e => e.poste || e.entreprise);
    const formValides = cvData.formations.filter(f => f.diplome || f.etablissement);
    const projValides = cvData.projets.filter(p => p.nom);
    const certValides = cvData.certifications.filter(c => c.nom);
    const compValides = cvData.competences.filter(c => c.nom);
    const langValides = cvData.langues.filter(l => l.nom);
    const interets = cvData.interets.split(',').map(i => i.trim()).filter(i => i);

    // Générer les sections selon l'ordre
    let mainSections = '';
    cvData.sectionOrder.forEach(sectionId => {
        switch (sectionId) {
            case 'resume':
                if (cvData.resume) {
                    mainSections += `
                        <div class="main-section">
                            <div class="main-section-title"><i class="fas fa-user"></i>${t('cvProfile')}</div>
                            <p class="summary-text">${cvData.resume}</p>
                        </div>`;
                }
                break;
            case 'experiences':
                if (expValides.length > 0) {
                    mainSections += `
                        <div class="main-section">
                            <div class="main-section-title"><i class="fas fa-briefcase"></i>${t('cvExperience')}</div>
                            ${expValides.map(exp => `
                                <div class="entry">
                                    <div class="entry-header">
                                        <span class="entry-title">${exp.poste}</span>
                                        <span class="entry-date">${exp.dateDebut}${exp.dateFin ? ` - ${exp.dateFin}` : ''}</span>
                                    </div>
                                    <div class="entry-subtitle">${exp.entreprise}</div>
                                    ${exp.description ? `<div class="entry-desc">${exp.description}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'formations':
                if (formValides.length > 0) {
                    mainSections += `
                        <div class="main-section">
                            <div class="main-section-title"><i class="fas fa-graduation-cap"></i>${t('cvEducation')}</div>
                            ${formValides.map(f => `
                                <div class="entry">
                                    <div class="entry-header">
                                        <span class="entry-title">${f.diplome}</span>
                                        <span class="entry-date">${f.dateDebut}${f.dateFin ? ` - ${f.dateFin}` : ''}</span>
                                    </div>
                                    <div class="entry-subtitle">${f.etablissement}</div>
                                    ${f.description ? `<div class="entry-desc">${f.description}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'projets':
                if (projValides.length > 0) {
                    mainSections += `
                        <div class="main-section">
                            <div class="main-section-title"><i class="fas fa-project-diagram"></i>${t('cvProjects')}</div>
                            ${projValides.map(p => `
                                <div class="entry">
                                    <div class="entry-title">${p.nom}</div>
                                    ${p.description ? `<div class="entry-desc">${p.description}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'certifications':
                if (certValides.length > 0) {
                    mainSections += `
                        <div class="main-section">
                            <div class="main-section-title"><i class="fas fa-certificate"></i>${t('cvCertifications')}</div>
                            ${certValides.map(c => `
                                <div class="entry">
                                    <div class="entry-header">
                                        <span class="entry-title">${c.nom}</span>
                                        <span class="entry-date">${c.date}</span>
                                    </div>
                                    <div class="entry-subtitle">${c.organisme}</div>
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'interets':
                if (interets.length > 0) {
                    mainSections += `
                        <div class="main-section">
                            <div class="main-section-title"><i class="fas fa-heart"></i>${t('cvInterests')}</div>
                            <p class="summary-text">${interets.join(' • ')}</p>
                        </div>`;
                }
                break;
        }
    });

    return `
        <div class="sidebar">
            ${photoHtml}
            <div class="sidebar-name">${cvData.nom || 'Votre Nom'}</div>
            <div class="sidebar-title">${cvData.titre || 'Titre Professionnel'}</div>
            
            <!-- Contact -->
            <div class="sidebar-section">
                <div class="sidebar-section-title">${t('cvContact')}</div>
                ${cvData.email ? `<div class="sidebar-contact-item"><i class="fas fa-envelope"></i><span>${cvData.email}</span></div>` : ''}
                ${cvData.tel ? `<div class="sidebar-contact-item"><i class="fas fa-phone"></i><span>${cvData.tel}</span></div>` : ''}
                ${cvData.adresse ? `<div class="sidebar-contact-item"><i class="fas fa-map-marker-alt"></i><span>${cvData.adresse}</span></div>` : ''}
                ${cvData.linkedin ? `<div class="sidebar-contact-item"><i class="fab fa-linkedin"></i><span>${cvData.linkedin}</span></div>` : ''}
                ${cvData.github ? `<div class="sidebar-contact-item"><i class="fab fa-github"></i><span>${cvData.github}</span></div>` : ''}
            </div>
            
            <!-- Compétences -->
            ${compValides.length > 0 ? `
                <div class="sidebar-section">
                    <div class="sidebar-section-title">${t('cvSkills')}</div>
                    ${compValides.map(c => `
                        <div class="sidebar-skill">
                            <span>${c.nom}</span>
                            <div class="skill-dots">
                                ${[1, 2, 3, 4].map(n => `<div class="skill-dot ${n <= c.niveau ? 'filled' : ''}"></div>`).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            <!-- Langues -->
            ${langValides.length > 0 ? `
                <div class="sidebar-section">
                    <div class="sidebar-section-title">${t('cvLanguages')}</div>
                    ${langValides.map(l => `
                        <div class="sidebar-lang">
                            <span>${l.nom}</span>
                            <span class="sidebar-lang-level">${l.niveau}</span>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
        
        <div class="main-content">
            ${mainSections}
        </div>
    `;
}

// ==================== TEMPLATE HEADER ====================
function generateHeaderTemplate() {
    const photoHtml = cvData.photo
        ? `<img src="${cvData.photo}" class="header-photo" alt="Photo">`
        : `<div class="header-photo-placeholder"><i class="fas fa-user"></i></div>`;

    const expValides = cvData.experiences.filter(e => e.poste || e.entreprise);
    const formValides = cvData.formations.filter(f => f.diplome || f.etablissement);
    const projValides = cvData.projets.filter(p => p.nom);
    const certValides = cvData.certifications.filter(c => c.nom);
    const compValides = cvData.competences.filter(c => c.nom);
    const langValides = cvData.langues.filter(l => l.nom);
    const interets = cvData.interets.split(',').map(i => i.trim()).filter(i => i);

    let sections = '';
    cvData.sectionOrder.forEach(sectionId => {
        switch (sectionId) {
            case 'resume':
                if (cvData.resume) {
                    sections += `
                        <div class="section">
                            <div class="section-title">${t('cvProfile')}</div>
                            <p class="summary">${cvData.resume}</p>
                        </div>`;
                }
                break;
            case 'experiences':
                if (expValides.length > 0) {
                    sections += `
                        <div class="section">
                            <div class="section-title">${t('cvExperience')}</div>
                            ${expValides.map(exp => `
                                <div class="entry">
                                    <div class="entry-header">
                                        <span class="entry-title">${exp.poste}, ${exp.entreprise}</span>
                                        <span class="entry-date">${exp.dateDebut}${exp.dateFin ? ` - ${exp.dateFin}` : ''}</span>
                                    </div>
                                    ${exp.description ? `<div class="entry-desc"><ul><li>${exp.description.split('\n').join('</li><li>')}</li></ul></div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'formations':
                if (formValides.length > 0) {
                    sections += `
                        <div class="section">
                            <div class="section-title">${t('cvEducation')}</div>
                            ${formValides.map(f => `
                                <div class="entry">
                                    <div class="entry-header">
                                        <span class="entry-title">${f.diplome}</span>
                                        <span class="entry-date">${f.dateDebut}${f.dateFin ? ` - ${f.dateFin}` : ''}</span>
                                    </div>
                                    <div class="entry-subtitle">${f.etablissement}</div>
                                    ${f.description ? `<div class="entry-desc">${f.description}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'projets':
                if (projValides.length > 0) {
                    sections += `
                        <div class="section">
                            <div class="section-title">${t('cvProjects')}</div>
                            ${projValides.map(p => `
                                <div class="entry">
                                    <div class="entry-title">${p.nom}</div>
                                    ${p.description ? `<div class="entry-desc">${p.description}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'certifications':
                if (certValides.length > 0) {
                    sections += `
                        <div class="section">
                            <div class="section-title">${t('cvCertifications')}</div>
                            ${certValides.map(c => `
                                <div class="entry">
                                    <span class="entry-title">${c.nom}</span> - ${c.organisme} (${c.date})
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
        }
    });

    // Section informations additionnelles
    let additionalInfo = '';
    if (compValides.length > 0 || langValides.length > 0 || interets.length > 0) {
        additionalInfo = `
            <div class="additional-section">
                ${compValides.length > 0 ? `<div class="additional-item"><strong>${t('cvSkills')}:</strong> ${compValides.map(c => c.nom).join(', ')}</div>` : ''}
                ${langValides.length > 0 ? `<div class="additional-item"><strong>${t('cvLanguages')}:</strong> ${langValides.map(l => `${l.nom} (${l.niveau})`).join(', ')}</div>` : ''}
                ${interets.length > 0 ? `<div class="additional-item"><strong>${t('cvInterests')}:</strong> ${interets.join(', ')}</div>` : ''}
            </div>
        `;
    }

    return `
        <div class="header-band">
            ${photoHtml}
            <div class="header-info">
                <div class="header-name">${cvData.nom || 'Votre Nom'}</div>
                <div class="header-title">${cvData.titre || 'Titre Professionnel'}</div>
                <div class="header-contact">
                    ${cvData.adresse ? `<div class="header-contact-item"><i class="fas fa-map-marker-alt"></i>${cvData.adresse}</div>` : ''}
                    ${cvData.tel ? `<div class="header-contact-item"><i class="fas fa-phone"></i>${cvData.tel}</div>` : ''}
                    ${cvData.email ? `<div class="header-contact-item"><i class="fas fa-envelope"></i>${cvData.email}</div>` : ''}
                    ${cvData.linkedin ? `<div class="header-contact-item"><i class="fab fa-linkedin"></i>${cvData.linkedin}</div>` : ''}
                </div>
            </div>
        </div>
        <div class="main-body">
            ${sections}
            ${additionalInfo}
        </div>
    `;
}

// ==================== TEMPLATE STANDARD ====================
function generateStandardTemplate() {
    const photoHtml = cvData.photo
        ? `<img src="${cvData.photo}" class="std-photo" alt="Photo">`
        : `<div class="std-photo-placeholder"><i class="fas fa-user"></i></div>`;

    const expValides = cvData.experiences.filter(e => e.poste || e.entreprise);
    const formValides = cvData.formations.filter(f => f.diplome || f.etablissement);
    const projValides = cvData.projets.filter(p => p.nom);
    const certValides = cvData.certifications.filter(c => c.nom);
    const compValides = cvData.competences.filter(c => c.nom);
    const langValides = cvData.langues.filter(l => l.nom);
    const interets = cvData.interets.split(',').map(i => i.trim()).filter(i => i);

    let rightSections = '';
    cvData.sectionOrder.forEach(sectionId => {
        switch (sectionId) {
            case 'resume':
                if (cvData.resume) {
                    rightSections += `
                        <div class="right-section">
                            <div class="right-section-title"><i class="fas fa-user"></i>${t('cvProfile')}</div>
                            <p class="summary">${cvData.resume}</p>
                        </div>`;
                }
                break;
            case 'experiences':
                if (expValides.length > 0) {
                    rightSections += `
                        <div class="right-section">
                            <div class="right-section-title"><i class="fas fa-briefcase"></i>${t('cvExperience')}</div>
                            ${expValides.map(exp => `
                                <div class="entry">
                                    <div class="entry-row">
                                        <span class="entry-title">${exp.poste}</span>
                                        <span class="entry-date">${exp.dateDebut}${exp.dateFin ? ` - ${exp.dateFin}` : ''}</span>
                                    </div>
                                    <div class="entry-subtitle">${exp.entreprise}</div>
                                    ${exp.description ? `<div class="entry-desc">${exp.description}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'formations':
                if (formValides.length > 0) {
                    rightSections += `
                        <div class="right-section">
                            <div class="right-section-title"><i class="fas fa-graduation-cap"></i>${t('cvEducation')}</div>
                            ${formValides.map(f => `
                                <div class="entry">
                                    <div class="entry-row">
                                        <span class="entry-title">${f.diplome}</span>
                                        <span class="entry-date">${f.dateDebut}${f.dateFin ? ` - ${f.dateFin}` : ''}</span>
                                    </div>
                                    <div class="entry-subtitle">${f.etablissement}</div>
                                    ${f.description ? `<div class="entry-desc">${f.description}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'projets':
                if (projValides.length > 0) {
                    rightSections += `
                        <div class="right-section">
                            <div class="right-section-title"><i class="fas fa-project-diagram"></i>${t('cvProjects')}</div>
                            ${projValides.map(p => `
                                <div class="entry">
                                    <div class="entry-title">${p.nom}</div>
                                    ${p.description ? `<div class="entry-desc">${p.description}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'certifications':
                if (certValides.length > 0) {
                    rightSections += `
                        <div class="right-section">
                            <div class="right-section-title"><i class="fas fa-certificate"></i>${t('cvCertifications')}</div>
                            ${certValides.map(c => `
                                <div class="entry">
                                    <div class="entry-row">
                                        <span class="entry-title">${c.nom}</span>
                                        <span class="entry-date">${c.date}</span>
                                    </div>
                                    <div class="entry-subtitle">${c.organisme}</div>
                                </div>
                            `).join('')}
                        </div>`;
                }
                break;
            case 'interets':
                if (interets.length > 0) {
                    rightSections += `
                        <div class="right-section">
                            <div class="right-section-title"><i class="fas fa-heart"></i>${t('cvInterests')}</div>
                            <p class="summary">${interets.join(' • ')}</p>
                        </div>`;
                }
                break;
        }
    });

    return `
        <div class="left-column">
            <div class="header-zone">
                ${photoHtml}
                <div class="std-name">${cvData.nom || 'Votre Nom'}</div>
                <div class="std-title">${cvData.titre || 'Titre Professionnel'}</div>
            </div>
            
            <div class="left-section">
                <div class="left-section-title">${t('cvContact')}</div>
                ${cvData.email ? `<div class="contact-item"><i class="fas fa-envelope"></i><span>${cvData.email}</span></div>` : ''}
                ${cvData.tel ? `<div class="contact-item"><i class="fas fa-phone"></i><span>${cvData.tel}</span></div>` : ''}
                ${cvData.adresse ? `<div class="contact-item"><i class="fas fa-map-marker-alt"></i><span>${cvData.adresse}</span></div>` : ''}
                ${cvData.linkedin ? `<div class="contact-item"><i class="fab fa-linkedin"></i><span>${cvData.linkedin}</span></div>` : ''}
                ${cvData.github ? `<div class="contact-item"><i class="fab fa-github"></i><span>${cvData.github}</span></div>` : ''}
            </div>
            
            ${compValides.length > 0 ? `
                <div class="left-section">
                    <div class="left-section-title">${t('cvSkills')}</div>
                    ${compValides.map(c => `<div class="skill-item">${c.nom}</div>`).join('')}
                </div>
            ` : ''}
            
            ${langValides.length > 0 ? `
                <div class="left-section">
                    <div class="left-section-title">${t('cvLanguages')}</div>
                    ${langValides.map(l => `
                        <div class="lang-item">
                            <span>${l.nom}</span>
                            <span>${l.niveau}</span>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
        
        <div class="right-column">
            ${rightSections}
        </div>
    `;
}

// ==================== EXPORT PDF ====================
function initPdfExport() {
    document.getElementById('btn-export-pdf').addEventListener('click', exportToPDF);
}

async function exportToPDF() {
    const cvElement = document.getElementById('cv-preview');
    const btnExport = document.getElementById('btn-export-pdf');

    const nomParDefaut = cvData.nom
        ? `CV_${cvData.nom.replace(/\s+/g, '_')}`
        : t('pdfDefaultName');

    const nomFichierSaisi = prompt(t('pdfPrompt'), nomParDefaut);

    if (nomFichierSaisi === null) return;

    const nomFichier = nomFichierSaisi.trim().replace(/[<>:"/\\|?*]/g, '_') || t('pdfDefaultName');

    btnExport.disabled = true;
    btnExport.innerHTML = `<i class="fas fa-spinner fa-spin"></i><span>${t('pdfGenerating')}</span>`;

    try {
        const originalTransform = cvElement.style.transform;
        const originalMargin = cvElement.style.marginBottom;

        cvElement.style.transform = 'none';
        cvElement.style.marginBottom = '0';

        const canvas = await html2canvas(cvElement, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            logging: false
        });

        cvElement.style.transform = originalTransform;
        cvElement.style.marginBottom = originalMargin;

        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        const pdfWidth = 210;
        const pdfHeight = 297;

        const imgWidth = pdfWidth;
        const imgHeight = (canvas.height * pdfWidth) / canvas.width;

        const imgData = canvas.toDataURL('image/jpeg', 1.0);
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, Math.min(imgHeight, pdfHeight));

        // Si le contenu dépasse une page, ajouter des pages supplémentaires
        if (imgHeight > pdfHeight && !cvData.onePageMode) {
            let remainingHeight = imgHeight - pdfHeight;
            let position = -pdfHeight;

            while (remainingHeight > 0) {
                pdf.addPage();
                pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
                remainingHeight -= pdfHeight;
                position -= pdfHeight;
            }
        }

        pdf.save(`${nomFichier}.pdf`);

    } catch (error) {
        console.error('Erreur PDF:', error);
        alert(t('pdfError'));
    }

    btnExport.disabled = false;
    btnExport.innerHTML = `<i class="fas fa-download"></i><span>${t('downloadPdf')}</span>`;
}
