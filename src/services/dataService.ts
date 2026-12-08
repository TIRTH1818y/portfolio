import type {
  PortfolioData,
  Project,
  Skill,
  Experience,
  Education,
  Certification,
  Service,
  SocialLink,
  Resume,
  BlogPost,
  ContactMessage,
  Profile,
  ThemeSettings,
  SeoSettings,
  SiteSettings,
  ThreeSettings,
  Testimonial,
} from '../types';
import { initialPortfolioData } from '../data/initialData';
import { db, isFirebaseConfigured } from './firebase';
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  deleteDoc,
  writeBatch,
} from 'firebase/firestore';

const STORAGE_KEY = 'portfoliyo_cms_data_v2';

/** Firestore rejects `undefined` values; strip them recursively before writes */
function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

function writeDoc(collectionName: string, id: string, payload: unknown) {
  if (!isFirebaseConfigured || !db) return;
  setDoc(doc(db, collectionName, id), stripUndefined(payload)).catch((err) =>
    console.error(`Firestore write error (${collectionName}/${id}):`, err)
  );
}

function removeDoc(collectionName: string, id: string) {
  if (!isFirebaseConfigured || !db) return;
  deleteDoc(doc(db, collectionName, id)).catch((err) =>
    console.error(`Firestore delete error (${collectionName}/${id}):`, err)
  );
}

class DataService {
  private data: PortfolioData;
  private listeners: Set<(data: PortfolioData) => void> = new Set();

  constructor() {
    this.data = this.loadInitialData();
    this.syncWithFirebase();
  }

