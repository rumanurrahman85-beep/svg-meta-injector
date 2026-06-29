// ============================================
// SVG META INJECTOR - Embed metadata directly into SVG files
// 100% Free, 100% Browser-based, No API calls
// ============================================

const KEYWORD_DB = {
    vector: {
        core: ['vector', 'illustration', 'graphic design', 'digital art', 'clipart', 'editable', 'scalable', 'svg'],
        styles: ['flat design', 'minimalist', 'clean', 'modern', 'simple', 'elegant', 'stylish', 'trendy'],
        technical: ['eps', 'ai', 'svg', 'vector file', 'layered', 'isolated', 'transparent background', 'high resolution'],
        uses: ['print', 'web design', 'marketing', 'advertising', 'branding', 'presentation', 'social media']
    },
    icon: {
        core: ['icon', 'symbol', 'sign', 'pictogram', 'glyph', 'ui element', 'interface', 'svg icon'],
        styles: ['minimalist', 'flat', 'line art', 'outline', 'filled', 'solid', 'monochrome', 'colorful'],
        technical: ['pixel perfect', 'scalable', 'responsive', 'retina ready', 'vector icon'],
        uses: ['app', 'website', 'dashboard', 'mobile', 'software', 'user interface', 'navigation']
    },
    logo: {
        core: ['logo', 'logotype', 'brand identity', 'branding', 'corporate', 'business', 'company', 'svg logo'],
        styles: ['professional', 'minimalist', 'modern', 'luxury', 'premium', 'elegant', 'creative'],
        technical: ['vector', 'scalable', 'editable', 'customizable', 'print ready', 'web ready'],
        uses: ['startup', 'enterprise', 'small business', 'freelance', 'agency', 'portfolio']
    },
    pattern: {
        core: ['seamless pattern', 'repeatable', 'tileable', 'background', 'wallpaper', 'texture', 'surface pattern', 'svg pattern'],
        styles: ['decorative', 'ornamental', 'stylish', 'modern', 'classic', 'elegant', 'trendy'],
        technical: ['seamless', 'repeating', 'high resolution', 'print ready', 'digital paper'],
        uses: ['fabric', 'textile', 'wrapping paper', 'scrapbooking', 'interior design', 'fashion']
    },
    infographic: {
        core: ['infographic', 'chart', 'diagram', 'data visualization', 'information graphic', 'stats', 'svg chart'],
        styles: ['modern', 'clean', 'professional', 'corporate', 'creative', 'engaging'],
        technical: ['editable', 'customizable', 'vector', 'data driven', 'presentation ready'],
        uses: ['business', 'education', 'marketing', 'report', 'presentation', 'social media']
    },
    social: {
        core: ['social media', 'template', 'post', 'story', 'banner', 'cover', 'header', 'feed', 'svg template'],
        styles: ['trendy', 'engaging', 'viral', 'aesthetic', 'modern', 'stylish', 'eye catching'],
        technical: ['optimized', 'ready to use', 'customizable', 'editable', 'layered'],
        uses: ['instagram', 'facebook', 'twitter', 'linkedin', 'pinterest', 'tiktok', 'youtube']
    },
    floral: {
        core: ['floral', 'flower', 'botanical', 'nature', 'plant', 'garden', 'bloom', 'blossom', 'svg floral'],
        styles: ['elegant', 'romantic', 'vintage', 'modern', 'tropical', 'wild', 'delicate'],
        technical: ['detailed', 'high resolution', 'isolated', 'transparent', 'vector', 'watercolor'],
        uses: ['wedding', 'spring', 'summer', 'decor', 'fashion', 'beauty', 'organic product']
    },
    geometric: {
        core: ['geometric', 'abstract', 'shape', 'pattern', 'polygon', 'minimal', 'modern art', 'svg geometric'],
        styles: ['minimalist', 'contemporary', 'futuristic', 'clean', 'bold', 'symmetrical', 'asymmetrical'],
        technical: ['vector', 'precise', 'mathematical', 'grid', 'golden ratio', 'scalable'],
        uses: ['background', 'wallpaper', 'branding', 'tech', 'science', 'architecture', 'design']
    },
    business: {
        core: ['business', 'corporate', 'professional', 'office', 'workplace', 'career', 'success', 'svg business'],
        styles: ['modern', 'clean', 'minimalist', 'luxury', 'trustworthy', 'confident'],
        technical: ['high resolution', 'professional', 'studio', 'sharp', 'clean background'],
        uses: ['presentation', 'website', 'brochure', 'annual report', 'linkedin', 'marketing']
    },
    holiday: {
        core: ['holiday', 'seasonal', 'celebration', 'festival', 'christmas', 'halloween', 'easter', 'valentine', 'svg holiday'],
        styles: ['festive', 'cheerful', 'colorful', 'sparkling', 'cozy', 'traditional', 'modern'],
        technical: ['high resolution', 'decorated', 'ornamented', 'detailed', 'vibrant colors'],
        uses: ['greeting card', 'invitation', 'social media', 'marketing', 'decoration', 'gift wrap']
    },
    watercolor: {
        core: ['watercolor', 'hand painted', 'hand drawn', 'artistic', 'painting', 'illustration', 'fine art', 'svg watercolor'],
        styles: ['organic', 'natural', 'soft', 'delicate', 'expressive', 'whimsical', 'romantic'],
        technical: ['high resolution', 'scanned', 'original art', 'texture', 'paper texture'],
        uses: ['wedding', 'invitation', 'greeting card', 'scrapbooking', 'wall art', 'stationery']
    }
};

