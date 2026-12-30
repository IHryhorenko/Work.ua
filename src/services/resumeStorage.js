// Анкети кандидата зберігаються в localStorage.
// Щоб перейти на інше сховище, достатньо замінити loadResumes і saveResumes.

const keyFor = (owner) => `jj-resumes:${owner}`;

export function createResume() {
  return {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    publishedAt: new Date().toISOString(),
    position: '',
    extraPositions: [],
    employment: [],
    workFormat: [],
    salary: '',
    currency: '₴',
    city: '',
    middleName: '',
    gender: '',
    photo: '',
    contactEmail: '',
    extraPhones: [],
    telegram: '',
    viber: '',
    skype: '',
    link: '',
    contactsHidden: true,
    hasExperience: false,
    experience: [],
    education: [],
    skillsHtml: '',
    languages: [],
    courses: [],
    aboutTitle: '',
    aboutHtml: '',
  };
}

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');

export function loadResumes(owner) {
  try {
    const data = JSON.parse(localStorage.getItem(keyFor(owner)));
    if (!Array.isArray(data)) return [];
    return data.map((item) => ({
      ...createResume(),
      ...item,
      // анкети з попередньої версії
      employment: [item.employment || []].flat(),
      experience: (item.experience || []).map((job) => ({
        ...job,
        company: job.company ?? job.title ?? '',
        html: job.html ?? escapeHtml(job.description ?? ''),
      })),
      education: (item.education || []).map((school) => ({
        ...school,
        institution: school.institution ?? school.title ?? '',
        faculty: school.faculty ?? school.description ?? '',
      })),
      languages: (item.languages || []).map((language) => ({
        ...language,
        level: language.level ?? language.description ?? '',
      })),
    }));
  } catch {
    return [];
  }
}

export function saveResumes(owner, resumes) {
  try {
    localStorage.setItem(keyFor(owner), JSON.stringify(resumes));
    return true;
  } catch {
    return false;
  }
}

// Відсоток заповнення анкети
export function getCompletion(resume, profile) {
  const checks = [
    profile.firstName && profile.lastName,
    profile.dateOfBirth,
    resume.city,
    profile.phone,
    resume.position,
    resume.employment.length,
    resume.salary,
    !resume.hasExperience || resume.experience.length,
    resume.education.length,
    resume.skillsHtml,
    resume.languages.length,
    resume.courses.length,
    profile.about,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}