  private loadInitialData(): PortfolioData {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const data: PortfolioData = {
          ...initialPortfolioData,
          ...parsed,
          profile: { ...initialPortfolioData.profile, ...(parsed.profile || {}) },
          themeSettings: { ...initialPortfolioData.themeSettings, ...(parsed.themeSettings || {}) },
          seoSettings: { ...initialPortfolioData.seoSettings, ...(parsed.seoSettings || {}) },
          siteSettings: { ...initialPortfolioData.siteSettings, ...(parsed.siteSettings || {}) },
          threeSettings: { ...initialPortfolioData.threeSettings, ...(parsed.threeSettings || {}) },
          resume: { ...initialPortfolioData.resume, ...(parsed.resume || {}) },
        };
        if (!data.siteSettings.contactEmail || data.siteSettings.contactEmail.includes('tirthsonigara.dev')) {
          data.siteSettings.contactEmail = 'sonigaratirth@gmail.com';
        }
        if (data.socialLinks) {
          data.socialLinks = data.socialLinks
            .filter(
              (s) =>
                !['instagram', 'whatsapp'].includes(s.platform.trim().toLowerCase())
            )
            .map((s) => {
              if (s.platform === 'Email' || s.url.includes('tirthsonigara.dev')) {
                return { ...s, url: 'mailto:sonigaratirth@gmail.com' };
              }
              if (s.platform === 'GitHub' && s.url === 'https://github.com') {
                return { ...s, url: 'https://github.com/TIRTH1818y' };
              }
              return s;
            });
        }
        if (data.projects) {
          data.projects = data.projects.map((p) => {
            const lowerTitle = p.title.toLowerCase();
            if (lowerTitle.includes('buddy') || p.slug.includes('buddy-bot')) {
              return { ...p, archived: true, published: false, featured: false };
            }
            if (lowerTitle.includes('yellowgold')) {
              return { ...p, archived: true, published: false, featured: false };
            }
            if (lowerTitle.includes('bhagwati')) {
              return {
                ...p,
                title: 'KUBER',
                slug: 'kuber-business-management',
                heroImage: '/projects/kuber-dashboard.svg',
                visualType: 'kuber',
                coverIsIllustrative: true,
              };
            }
            return p;
          });
        }
        return data;
      }
    } catch (e) {
      console.error('Failed to parse local storage data:', e);
    }
    return initialPortfolioData;
  }

  private saveToLocalStorage(data: PortfolioData) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save data to local storage:', e);
    }
  }

  private notify() {
    this.saveToLocalStorage(this.data);
    this.listeners.forEach((listener) => listener(this.data));
  }

  public subscribe(listener: (data: PortfolioData) => void): () => void {
    this.listeners.add(listener);
    listener(this.data);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getData(): PortfolioData {
    return this.data;
  }

  public async syncWithFirebase() {
    if (!isFirebaseConfigured || !db) return;

    try {
      const [
        profileDoc,
        themeDoc,
        threeDoc,
        seoDoc,
        siteDoc,
        resumeDoc,
        projectsSnap,
        skillsSnap,
        expSnap,
        eduSnap,
        certSnap,
        servicesSnap,
        socialSnap,
        blogSnap,
        tstSnap,
        msgSnap,
      ] = await Promise.all([
        getDoc(doc(db, 'settings', 'profile')),
        getDoc(doc(db, 'settings', 'theme')),
        getDoc(doc(db, 'settings', 'three')),
        getDoc(doc(db, 'settings', 'seo')),
        getDoc(doc(db, 'settings', 'site')),
        getDoc(doc(db, 'settings', 'resume')),
        getDocs(collection(db, 'projects')),
        getDocs(collection(db, 'skills')),
        getDocs(collection(db, 'experiences')),
        getDocs(collection(db, 'education')),
        getDocs(collection(db, 'certifications')),
        getDocs(collection(db, 'services')),
        getDocs(collection(db, 'socialLinks')),
        getDocs(collection(db, 'blogPosts')),
        getDocs(collection(db, 'testimonials')),
        getDocs(collection(db, 'messages')).catch(() => null),
      ]);

      if (profileDoc.exists()) {
        this.data.profile = { ...this.data.profile, ...(profileDoc.data() as Profile) };
      }
      if (themeDoc.exists()) {
        this.data.themeSettings = { ...this.data.themeSettings, ...(themeDoc.data() as ThemeSettings) };
      }
      if (threeDoc.exists()) {
        this.data.threeSettings = { ...this.data.threeSettings, ...(threeDoc.data() as ThreeSettings) };
      }
      if (seoDoc.exists()) {
        this.data.seoSettings = { ...this.data.seoSettings, ...(seoDoc.data() as SeoSettings) };
      }
      if (siteDoc.exists()) {
        this.data.siteSettings = { ...this.data.siteSettings, ...(siteDoc.data() as SiteSettings) };
      }
      if (resumeDoc.exists()) {
        this.data.resume = { ...this.data.resume, ...(resumeDoc.data() as Resume) };
      }

      if (!projectsSnap.empty) {
        this.data.projects = projectsSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Project))
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      if (!skillsSnap.empty) {
        this.data.skills = skillsSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Skill))
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      if (!expSnap.empty) {
        this.data.experiences = expSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Experience))
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      if (!eduSnap.empty) {
        this.data.education = eduSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Education))
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      if (!certSnap.empty) {
        this.data.certifications = certSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Certification))
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      if (!servicesSnap.empty) {
        this.data.services = servicesSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Service))
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      if (!socialSnap.empty) {
        this.data.socialLinks = socialSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as SocialLink))
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      if (!blogSnap.empty) {
        this.data.blogPosts = blogSnap.docs.map((d) => ({ id: d.id, ...d.data() } as BlogPost));
      }
      if (!tstSnap.empty) {
        this.data.testimonials = tstSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Testimonial))
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      if (msgSnap && !msgSnap.empty) {
        this.data.contactMessages = msgSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as ContactMessage))
          .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      }

      this.notify();
    } catch (err) {
      console.warn('Firebase initial fetch notice:', err);
    }
  }

  public async syncAllToFirebase(): Promise<{ ok: boolean; error?: string }> {
    if (!isFirebaseConfigured || !db) {
      return { ok: false, error: 'Firebase is not configured in .env' };
    }
    const firestore = db;
    try {
      const batch = writeBatch(firestore);
      batch.set(doc(firestore, 'settings', 'profile'), stripUndefined(this.data.profile));
      batch.set(doc(firestore, 'settings', 'theme'), stripUndefined(this.data.themeSettings));
      batch.set(doc(firestore, 'settings', 'three'), stripUndefined(this.data.threeSettings));
      batch.set(doc(firestore, 'settings', 'seo'), stripUndefined(this.data.seoSettings));
      batch.set(doc(firestore, 'settings', 'site'), stripUndefined(this.data.siteSettings));
      batch.set(doc(firestore, 'settings', 'resume'), stripUndefined(this.data.resume));

      this.data.projects.forEach((p) => batch.set(doc(firestore, 'projects', p.id), stripUndefined(p)));
      this.data.skills.forEach((s) => batch.set(doc(firestore, 'skills', s.id), stripUndefined(s)));
      this.data.experiences.forEach((e) => batch.set(doc(firestore, 'experiences', e.id), stripUndefined(e)));
      this.data.education.forEach((e) => batch.set(doc(firestore, 'education', e.id), stripUndefined(e)));
      this.data.certifications.forEach((c) => batch.set(doc(firestore, 'certifications', c.id), stripUndefined(c)));
      this.data.services.forEach((s) => batch.set(doc(firestore, 'services', s.id), stripUndefined(s)));
      this.data.socialLinks.forEach((s) => batch.set(doc(firestore, 'socialLinks', s.id), stripUndefined(s)));
      this.data.blogPosts.forEach((b) => batch.set(doc(firestore, 'blogPosts', b.id), stripUndefined(b)));
      this.data.testimonials.forEach((t) => batch.set(doc(firestore, 'testimonials', t.id), stripUndefined(t)));
      this.data.contactMessages.forEach((m) => batch.set(doc(firestore, 'messages', m.id), stripUndefined(m)));

      await batch.commit();
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Firestore batch sync failed' };
    }
  }

  public updateProfile(updated: Partial<Profile>) {
    this.data.profile = { ...this.data.profile, ...updated };
    this.notify();
    writeDoc('settings', 'profile', this.data.profile);
  }

  public updateThemeSettings(updated: Partial<ThemeSettings>) {
    this.data.themeSettings = { ...this.data.themeSettings, ...updated };
    this.notify();
    writeDoc('settings', 'theme', this.data.themeSettings);
  }

  public updateThreeSettings(updated: Partial<ThreeSettings>) {
    this.data.threeSettings = { ...this.data.threeSettings, ...updated };
    this.notify();
    writeDoc('settings', 'three', this.data.threeSettings);
  }

  public updateSeoSettings(updated: Partial<SeoSettings>) {
    this.data.seoSettings = { ...this.data.seoSettings, ...updated };
    this.notify();
    writeDoc('settings', 'seo', this.data.seoSettings);
  }

  public updateSiteSettings(updated: Partial<SiteSettings>) {
    this.data.siteSettings = { ...this.data.siteSettings, ...updated };
    this.notify();
    writeDoc('settings', 'site', this.data.siteSettings);
  }

  public saveProject(project: Project) {
    const existingIndex = this.data.projects.findIndex((p) => p.id === project.id);
    const now = new Date().toISOString();
    const record: Project =
      existingIndex >= 0
        ? { ...project, updatedAt: now }
        : { ...project, createdAt: project.createdAt || now, updatedAt: now };

    if (existingIndex >= 0) {
      this.data.projects[existingIndex] = record;
    } else {
      this.data.projects.push(record);
    }
    this.notify();
    writeDoc('projects', record.id, record);
  }

  public deleteProject(id: string) {
    this.data.projects = this.data.projects.filter((p) => p.id !== id);
    this.notify();
    removeDoc('projects', id);
  }

  public reorderProjects(reordered: Project[]) {
    this.data.projects = reordered.map((p, idx) => ({ ...p, displayOrder: idx + 1 }));
    this.notify();
    if (isFirebaseConfigured && db) {
      const batch = writeBatch(db);
      this.data.projects.forEach((p) => batch.set(doc(db!, 'projects', p.id), stripUndefined(p)));
      batch.commit().catch(console.error);
    }
  }

  public saveSkill(skill: Skill) {
    const idx = this.data.skills.findIndex((s) => s.id === skill.id);
    if (idx >= 0) {
      this.data.skills[idx] = skill;
    } else {
      this.data.skills.push(skill);
    }
    this.notify();
    writeDoc('skills', skill.id, skill);
  }

  public deleteSkill(id: string) {
    this.data.skills = this.data.skills.filter((s) => s.id !== id);
    this.notify();
    removeDoc('skills', id);
  }

  public reorderSkills(reordered: Skill[]) {
    this.data.skills = reordered.map((s, idx) => ({ ...s, displayOrder: idx + 1 }));
    this.notify();
    if (isFirebaseConfigured && db) {
      const batch = writeBatch(db);
      this.data.skills.forEach((s) => batch.set(doc(db!, 'skills', s.id), stripUndefined(s)));
      batch.commit().catch(console.error);
    }
  }

  public saveExperience(exp: Experience) {
    const idx = this.data.experiences.findIndex((e) => e.id === exp.id);
    if (idx >= 0) {
      this.data.experiences[idx] = exp;
    } else {
      this.data.experiences.push(exp);
    }
    this.notify();
    writeDoc('experiences', exp.id, exp);
  }

  public deleteExperience(id: string) {
    this.data.experiences = this.data.experiences.filter((e) => e.id !== id);
    this.notify();
    removeDoc('experiences', id);
  }

  public saveEducation(edu: Education) {
    const idx = this.data.education.findIndex((e) => e.id === edu.id);
    if (idx >= 0) {
      this.data.education[idx] = edu;
    } else {
      this.data.education.push(edu);
    }
    this.notify();
    writeDoc('education', edu.id, edu);
  }

  public deleteEducation(id: string) {
    this.data.education = this.data.education.filter((e) => e.id !== id);
    this.notify();
    removeDoc('education', id);
  }

  public saveCertification(cert: Certification) {
    const idx = this.data.certifications.findIndex((c) => c.id === cert.id);
    if (idx >= 0) {
      this.data.certifications[idx] = cert;
    } else {
      this.data.certifications.push(cert);
    }
    this.notify();
    writeDoc('certifications', cert.id, cert);
  }

  public deleteCertification(id: string) {
    this.data.certifications = this.data.certifications.filter((c) => c.id !== id);
    this.notify();
    removeDoc('certifications', id);
  }

  public saveService(service: Service) {
    const idx = this.data.services.findIndex((s) => s.id === service.id);
    if (idx >= 0) {
      this.data.services[idx] = service;
    } else {
      this.data.services.push(service);
    }
    this.notify();
    writeDoc('services', service.id, service);
  }

  public deleteService(id: string) {
    this.data.services = this.data.services.filter((s) => s.id !== id);
    this.notify();
    removeDoc('services', id);
  }

  public saveSocialLink(link: SocialLink) {
    const idx = this.data.socialLinks.findIndex((s) => s.id === link.id);
    if (idx >= 0) {
      this.data.socialLinks[idx] = link;
    } else {
      this.data.socialLinks.push(link);
    }
    this.notify();
    writeDoc('socialLinks', link.id, link);
  }

  public deleteSocialLink(id: string) {
    this.data.socialLinks = this.data.socialLinks.filter((s) => s.id !== id);
    this.notify();
    removeDoc('socialLinks', id);
  }

  public updateResume(resume: Partial<Resume>) {
    this.data.resume = { ...this.data.resume, ...resume, updatedAt: new Date().toISOString() };
    this.notify();
    writeDoc('settings', 'resume', this.data.resume);
  }

  public saveBlogPost(post: BlogPost) {
    const idx = this.data.blogPosts.findIndex((b) => b.id === post.id);
    if (idx >= 0) {
      this.data.blogPosts[idx] = post;
    } else {
      this.data.blogPosts.push(post);
    }
    this.notify();
    writeDoc('blogPosts', post.id, post);
  }

  public deleteBlogPost(id: string) {
    this.data.blogPosts = this.data.blogPosts.filter((b) => b.id !== id);
    this.notify();
    removeDoc('blogPosts', id);
  }

  public addContactMessage(message: Omit<ContactMessage, 'id' | 'date' | 'status'>) {
    const newMsg: ContactMessage = {
      ...message,
      id: 'msg-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'new',
    };
    this.data.contactMessages.unshift(newMsg);
    this.notify();
    writeDoc('messages', newMsg.id, newMsg);
  }

  public updateMessageStatus(id: string, status: ContactMessage['status']) {
    const msg = this.data.contactMessages.find((m) => m.id === id);
    if (msg) {
      msg.status = status;
      this.notify();
      writeDoc('messages', id, msg);
    }
  }

  public deleteContactMessage(id: string) {
    this.data.contactMessages = this.data.contactMessages.filter((m) => m.id !== id);
    this.notify();
    removeDoc('messages', id);
  }

  public resetToDefaultData() {
    this.data = JSON.parse(JSON.stringify(initialPortfolioData));
    this.notify();
    this.syncAllToFirebase().catch(console.error);
  }

  public importData(imported: PortfolioData) {
    this.data = imported;
    this.notify();
    this.syncAllToFirebase().catch(console.error);
  }
}

export const dataService = new DataService();