const PLATFORM_RULES = {
    shutterstock: { maxTitle: 200, maxDesc: 200, maxKeywords: 50 },
    adobe: { maxTitle: 70, maxDesc: 200, maxKeywords: 50 },
    freepik: { maxTitle: 100, maxDesc: 300, maxKeywords: 40 },
    getty: { maxTitle: 80, maxDesc: 250, maxKeywords: 80 },
    dreamstime: { maxTitle: 200, maxDesc: 200, maxKeywords: 50 },
    alamy: { maxTitle: 150, maxDesc: 200, maxKeywords: 50 },
    vecteezy: { maxTitle: 100, maxDesc: 250, maxKeywords: 30 },
    generic: { maxTitle: 200, maxDesc: 300, maxKeywords: 50 }
};

let currentFile = null;
let currentSvgText = null;
let currentPlatform = 'shutterstock';
let generatedMetadata = null;

// DOM elements
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const filePreview = document.getElementById('filePreview');
const configPanel = document.getElementById('configPanel');
const previewPanel = document.getElementById('previewPanel');
const previewBox = document.getElementById('previewBox');
const titleInput = document.getElementById('titleInput');
const descInput = document.getElementById('descInput');
const keywordsInput = document.getElementById('keywordsInput');
const titleCount = document.getElementById('titleCount');
const descCount = document.getElementById('descCount');
const keywordCount = document.getElementById('keywordCount');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');

// Platform selector
document.querySelectorAll('.platform-badge').forEach(badge => {
    badge.addEventListener('click', () => {
        document.querySelectorAll('.platform-badge').forEach(b => b.classList.remove('active'));
        badge.classList.add('active');
        currentPlatform = badge.dataset.platform;
        if (currentFile) generateMetadata();
    });
});

// Drop zone
dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
});
fileInput.addEventListener('change', (e) => { if (e.target.files.length) handleFile(e.target.files[0]); });

// Character counters
function updateCounts() {
    const rules = PLATFORM_RULES[currentPlatform] || PLATFORM_RULES.generic;
    const tLen = titleInput.value.length;
    const dLen = descInput.value.length;
    const kCount = keywordsInput.value.split(',').filter(k => k.trim()).length;

    titleCount.textContent = `${tLen}/${rules.maxTitle}`;
    titleCount.className = 'char-count' + (tLen > rules.maxTitle ? ' danger' : tLen > rules.maxTitle * 0.9 ? ' warning' : '');

    descCount.textContent = `${dLen}/${rules.maxDesc}`;
    descCount.className = 'char-count' + (dLen > rules.maxDesc ? ' danger' : dLen > rules.maxDesc * 0.9 ? ' warning' : '');

    keywordCount.textContent = `${kCount}/${rules.maxKeywords}`;
    keywordCount.className = 'char-count' + (kCount > rules.maxKeywords ? ' danger' : kCount > rules.maxKeywords * 0.9 ? ' warning' : '');
}

titleInput.addEventListener('input', updateCounts);
descInput.addEventListener('input', updateCounts);
keywordsInput.addEventListener('input', updateCounts);

async function handleFile(file) {
    if (!file.name.toLowerCase().endsWith('.svg')) {
        alert('Please upload an SVG file only.');
        return;
    }

    currentFile = file;
    currentSvgText = await file.text();

    // Show preview
    const blobUrl = URL.createObjectURL(file);
    filePreview.innerHTML = `
        <div class="file-info">
            <div class="thumb">${currentSvgText}</div>
            <div class="details">
                <div class="name">${file.name}</div>
                <div class="meta">${(file.size / 1024).toFixed(1)} KB &bull; SVG</div>
            </div>
        </div>
    `;
    filePreview.classList.remove('hidden');

    configPanel.classList.remove('hidden');
    downloadBtn.classList.remove('hidden');

    generateMetadata();
}

