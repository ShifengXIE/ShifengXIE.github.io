// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  // Initialize animation delays for sections
  const sections = document.querySelectorAll('section');
  sections.forEach((section, index) => {
    section.style.animationDelay = `${index * 0.1}s`;
  });

  initializePreferenceControls();

  initializeVerticalNav();
  scrollToInitialHash();
});

const i18nText = {
  en: {
    about: 'About',
    news: 'News',
    publications: 'Publications',
    experience: 'Experience', awards: 'Awards',
    mobileLabels: {
      about: 'About',
      news: 'News',
      publications: 'Papers',
      experience: 'Work', awards: 'Awards',
      language: '中文',
      theme: 'Theme'
    },
    newsHeading: 'News',
    publicationsHeading: 'Publications & Preprints',

    experienceHeading: 'Research Experience', awardsHeading: 'Selected Honors',
    footerUpdated: 'Last updated: December 2026.',
    profileName: 'Shifeng Xie',
    profileRole: 'PhD Student • Université Paris Cité',
    scholarLabel: 'Google Scholar',

    emailLabel: 'Email',
    githubLabel: 'GitHub',


    themeControlLabel: 'light/dark/system',
    viewing: 'Viewing',
    emailCopied: 'Email copied',
    copyFailed: 'Copy failed',
    switchedToEnglish: 'Switched to English',
    switchedToChinese: 'Switched to Chinese',
    themeToast: {
      system: 'Switched to system theme',
      light: 'Switched to light theme',
      dark: 'Switched to dark theme'
    }
  },
  zh: {
    about: '个人简介',
    news: '最新动态',
    publications: '发表论文',
    experience: '研究经历', awards: '荣誉奖项',
    mobileLabels: {
      about: '简介',
      news: '动态',
      publications: '论文',
      experience: '经历', awards: '奖项',
      language: 'EN',
      theme: '主题'
    },
    newsHeading: '动态',
    publicationsHeading: '论文与预印本',

    experienceHeading: '研究经历', awardsHeading: '荣誉奖项',
    footerUpdated: '最近更新：2026 年 12 月。',
    profileName: '谢史峰',
    profileRole: '博士生 • 巴黎西岱大学',
    scholarLabel: '谷歌学术',

    emailLabel: '邮箱',
    githubLabel: 'GitHub',


    themeControlLabel: '浅色/深色/系统',
    viewing: '正在查看',
    emailCopied: '邮箱已复制',
    copyFailed: '复制失败',
    switchedToEnglish: 'Switched to English',
    switchedToChinese: '切换至 中文',
    themeToast: {
      system: '切换至 系统主题',
      light: '切换至 浅色主题',
      dark: '切换至 深色主题'
    }
  }
};

const themeModes = ['system', 'light', 'dark'];
const themeStorageKey = 'themePreference';

function initializePreferenceControls() {
  const savedLanguage = localStorage.getItem('languageMode') || 'en';
  const savedTheme = localStorage.getItem(themeStorageKey) || 'system';
  const languageToggle = document.querySelector('[data-language-toggle]');
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

  applyLanguage(savedLanguage);
  applyTheme(savedTheme);

  languageToggle?.addEventListener('click', () => {
    const nextLanguage = getCurrentLanguage() === 'en' ? 'zh' : 'en';
    localStorage.setItem('languageMode', nextLanguage);
    applyLanguage(nextLanguage);

    showToast(nextLanguage === 'zh' ? i18nText.zh.switchedToChinese : i18nText.en.switchedToEnglish, 'left');
  });

  themeToggle?.addEventListener('click', () => {
    const currentTheme = localStorage.getItem(themeStorageKey) || 'system';
    const nextTheme = themeModes[(themeModes.indexOf(currentTheme) + 1) % themeModes.length];
    localStorage.setItem(themeStorageKey, nextTheme);
    applyTheme(nextTheme);
    showToast(i18nText[getCurrentLanguage()].themeToast[nextTheme], 'left');
  });

  systemTheme.addEventListener('change', () => {
    if ((localStorage.getItem(themeStorageKey) || 'system') === 'system') {
      applyTheme('system');
    }
  });

  window.addEventListener('resize', () => applyLanguage(getCurrentLanguage()));
}

function getCurrentLanguage() {
  return document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
}

function applyLanguage(language) {
  const dictionary = i18nText[language] || i18nText.en;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';

  document.querySelectorAll('.vertical-nav a[data-section]').forEach(link => {
    const label = link.querySelector('.nav-label');
    const labelText = isMobileNav() ? dictionary.mobileLabels[link.dataset.section] : dictionary[link.dataset.section];
    if (label && labelText) {
      label.textContent = labelText;
    }
  });

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });



  const themeLabel = document.querySelector('[data-theme-toggle] .nav-label');
  if (themeLabel) {
    themeLabel.textContent = isMobileNav() ? dictionary.mobileLabels.theme : dictionary.themeControlLabel;
  }

  const languageLabel = document.querySelector('[data-language-toggle] .nav-label');
  if (languageLabel) {
    languageLabel.textContent = isMobileNav() ? dictionary.mobileLabels.language : 'English/中文';
  }
}

function isMobileNav() {
  return window.matchMedia('(max-width: 768px)').matches;
}

function applyTheme(themeMode) {
  const resolvedTheme = themeMode === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : themeMode;
  document.documentElement.dataset.theme = resolvedTheme;
}

