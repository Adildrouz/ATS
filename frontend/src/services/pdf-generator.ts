import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface CVTemplate {
  id: string;
  name: string;
  filename: string;
  [key: string]: any;
}

interface CVData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
  };
  experiences: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    isCurrentJob: boolean;
  }>;
  education: Array<any>;
  skills: string[];
  languages: Array<any>;
}

export class PDFGeneratorService {
  
  /**
   * Génère un PDF à partir d'un template HTML et des données CV
   */
  static async generateCVPDF(
    cvData: CVData,
    template: CVTemplate,
    generatedContent: string,
    documentType: 'cv' | 'letter' | 'email' = 'cv',
    colorScheme?: any,
    photoUrl?: string
  ): Promise<Blob> {
    try {
      // 1. Charger le template HTML original
      const templateHTML = await this.loadTemplate(template.filename);
      
      // 2. Appliquer les personnalisations (couleurs, logo)
      let customizedHTML = templateHTML;
      if (colorScheme) {
        customizedHTML = this.applyColorScheme(customizedHTML, colorScheme);
      }
      if (photoUrl) {
        customizedHTML = this.injectPhoto(customizedHTML, photoUrl);
      }

      // 3. Optimiser le contenu généré pour éviter débordement
      const optimizedContent = this.optimizeContentForPDF(generatedContent);
      
      // 4. Injecter les données dans le template
      const populatedHTML = await this.populateTemplate(customizedHTML, cvData, optimizedContent, documentType);
      
      // 5. Nettoyer le HTML pour PDF (supprimer boutons, scripts, etc.)
      const cleanHTML = this.cleanHTMLForPDF(populatedHTML);
      
      // 6. Créer un élément DOM temporaire
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = cleanHTML;
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '0';
      tempDiv.style.width = '794px'; // A4 width en pixels (210mm à 96 DPI)
      tempDiv.style.backgroundColor = 'white';
      tempDiv.style.fontFamily = 'Arial, sans-serif';
      tempDiv.style.fontSize = '12px';
      tempDiv.style.lineHeight = '1.4';
      tempDiv.style.textAlign = 'left';
      tempDiv.style.margin = '0';
      tempDiv.style.padding = '20px';
      tempDiv.style.boxSizing = 'border-box';
      
      document.body.appendChild(tempDiv);
      
      // 4. Attendre que les polices se chargent
      await this.waitForFonts();
      
      // 5. Convertir en canvas avec haute qualité
      const canvas = await html2canvas(tempDiv, {
        scale: 2, // Haute résolution
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123, // A4 height en pixels (297mm à 96 DPI)
        scrollX: 0,
        scrollY: 0
      });
      
      // 6. Créer le PDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      
      // Calculer les dimensions pour s'adapter à A4
      const pdfWidth = 210; // A4 width en mm
      const pdfHeight = 297; // A4 height en mm
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      
      // Si l'image dépasse la hauteur A4, on la redimensionne
      if (imgHeight > pdfHeight) {
        const ratio = pdfHeight / imgHeight;
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth * ratio, pdfHeight);
      } else {
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
      }
      
      // 7. Nettoyer le DOM
      document.body.removeChild(tempDiv);
      
      // 8. Retourner le blob PDF
      return pdf.output('blob');
      
    } catch (error) {
      console.error('Erreur génération PDF:', error);
      throw new Error(`Erreur lors de la génération du PDF: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
    }
  }
  
  /**
   * Charge un template HTML depuis le dossier public
   */
  private static async loadTemplate(filename: string): Promise<string> {
    try {
      const response = await fetch(`/modeles-cv/${filename}`);
      if (!response.ok) {
        throw new Error(`Template non trouvé: ${filename}`);
      }
      return await response.text();
    } catch (error) {
      console.error('Erreur chargement template:', error);
      throw new Error(`Impossible de charger le template: ${filename}`);
    }
  }
  
  /**
   * Injecte les données CV dans le template HTML
   */
  private static async populateTemplate(
    templateHTML: string, 
    cvData: CVData, 
    generatedContent: string,
    documentType: 'cv' | 'letter' | 'email'
  ): Promise<string> {
    let populatedHTML = templateHTML;
    
    // 1. Injection des données personnelles (toujours nécessaires)
    populatedHTML = populatedHTML
      .replace(/{{firstName}}/g, cvData.personalInfo.firstName || 'Prénom')
      .replace(/{{lastName}}/g, cvData.personalInfo.lastName || 'Nom')
      .replace(/{{fullName}}/g, `${cvData.personalInfo.firstName} ${cvData.personalInfo.lastName}` || 'Prénom Nom')
      .replace(/{{email}}/g, cvData.personalInfo.email || 'email@exemple.com')
      .replace(/{{phone}}/g, cvData.personalInfo.phone || 'Téléphone')
      .replace(/{{location}}/g, cvData.personalInfo.location || 'Localisation');
    
    // 2. APPROCHE UNIVERSELLE : Remplacer le contenu existant par le contenu généré
    if (documentType === 'cv') {
      populatedHTML = this.injectGeneratedContentIntoAnyTemplate(populatedHTML, generatedContent, cvData);
    } else {
      // Pour lettres et emails, injection directe
      const htmlContent = this.convertTextToHTML(generatedContent);
      populatedHTML = populatedHTML.replace(/{{generatedContent}}/g, htmlContent);
    }
    
    return populatedHTML;
  }
  
  /**
   * Injecte le contenu généré dans n'importe quel template existant
   */
  private static injectGeneratedContentIntoAnyTemplate(
    templateHTML: string, 
    generatedContent: string, 
    cvData: CVData
  ): string {
    console.log('🔍 DEBUG: Injection du contenu généré dans template');
    console.log('🔍 DEBUG: Longueur contenu généré:', generatedContent.length);
    console.log('🔍 DEBUG: Début du contenu:', generatedContent.substring(0, 100));
    
    // Convertir le contenu généré en HTML formaté
    const htmlContent = this.convertTextToHTML(generatedContent);
    console.log('🔍 DEBUG: HTML formaté créé, longueur:', htmlContent.length);
    
    // 1. Remplacer tous les placeholders avec le contenu généré
    let result = templateHTML
      .replace(/{{generatedContent}}/g, htmlContent)
      .replace(/{{experiences}}/g, htmlContent)
      .replace(/{{skills}}/g, htmlContent)
      .replace(/{{languages}}/g, htmlContent)
      .replace(/{{education}}/g, htmlContent)
      .replace(/{{summary}}/g, htmlContent);
    
    // 2. Remplacer les placeholders texte courants dans les templates existants
    result = result
      // Noms et titres
      .replace(/\[Votre Nom\]/g, `${cvData.personalInfo.firstName} ${cvData.personalInfo.lastName}`)
      .replace(/\[Prénom Nom\]/g, `${cvData.personalInfo.firstName} ${cvData.personalInfo.lastName}`)
      .replace(/\[Votre Titre Professionnel\]/g, this.extractProfessionalTitle(generatedContent))
      .replace(/\[Titre Professionnel\]/g, this.extractProfessionalTitle(generatedContent))
      
      // Contact
      .replace(/\[votre\.email@exemple\.com\]/g, cvData.personalInfo.email)
      .replace(/\[email@exemple\.com\]/g, cvData.personalInfo.email)
      .replace(/\[Email\]/g, cvData.personalInfo.email)
      .replace(/\[\+32 XXX XX XX XX\]/g, cvData.personalInfo.phone)
      .replace(/\[Téléphone\]/g, cvData.personalInfo.phone)
      .replace(/\[Ville, Belgique\]/g, cvData.personalInfo.location)
      .replace(/\[Localisation\]/g, cvData.personalInfo.location)
      .replace(/\[Adresse complète\]/g, cvData.personalInfo.location)
      
      // Photo placeholders
      .replace(/\[Insérer<br>photo<br>professionnelle\]/g, '<div class="photo-uploaded">Photo professionnelle</div>')
      .replace(/\[Photo\]/g, '<div class="photo-uploaded">Photo</div>');
    
    // 3. Remplacer les sections de contenu avec le contenu généré
    const contentPatterns = [
      // Profil/À propos
      /\[Rédigez ici un résumé professionnel[\s\S]*?\]/g,
      /\[Résumé concis de votre profil[\s\S]*?\]/g,
      /\[Professionnel distingué[\s\S]*?\]/g,
      
      // Sections de contenu génériques
      /\[Décrivez[\s\S]*?\]/g,
      /\[Principales activités[\s\S]*?\]/g,
      /\[Activité ou responsabilité[\s\S]*?\]/g,
      
      // Expériences et compétences placeholder
      /<div class="experience-item">[\s\S]*?<\/div>/g,
      /<div class="education-item">[\s\S]*?<\/div>/g,
    ];
    
    // Remplacer les patterns par une version simplifiée du contenu généré
    const simpleContent = this.extractSimpleContent(generatedContent);
    contentPatterns.forEach(pattern => {
      result = result.replace(pattern, `<div class="generated-content">${simpleContent}</div>`);
    });
    
    // 4. APPROCHE RADICALE : Remplacer tout le contenu après le header
    // Chercher la fin du header et injecter tout le contenu généré
    const headerEndPatterns = [
      /<\/div>\s*<div class="main-content">/,
      /<\/div>\s*<div class="content">/,
      /<\/div>\s*<div class="section">/,
      /<\/header>\s*<div/,
    ];
    
    let headerEndFound = false;
    headerEndPatterns.forEach(pattern => {
      if (pattern.test(result) && !headerEndFound) {
        result = result.replace(pattern, (match) => {
          console.log('🔍 DEBUG: Pattern trouvé, remplacement du contenu principal');
          headerEndFound = true;
          return `</div><div class="main-content-generated">${htmlContent}</div>`;
        });
      }
    });
    
    // Si aucun pattern trouvé, injecter avant la fermeture du body
    if (!headerEndFound) {
      console.log('🔍 DEBUG: Aucun pattern trouvé, injection avant </body>');
      result = result.replace(
        /<\/body>/,
        `<div class="generated-content-fallback">${htmlContent}</div></body>`
      );
    }
    
    console.log('🔍 DEBUG: Injection terminée, header trouvé:', headerEndFound);
    return result;
  }

  /**
   * Extrait le titre professionnel du contenu généré
   */
  private static extractProfessionalTitle(content: string): string {
    // Chercher les patterns courants de titre professionnel
    const titlePatterns = [
      /^(.+)$/m, // Premier ligne souvent le titre
      /\*\*(.+?)\*\*/,  // Texte en gras
      /(?:Titre|Poste|Position):\s*(.+)/i
    ];
    
    for (const pattern of titlePatterns) {
      const match = content.match(pattern);
      if (match && match[1] && match[1].length < 50) {
        return match[1].trim();
      }
    }
    
    return 'Professionnel'; // Fallback
  }

  /**
   * Extrait une version simplifiée du contenu pour remplacer les placeholders
   */
  private static extractSimpleContent(content: string): string {
    // Prendre les 200 premiers caractères et formater proprement
    const excerpt = content.substring(0, 200).trim();
    return excerpt + (content.length > 200 ? '...' : '');
  }

  /**
   * Convertit le contenu texte en HTML formaté
   */
  private static convertTextToHTML(content: string): string {
    if (!content) return '';
    
    let htmlContent = content;
    
    // Convertir les titres (## et ###)
    htmlContent = htmlContent.replace(/^### (.+)$/gm, '<h3 class="cv-section-subtitle">$1</h3>');
    htmlContent = htmlContent.replace(/^## (.+)$/gm, '<h2 class="cv-section-title">$1</h2>');
    htmlContent = htmlContent.replace(/^# (.+)$/gm, '<h1 class="cv-main-title">$1</h1>');
    
    // Convertir le texte en gras (**text**)
    htmlContent = htmlContent.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    
    // Convertir l'italique (*text*)
    htmlContent = htmlContent.replace(/\*(.+?)\*/g, '<em>$1</em>');
    
    // Convertir les listes à puces
    htmlContent = htmlContent.replace(/^- (.+)$/gm, '<li>$1</li>');
    htmlContent = htmlContent.replace(/(<li>.*<\/li>)/s, '<ul class="cv-list">$1</ul>');
    
    // Convertir les sauts de ligne en paragraphes
    const paragraphs = htmlContent.split('\n\n').filter(p => p.trim());
    htmlContent = paragraphs.map(p => {
      const trimmed = p.trim();
      // Ne pas encapsuler les éléments HTML déjà formatés
      if (trimmed.startsWith('<h') || trimmed.startsWith('<ul') || trimmed.startsWith('<div')) {
        return trimmed;
      }
      // Remplacer les sauts de ligne simples par des <br>
      const withBreaks = trimmed.replace(/\n/g, '<br>');
      return `<p class="cv-paragraph">${withBreaks}</p>`;
    }).join('\n');
    
    // Ajouter des classes CSS pour le styling
    htmlContent = `
      <div class="cv-generated-content">
        ${htmlContent}
      </div>
      <style>
        .cv-generated-content {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
        }
        .cv-main-title {
          font-size: 24px;
          color: #2c3e50;
          margin-bottom: 10px;
          border-bottom: 2px solid #3498db;
          padding-bottom: 5px;
        }
        .cv-section-title {
          font-size: 18px;
          color: #2c3e50;
          margin-top: 20px;
          margin-bottom: 10px;
          border-left: 4px solid #3498db;
          padding-left: 10px;
        }
        .cv-section-subtitle {
          font-size: 16px;
          color: #34495e;
          margin-top: 15px;
          margin-bottom: 8px;
        }
        .cv-paragraph {
          margin-bottom: 10px;
          text-align: justify;
        }
        .cv-list {
          margin: 10px 0;
          padding-left: 20px;
        }
        .cv-list li {
          margin-bottom: 5px;
        }
        strong {
          color: #2c3e50;
          font-weight: 600;
        }
      </style>
    `;
    
    return htmlContent;
  }
  
  /**
   * Parse le contenu CV généré par IA pour extraire les sections
   */
  private static parseGeneratedCVContent(content: string): any {
    // Simple parsing du contenu IA - on peut l'améliorer selon le format
    const sections = {
      summary: '',
      objectives: '',
      achievements: ''
    };
    
    // Extraire le résumé professionnel (généralement au début)
    const summaryMatch = content.match(/(?:PROFIL|RÉSUMÉ|SUMMARY)[\s\S]*?(?=\n\n|\n[A-Z]|$)/i);
    if (summaryMatch) {
      sections.summary = summaryMatch[0].replace(/(?:PROFIL|RÉSUMÉ|SUMMARY)\s*:?\s*/i, '').trim();
    }
    
    // Si pas de structure spécifique, utiliser tout le contenu comme résumé
    if (!sections.summary) {
      sections.summary = content.substring(0, 300) + '...';
    }
    
    return sections;
  }
  
  /**
   * Injecte le contenu CV structuré dans le template
   */
  private static injectCVContent(html: string, content: any, cvData: CVData): string {
    return html
      .replace(/{{summary}}/g, content.summary || 'Professionnel expérimenté avec une solide expertise.')
      .replace(/{{objectives}}/g, content.objectives || '')
      .replace(/{{achievements}}/g, content.achievements || '');
  }
  
  /**
   * Génère le HTML pour les expériences
   */
  private static generateExperiencesHTML(experiences: CVData['experiences']): string {
    if (!experiences || experiences.length === 0) {
      return '<p>Aucune expérience renseignée</p>';
    }
    
    return experiences.map(exp => `
      <div class="experience-item">
        <div class="experience-header">
          <h4>${exp.position}</h4>
          <span class="company">${exp.company}</span>
        </div>
        <div class="experience-dates">
          ${exp.startDate} - ${exp.isCurrentJob ? 'Présent' : exp.endDate}
        </div>
        <div class="experience-description">
          ${exp.description}
        </div>
      </div>
    `).join('');
  }
  
  /**
   * Génère le HTML pour les compétences
   */
  private static generateSkillsHTML(skills: string[]): string {
    if (!skills || skills.length === 0) {
      return '<p>Aucune compétence renseignée</p>';
    }
    
    return skills.map(skill => `
      <span class="skill-item">${skill}</span>
    `).join('');
  }
  
  /**
   * Génère le HTML pour les langues
   */
  private static generateLanguagesHTML(languages: any[]): string {
    if (!languages || languages.length === 0) {
      return '<p>Aucune langue renseignée</p>';
    }
    
    return languages.map(lang => `
      <div class="language-item">
        <span class="language-name">${lang.name || lang}</span>
        <span class="language-level">${lang.level || ''}</span>
      </div>
    `).join('');
  }
  
  /**
   * Génère le HTML pour la formation
   */
  private static generateEducationHTML(education: any[]): string {
    if (!education || education.length === 0) {
      return '<p>Aucune formation renseignée</p>';
    }
    
    return education.map(edu => `
      <div class="education-item">
        <h4>${edu.degree || edu.title || 'Formation'}</h4>
        <span class="institution">${edu.institution || edu.school || ''}</span>
        <span class="year">${edu.year || edu.endDate || ''}</span>
      </div>
    `).join('');
  }
  
  /**
   * Attend que les polices soient chargées
   */
  private static async waitForFonts(): Promise<void> {
    if ('fonts' in document) {
      try {
        await (document as any).fonts.ready;
        // Attendre un peu plus pour être sûr
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (error) {
        console.warn('Erreur attente polices:', error);
      }
    } else {
      // Fallback: attendre un délai fixe
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  /**
   * Télécharge le PDF généré
   */
  static downloadPDF(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
  
  /**
   * Applique un schéma de couleurs au template HTML
   */
  private static applyColorScheme(html: string, colorScheme: any): string {
    if (!colorScheme) return html;
    
    console.log('🎨 Application couleurs PDF:', colorScheme);
    
    return html
      // Remplacer les couleurs principales (case insensitive)
      .replace(/#3B82F6/gi, colorScheme.primary || '#3B82F6')
      .replace(/#64748B/gi, colorScheme.secondary || '#64748B') 
      .replace(/#10B981/gi, colorScheme.accent || '#10B981')
      .replace(/#1F2937/gi, colorScheme.text || '#1F2937')
      .replace(/#FFFFFF/gi, colorScheme.background || '#FFFFFF')
      // Remplacer dans les styles CSS (plus exhaustif)
      .replace(/background:\s*#3B82F6/gi, `background: ${colorScheme.primary || '#3B82F6'}`)
      .replace(/background-color:\s*#3B82F6/gi, `background-color: ${colorScheme.primary || '#3B82F6'}`)
      .replace(/color:\s*#3B82F6/gi, `color: ${colorScheme.primary || '#3B82F6'}`)
      .replace(/border-color:\s*#3B82F6/gi, `border-color: ${colorScheme.primary || '#3B82F6'}`)
      .replace(/border:\s*1px solid #3B82F6/gi, `border: 1px solid ${colorScheme.primary || '#3B82F6'}`)
      .replace(/border-top:\s*3px solid #3B82F6/gi, `border-top: 3px solid ${colorScheme.primary || '#3B82F6'}`)
      .replace(/border-left:\s*4px solid #3B82F6/gi, `border-left: 4px solid ${colorScheme.primary || '#3B82F6'}`)
      // Remplacer les autres couleurs communes
      .replace(/#2c3e50/gi, colorScheme.primary || '#2c3e50')
      .replace(/#34495e/gi, colorScheme.secondary || '#34495e')
      .replace(/#3498db/gi, colorScheme.accent || '#3498db')
      .replace(/#e74c3c/gi, colorScheme.accent || '#e74c3c')
      .replace(/#f39c12/gi, colorScheme.accent || '#f39c12');
  }

  /**
   * Injecte une photo de profil dans le template HTML
   */
  private static injectPhoto(html: string, photoUrl: string): string {
    if (!photoUrl) return html;
    
    const photoHTML = `
      <div class="profile-photo-container" style="float: right; margin: 0 0 20px 20px;">
        <img src="${photoUrl}" alt="Photo de profil" style="width: 120px; height: 120px; object-fit: cover; border-radius: 50%; border: 3px solid #3B82F6;" />
      </div>
    `;
    
    // Insérer la photo au début du header
    return html.replace(
      /<div class="header">/,
      `<div class="header">${photoHTML}`
    );
  }

  /**
   * Optimise le contenu généré pour éviter débordement PDF
   */
  private static optimizeContentForPDF(content: string): string {
    if (!content) return content;

    console.log('🔧 Optimisation contenu PDF - Longueur originale:', content.length);

    // Diviser le contenu en sections principales
    const sections = content.split(/\n\n+/);
    const optimizedSections: string[] = [];
    let totalLength = 0;
    const MAX_TOTAL_LENGTH = 1200; // Limite totale très stricte
    
    for (const section of sections) {
      let optimizedSection = section.trim();
      
      // Skip les sections vides
      if (!optimizedSection) continue;
      
      // Limiter drastiquement les listes (max 3 items)
      if (optimizedSection.includes('•') || optimizedSection.includes('-')) {
        const items = optimizedSection.split(/\n?[•-]\s*/).filter(item => item.trim());
        if (items.length > 3) {
          optimizedSection = items.slice(0, 3).join('\n• ') + '\n• [...]';
        } else {
          optimizedSection = items.join('\n• ');
        }
      }
      
      // Limiter les paragraphes très strictement (max 200 caractères)
      if (optimizedSection.length > 200 && !optimizedSection.includes('•') && !optimizedSection.includes('-')) {
        optimizedSection = optimizedSection.substring(0, 197) + '...';
      }
      
      // Vérifier si on dépasse la limite totale
      if (totalLength + optimizedSection.length > MAX_TOTAL_LENGTH) {
        // Tronquer cette section pour respecter la limite
        const remainingSpace = MAX_TOTAL_LENGTH - totalLength;
        if (remainingSpace > 50) {
          optimizedSection = optimizedSection.substring(0, remainingSpace - 3) + '...';
          optimizedSections.push(optimizedSection);
        }
        break; // Arrêter d'ajouter des sections
      }
      
      // Réduire les espaces multiples
      optimizedSection = optimizedSection.replace(/\s+/g, ' ');
      
      optimizedSections.push(optimizedSection);
      totalLength += optimizedSection.length;
    }
    
    const optimizedContent = optimizedSections.join('\n\n');
    console.log('✅ Contenu optimisé - Longueur finale:', optimizedContent.length);
    
    return optimizedContent;
  }

  /**
   * Nettoie le HTML pour la génération PDF
   */
  private static cleanHTMLForPDF(html: string): string {
    return html
      // Supprimer tous les boutons
      .replace(/<button[^>]*>.*?<\/button>/gs, '')
      // Supprimer les scripts
      .replace(/<script[^>]*>.*?<\/script>/gs, '')
      // Supprimer les contrôles d'édition
      .replace(/<div[^>]*class="[^"]*(?:btn-|item-controls|section-controls|edit-mode)[^"]*"[^>]*>.*?<\/div>/gs, '')
      // Supprimer les spans de contrôle
      .replace(/<span[^>]*class="[^"]*(?:btn-|item-controls|section-controls)[^"]*"[^>]*>.*?<\/span>/gs, '')
      // Ajouter CSS pour forcer l'alignement et supprimer les soulignements
      .replace(/<\/head>/, `
        <style>
          /* Styles PDF forcés */
          * { 
            box-sizing: border-box !important; 
            text-align: left !important;
          }
          body { 
            margin: 0 !important; 
            padding: 20px !important; 
            text-align: left !important;
            background: white !important;
          }
          .cv-container {
            margin: 0 auto !important;
            text-align: left !important;
            width: 100% !important;
            max-width: none !important;
            overflow: hidden !important;
            page-break-inside: avoid !important;
          }
          /* Supprimer tous les soulignements moches */
          u, .underline { 
            text-decoration: none !important; 
            border-bottom: 1px solid currentColor !important;
            border-bottom-width: 1px !important;
            padding-bottom: 2px !important;
          }
          /* Aligner tout le contenu à gauche */
          h1, h2, h3, h4, h5, h6, p, div, span, li {
            text-align: left !important;
          }
          .header h1, .header .subtitle {
            text-align: center !important;
          }
          /* Contrôler STRICTEMENT le débordement de contenu */
          .content-section, .section, .experience-item, .education-item {
            margin-bottom: 10px !important;
            max-height: 150px !important;
            overflow: hidden !important;
            word-wrap: break-word !important;
            line-height: 1.3 !important;
          }
          /* Limiter DRASTIQUEMENT la hauteur des sections principales */
          .main-content {
            max-height: 600px !important;
            overflow: hidden !important;
          }
          /* Forcer les limites sur toutes les sections */
          .section-content, .cv-section, .content {
            max-height: 400px !important;
            overflow: hidden !important;
          }
          /* Protection spéciale footer */
          .footer, footer {
            position: relative !important;
            z-index: 1000 !important;
            background: white !important;
            margin-top: 20px !important;
            clear: both !important;
          }
          /* Espacer les éléments pour éviter chevauchement */
          p, li, div {
            margin-bottom: 8px !important;
          }
          /* Masquer complètement les éléments d'édition */
          .btn-add, .btn-remove, .btn-print, .edit-mode-toggle, 
          .section-controls, .item-controls, button {
            display: none !important;
          }
        </style>
      </head>`)
      // Nettoyer les attributs contenteditable
      .replace(/contenteditable="[^"]*"/g, '')
      .replace(/class="[^"]*editable[^"]*"/g, 'class=""');
  }

  /**
   * Génère un nom de fichier pour le PDF
   */
  static generateFilename(cvData: CVData, template: CVTemplate, documentType: string): string {
    const firstName = cvData.personalInfo.firstName || 'CV';
    const lastName = cvData.personalInfo.lastName || '';
    const date = new Date().toISOString().split('T')[0];
    
    return `${documentType}_${firstName}_${lastName}_${template.name.replace(/\s+/g, '_')}_${date}.pdf`
      .replace(/[^a-zA-Z0-9._-]/g, '');
  }
}