function detectCategory(filename) {
    const lower = filename.toLowerCase().replace('.svg', '');
    const keywords = {
        icon: ['icon', 'icons', 'ui', 'glyph'],
        logo: ['logo', 'logotype', 'brand', 'badge'],
        pattern: ['pattern', 'seamless', 'tile', 'wallpaper'],
        infographic: ['infographic', 'chart', 'graph', 'diagram'],
        social: ['social', 'instagram', 'post', 'banner'],
        floral: ['floral', 'flower', 'botanical', 'bloom'],
        geometric: ['geometric', 'polygon', 'abstract', 'shape'],
        business: ['business', 'corporate', 'office'],
        holiday: ['christmas', 'halloween', 'easter', 'valentine', 'holiday'],
        watercolor: ['watercolor', 'watercolour', 'aquarelle'],
        vector: ['vector', 'illustration', 'clipart']
    };
    for (const [cat, words] of Object.entries(keywords)) {
        if (words.some(w => lower.includes(w))) return cat;
    }
    return 'vector';
}

function parseFilename(filename) {
    const name = filename.replace(/\.svg$/i, '');
    const parts = name.split(/[-_\s]+/).filter(w => w.length > 2);
    return { baseWords: parts.map(w => w.toLowerCase()), cleanName: name.replace(/[-_\s]+/g, ' ') };
}

function generateTitle(filename, category, customWords) {
    const parsed = parseFilename(filename);
    const rules = PLATFORM_RULES[currentPlatform] || PLATFORM_RULES.generic;
    const db = KEYWORD_DB[category] || KEYWORD_DB.vector;

    let title = parsed.baseWords.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    if (!title) title = category.charAt(0).toUpperCase() + category.slice(1) + ' Design';

    if (!title.toLowerCase().includes('vector')) title += ' Vector';
    if (!title.toLowerCase().includes('svg')) title += ' SVG';
    if (!title.toLowerCase().includes('illustration')) title += ' Illustration';

    if (customWords) {
        const extras = customWords.split(',').map(w => w.trim()).filter(w => w);
        if (extras.length && title.length < rules.maxTitle - 20) {
            title += ' ' + extras[0].charAt(0).toUpperCase() + extras[0].slice(1);
        }
    }

    return title.length > rules.maxTitle ? title.substring(0, rules.maxTitle - 3) + '...' : title;
}

function generateDescription(filename, category, title) {
    const rules = PLATFORM_RULES[currentPlatform] || PLATFORM_RULES.generic;
    const db = KEYWORD_DB[category] || KEYWORD_DB.vector;

    let desc = `Professional ${category} vector illustration in SVG format. `;
    desc += `High-quality scalable design perfect for ${db.uses.slice(0, 3).join(', ')}, and more. `;
    desc += `Fully editable and customizable. Compatible with Adobe Illustrator, Inkscape, Figma, and all vector editors. `;
    desc += `Ready for stock contributor platforms including Shutterstock, Adobe Stock, and Freepik.`;

    return desc.length > rules.maxDesc ? desc.substring(0, rules.maxDesc - 3) + '...' : desc;
}

function generateKeywords(filename, category, customWords) {
    const parsed = parseFilename(filename);
    const rules = PLATFORM_RULES[currentPlatform] || PLATFORM_RULES.generic;
    const db = KEYWORD_DB[category] || KEYWORD_DB.vector;

    let keywords = new Set();
    parsed.baseWords.forEach(w => keywords.add(w));
    db.core.forEach(k => keywords.add(k));
    db.styles.slice(0, 5).forEach(k => keywords.add(k));
    db.technical.slice(0, 4).forEach(k => keywords.add(k));
    db.uses.slice(0, 4).forEach(k => keywords.add(k));
    keywords.add('svg');
    keywords.add('vector');
    keywords.add('stock');
    keywords.add('royalty free');

    if (customWords) {
        customWords.split(',').forEach(k => keywords.add(k.trim().toLowerCase()));
    }

    let result = Array.from(keywords)
        .map(k => k.replace(/[^a-z0-9\s]/g, '').trim())
        .filter(k => k.length > 2 && k.length < 30)
        .filter((v, i, a) => a.indexOf(v) === i);

    const filenameWords = parsed.baseWords;
    result.sort((a, b) => {
        const aInFile = filenameWords.includes(a) ? 2 : 0;
        const bInFile = filenameWords.includes(b) ? 2 : 0;
        return bInFile - aInFile;
    });

    return result.slice(0, rules.maxKeywords);
}

function generateMetadata() {
    const category = document.getElementById('category').value === 'auto' 
        ? detectCategory(currentFile.name) 
        : document.getElementById('category').value;
    const customWords = document.getElementById('customKeywords').value;

    const title = generateTitle(currentFile.name, category, customWords);
    const description = generateDescription(currentFile.name, category, title);
    const keywords = generateKeywords(currentFile.name, category, customWords);

    generatedMetadata = { title, description, keywords, category };

    titleInput.value = title;
    descInput.value = description;
    keywordsInput.value = keywords.join(', ');

    updateCounts();
    updatePreview();
    previewPanel.classList.remove('hidden');
}

