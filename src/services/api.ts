import { 
  Job, 
  JobApplication, 
  DSATopic, 
  DSAProblem, 
  AptitudeQuestion, 
  CompanyProcess, 
  UserProfile 
} from '../types';

const API_BASE = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('cf_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

// Generic request helper
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...getHeaders(),
      ...options.headers
    }
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Request failed with status ${res.status}`);
  }

  return res.json();
}

// ─── AUTH & USER APIS ───
export const authAPI = {
  login: async (credentials: { email: string; password: string }) => {
    return request<{ token: string; user: UserProfile }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
  },

  register: async (userData: Partial<UserProfile> & { password?: string }) => {
    return request<{ token: string; user: UserProfile }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  getMe: async () => {
    return request<{ user: UserProfile }>('/auth/me');
  },

  getCompanyCandidates: async () => {
    return request<UserProfile[]>('/auth/candidates');
  },

  toggleSolvedDSA: async (problemId: string) => {
    return request<{ solvedDsaIds: string[] }>('/auth/dsa/solved', {
      method: 'POST',
      body: JSON.stringify({ problemId })
    });
  },

  toggleBookmarkDSA: async (problemId: string) => {
    return request<{ bookmarkedDsaIds: string[] }>('/auth/dsa/bookmark', {
      method: 'POST',
      body: JSON.stringify({ problemId })
    });
  },

  saveDSANote: async (problemId: string, note: string) => {
    return request<{ dsaNotes: Record<string, string> }>('/auth/dsa/note', {
      method: 'POST',
      body: JSON.stringify({ problemId, note })
    });
  },

  toggleSaveJob: async (jobId: string) => {
    return request<{ savedJobIds: string[] }>('/auth/jobs/save', {
      method: 'POST',
      body: JSON.stringify({ jobId })
    });
  }
};

// ─── JOBS APIS ───
export const jobsAPI = {
  getAll: async () => {
    return request<Job[]>('/jobs');
  },

  getMine: async () => {
    return request<Job[]>('/jobs/mine');
  },

  getById: async (id: string) => {
    return request<Job>(`/jobs/${id}`);
  },

  create: async (job: Omit<Job, 'id'>) => {
    return request<Job>('/jobs', {
      method: 'POST',
      body: JSON.stringify(job)
    });
  },

  delete: async (id: string) => {
    return request<{ message: string; id: string }>(`/jobs/${id}`, {
      method: 'DELETE'
    });
  }
};

// ─── APPLICATIONS APIS ───
export const applicationsAPI = {
  getMine: async () => {
    return request<JobApplication[]>('/applications/mine');
  },

  apply: async (application: Omit<JobApplication, 'id' | 'appliedDate' | 'status'>) => {
    return request<JobApplication>('/applications', {
      method: 'POST',
      body: JSON.stringify(application)
    });
  },

  updateStatus: async (id: string, status?: JobApplication['status'], recruiterNotes?: string) => {
    return request<JobApplication>(`/applications/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, recruiterNotes })
    });
  }
};

// ─── DSA APIS ───
export const dsaAPI = {
  getTopics: async () => {
    return request<DSATopic[]>('/dsa');
  },

  getMyTopics: async () => {
    return request<DSATopic[]>('/dsa/mine');
  },

  addProblem: async (topicId: string, problem: DSAProblem) => {
    return request<DSATopic>('/dsa/problem', {
      method: 'POST',
      body: JSON.stringify({ topicId, problem })
    });
  },

  deleteProblem: async (problemId: string) => {
    return request<{ message: string; problemId: string }>(`/dsa/problem/${problemId}`, {
      method: 'DELETE'
    });
  }
};

// ─── APTITUDE APIS ───
export const aptitudeAPI = {
  getQuestions: async () => {
    return request<AptitudeQuestion[]>('/aptitude');
  },

  getMyQuestions: async () => {
    return request<AptitudeQuestion[]>('/aptitude/mine');
  },

  addQuestion: async (question: Omit<AptitudeQuestion, 'id'>) => {
    return request<AptitudeQuestion>('/aptitude', {
      method: 'POST',
      body: JSON.stringify(question)
    });
  },

  deleteQuestion: async (id: string) => {
    return request<{ message: string; id: string }>(`/aptitude/${id}`, {
      method: 'DELETE'
    });
  }
};

// ─── COMPANIES APIS ───
export const companiesAPI = {
  getCompanies: async () => {
    return request<CompanyProcess[]>('/companies');
  },

  getMyCompanies: async () => {
    return request<CompanyProcess[]>('/companies/mine');
  },

  addCompany: async (company: Omit<CompanyProcess, 'id'>) => {
    return request<CompanyProcess>('/companies', {
      method: 'POST',
      body: JSON.stringify(company)
    });
  },

  deleteCompany: async (id: string) => {
    return request<{ message: string; id: string }>(`/companies/${id}`, {
      method: 'DELETE'
    });
  }
};