function copyEmailToClipboard(email, toastPlacement = 'right') {
  if (copyTextWithSelection(email)) {
    showToast(i18nText[getCurrentLanguage()].emailCopied, toastPlacement);
    return;
  }

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email)
      .then(() => showToast(i18nText[getCurrentLanguage()].emailCopied, toastPlacement))
      .catch(() => showToast(i18nText[getCurrentLanguage()].copyFailed, toastPlacement));
    return;
  }

  showToast(i18nText[getCurrentLanguage()].copyFailed, toastPlacement);
}

function copyTextWithSelection(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  try {
    return document.execCommand('copy');
  } catch (error) {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

function showToast(message, placement = 'right') {
  let toast = document.querySelector('.copy-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'copy-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.remove('is-visible');
  toast.classList.add('is-preparing');
  positionToast(toast, placement);
  toast.offsetHeight;
  toast.classList.remove('is-preparing');
  requestAnimationFrame(() => {
    toast.classList.add('is-visible');
  });
  clearTimeout(showToast.hideTimer);
  showToast.hideTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 1500);
}

function positionToast(toast, placement) {
  toast.classList.remove('is-positioned');
  toast.style.top = '';
  toast.style.right = '';
  toast.style.bottom = '';
  toast.style.left = '';

  if (isMobileNav()) {
    return;
  }

  const nav = document.querySelector(placement === 'left' ? '.vertical-nav' : '.external-nav');
  if (!nav || getComputedStyle(nav).display === 'none') {
    return;
  }

  const rect = nav.getBoundingClientRect();
  toast.classList.add('is-positioned');
  toast.style.top = `${rect.bottom + 12}px`;
  toast.style.left = `${rect.left + rect.width / 2}px`;
}

function initializeVerticalNav() {
  const navLinks = Array.from(document.querySelectorAll('.vertical-nav a[data-section]'));
  const sections = navLinks
    .map(link => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (!navLinks.length || !sections.length) {
    return;
  }

  const setActive = sectionId => {
    navLinks.forEach(link => {
      link.classList.toggle('is-active', link.dataset.section === sectionId);
    });
  };

  setActive(sections[0].id);
  let lockedSectionId = null;
  let scrollUnlockFrame = null;

  navLinks.forEach(link => {
    link.addEventListener('click', event => {
      const target = document.getElementById(link.dataset.target || link.dataset.section);
      if (!target) {
        return;
      }

      event.preventDefault();
      lockedSectionId = link.dataset.section;
      cancelAnimationFrame(scrollUnlockFrame);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActive(lockedSectionId);
      showToast(`${i18nText[getCurrentLanguage()].viewing} ${link.querySelector('.nav-label')?.textContent || link.dataset.section}`, 'left');
      history.replaceState(null, '', link.getAttribute('href'));
      waitForScrollToSettle(target);
    });
  });

  const isTargetReached = target => {
    if (target.id === 'top') {
      return window.scrollY <= 2;
    }

    const targetTop = target.getBoundingClientRect().top;
    const isAtPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    return Math.abs(targetTop) <= 8 || isAtPageBottom;
  };

  const waitForScrollToSettle = target => {
    let lastScrollY = window.scrollY;
    let stableFrames = 0;
    const startedAt = performance.now();

    const check = () => {
      const currentScrollY = window.scrollY;
      const isStable = Math.abs(currentScrollY - lastScrollY) < 1;
      stableFrames = isStable ? stableFrames + 1 : 0;
      lastScrollY = currentScrollY;

      if ((isTargetReached(target) && stableFrames >= 2) || performance.now() - startedAt > 1200) {
        lockedSectionId = null;
        updateActiveFromScroll();
        return;
      }

      scrollUnlockFrame = requestAnimationFrame(check);
    };

    scrollUnlockFrame = requestAnimationFrame(check);
  };

  const updateActiveFromScroll = () => {
    if (lockedSectionId) {
      setActive(lockedSectionId);
      return;
    }

    const isNearPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16;
    if (isNearPageBottom) {
      setActive(sections[sections.length - 1].id);
      return;
    }

    const anchorLine = isMobileNav()
      ? Math.min(window.innerHeight * 0.45, window.innerHeight - 130)
      : Math.min(window.innerHeight * 0.35, 260);
    let current = sections[0];

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= anchorLine) {
        current = section;
      }
    });

    setActive(current.id);
  };

  updateActiveFromScroll();
  window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
  window.addEventListener('resize', updateActiveFromScroll);
}

function scrollToInitialHash() {
  if (!window.location.hash) {
    return;
  }

  const target = document.getElementById(window.location.hash.slice(1));
  if (target) {
    requestAnimationFrame(() => {
      target.scrollIntoView({ block: 'start' });
    });
  }
}


const viewer = document.querySelector('dialog');
document.querySelectorAll('.pub-thumbnail').forEach(button => {
  button.onclick = () => {
    const image = viewer.querySelector('img');
    image.src = button.querySelector('img').src;
    image.alt = button.querySelector('img').alt;
    viewer.showModal();
  };
});
viewer.onclick = () => viewer.close();
document.querySelectorAll('[data-cite]').forEach(button => {
  button.onclick = async () => {
    const citation = button.parentNode.querySelector('template').content.textContent;
    try {
      await navigator.clipboard.writeText(citation);
      showToast(getCurrentLanguage() === 'zh' ? '已复制 BibTeX' : 'BibTeX copied');
    } catch {
      window.prompt('BibTeX', citation);
    }
  };
});