generateBtn.addEventListener('click', generateMetadata);

function updatePreview() {
    const metaBlock = buildMetadataBlock(generatedMetadata);
    previewBox.innerHTML = escapeHtml(metaBlock)
        .replace(/&lt;dc:title&gt;/g, '<span class="tag">&lt;dc:title&gt;</span>')
        .replace(/&lt;\/dc:title&gt;/g, '<span class="tag">&lt;/dc:title&gt;</span>')
        .replace(/&lt;dc:description&gt;/g, '<span class="tag">&lt;dc:description&gt;</span>')
        .replace(/&lt;\/dc:description&gt;/g, '<span class="tag">&lt;/dc:description&gt;</span>')
        .replace(/&lt;dc:subject&gt;/g, '<span class="tag">&lt;dc:subject&gt;</span>')
        .replace(/&lt;\/dc:subject&gt;/g, '<span class="tag">&lt;/dc:subject&gt;</span>')
        .replace(/&lt;dc:creator&gt;/g, '<span class="tag">&lt;dc:creator&gt;</span>')
        .replace(/&lt;\/dc:creator&gt;/g, '<span class="tag">&lt;/dc:creator&gt;</span>')
        .replace(/&lt;dc:rights&gt;/g, '<span class="tag">&lt;dc:rights&gt;</span>')
        .replace(/&lt;\/dc:rights&gt;/g, '<span class="tag">&lt;/dc:rights&gt;</span>')
        .replace(/&lt;dc:date&gt;/g, '<span class="tag">&lt;dc:date&gt;</span>')
        .replace(/&lt;\/dc:date&gt;/g, '<span class="tag">&lt;/dc:date&gt;</span>')
        .replace(/&lt;dc:format&gt;/g, '<span class="tag">&lt;dc:format&gt;</span>')
        .replace(/&lt;\/dc:format&gt;/g, '<span class="tag">&lt;/dc:format&gt;</span>')
        .replace(/&lt;dc:type&gt;/g, '<span class="tag">&lt;dc:type&gt;</span>')
        .replace(/&lt;\/dc:type&gt;/g, '<span class="tag">&lt;/dc:type&gt;</span>');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function buildMetadataBlock(meta) {
    const date = new Date().toISOString().split('T')[0];
    const keywordsXml = meta.keywords.map(k => `    <rdf:li>${escapeXml(k)}</rdf:li>`).join('\n');

    return `<!-- SVG Metadata injected by SVG Meta Injector -->
<!-- Compatible with Adobe Stock, Shutterstock, Freepik, Getty, Dreamstime -->
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:RDF>
    <rdf:Description rdf:about="">
      <dc:title>${escapeXml(meta.title)}</dc:title>
      <dc:description>${escapeXml(meta.description)}</dc:description>
      <dc:subject>
        <rdf:Bag>
${keywordsXml}
        </rdf:Bag>
      </dc:subject>
      <dc:creator>Stock Contributor</dc:creator>
      <dc:rights>Copyright (c) ${new Date().getFullYear()}. All rights reserved.</dc:rights>
      <dc:date>${date}</dc:date>
      <dc:format>image/svg+xml</dc:format>
      <dc:type>Still Image</dc:type>
    </rdf:Description>
  </rdf:RDF>
</metadata>`;
}

function escapeXml(str) {
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&apos;');
}

function injectMetadata(svgText, meta) {
    const metaBlock = buildMetadataBlock(meta);

    // Remove existing metadata blocks
    svgText = svgText.replace(/<metadata[\s\S]*?<\/metadata>/gi, '');

    // Find the <svg> opening tag and insert metadata after it
    const svgTagEnd = svgText.indexOf('>');
    if (svgTagEnd === -1) return svgText;

    // Check if there's a newline after svg tag, insert metadata
    const insertPos = svgTagEnd + 1;
    return svgText.slice(0, insertPos) + '\n' + metaBlock + '\n' + svgText.slice(insertPos);
}

downloadBtn.addEventListener('click', () => {
    if (!currentSvgText || !generatedMetadata) return;

    // Update metadata from user edits
    generatedMetadata.title = titleInput.value;
    generatedMetadata.description = descInput.value;
    generatedMetadata.keywords = keywordsInput.value.split(',').map(k => k.trim()).filter(k => k);

    const newSvg = injectMetadata(currentSvgText, generatedMetadata);

    const blob = new Blob([newSvg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFile.name.replace('.svg', '_meta.svg');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast();
});

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}
