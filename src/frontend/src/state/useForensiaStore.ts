import { useCallback, useEffect, useState } from 'react';
import { INITIAL_STATE } from '../data/seedData';
import type {
  CasePlatform,
  CaseStatus,
  CustodyRecord,
  ForensicCase,
  ForensiaState,
  ScenarioId,
} from '../types/forensia';

const STORAGE_KEY = 'forensia_cuaderno_state_v1';

function loadInitialState(): ForensiaState {
  if (typeof window === 'undefined') return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<ForensiaState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      cases: parsed.cases?.length ? parsed.cases : INITIAL_STATE.cases,
      artifacts: parsed.artifacts?.length ? parsed.artifacts : INITIAL_STATE.artifacts,
      methodology: parsed.methodology?.length ? parsed.methodology : INITIAL_STATE.methodology,
      activity: parsed.activity?.length ? parsed.activity : INITIAL_STATE.activity,
      users: parsed.users?.length ? parsed.users : INITIAL_STATE.users,
      custody: parsed.custody ?? INITIAL_STATE.custody,
    };
  } catch {
    return INITIAL_STATE;
  }
}

function formatCurrentTimestamp(): { short: string; full: string } {
  const now = new Date();
  const months = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  const monthsLower = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  return {
    short: `${day} ${months[now.getMonth()]} · ${hours}:${mins}`,
    full: `${day} ${monthsLower[now.getMonth()]} ${now.getFullYear()}, ${hours}:${mins} · UTC−05:00`,
  };
}

export function useForensiaStore() {
  const [state, setState] = useState<ForensiaState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [state]);

  const login = useCallback((email: string, password: string): { ok: boolean; error?: string } => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return { ok: false, error: 'email' };
    }
    if (!password || password.length < 4) {
      return { ok: false, error: 'password' };
    }

    let matchedName = 'Ana Rivera';
    setState((prev) => {
      const existing = prev.users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (existing) {
        matchedName = existing.name;
      }
      return {
        ...prev,
        currentUser: {
          name: matchedName,
          email: normalizedEmail,
        },
      };
    });

    return { ok: true };
  }, []);

  const register = useCallback(
    (name: string, email: string, password: string, confirmPassword: string): { ok: boolean; message?: string } => {
      if (!name.trim()) {
        return { ok: false, message: 'Ingresa el nombre del perito.' };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return { ok: false, message: 'Ingresa un correo electrónico válido.' };
      }
      if (password.length < 12) {
        return { ok: false, message: 'La contraseña debe tener al menos 12 caracteres.' };
      }
      if (password !== confirmPassword) {
        return { ok: false, message: 'Las dos contraseñas deben coincidir.' };
      }

      const cleanEmail = email.trim().toLowerCase();
      const cleanName = name.trim();
      setState((prev) => {
        const filtered = prev.users.filter((u) => u.email.toLowerCase() !== cleanEmail);
        return {
          ...prev,
          users: [...filtered, { name: cleanName, email: cleanEmail, password }],
          currentUser: { name: cleanName, email: cleanEmail },
        };
      });
      return { ok: true };
    },
    [],
  );

  const setActiveCaseId = useCallback((caseId: string) => {
    setState((prev) => ({ ...prev, activeCaseId: caseId }));
  }, []);

  const setActiveScenario = useCallback((scenario: ScenarioId) => {
    setState((prev) => ({ ...prev, activeScenario: scenario }));
  }, []);

  const createCase = useCallback(
    (input: {
      code: string;
      title?: string;
      analyst: string;
      workstation: string;
      os: string;
      platform: CasePlatform;
      date: string;
      status: CaseStatus;
    }): ForensicCase => {
      const ts = formatCurrentTimestamp();
      const newCase: ForensicCase = {
        id: `case-${Date.now()}`,
        code: input.code.trim(),
        title: input.title?.trim() || 'Expediente de laboratorio',
        analyst: input.analyst.trim(),
        workstation: input.workstation.trim(),
        os: input.os,
        platform: input.platform,
        date: input.date.trim(),
        updatedAt: ts.full,
        status: input.status,
      };

      setState((prev) => ({
        ...prev,
        cases: [newCase, ...prev.cases],
        activeCaseId: newCase.id,
        activity: [
          {
            id: `act-${Date.now()}`,
            timestamp: ts.short,
            title: `Caso ${newCase.code} registrado`,
            detail: `${newCase.analyst} · ${newCase.platform}`,
          },
          ...prev.activity,
        ],
      }));

      return newCase;
    },
    [],
  );

  const updateCustody = useCallback((patch: Partial<CustodyRecord>) => {
    setState((prev) => ({
      ...prev,
      custody: {
        ...prev.custody,
        ...patch,
      },
    }));
  }, []);

  const addCustodyEvent = useCallback((title: string, detail: string, time?: string) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const eventTime = time?.trim() || `${hh}:${mm}`;
    const ts = formatCurrentTimestamp();

    setState((prev) => ({
      ...prev,
      custody: {
        ...prev.custody,
        timeline: [
          ...prev.custody.timeline,
          {
            id: `ct-${Date.now()}`,
            time: eventTime,
            title: title.trim(),
            detail: detail.trim(),
          },
        ],
      },
      activity: [
        {
          id: `act-${Date.now()}`,
          timestamp: ts.short,
          title: `${title.trim()} · ${prev.custody.evidenceId}`,
          detail: detail.trim(),
        },
        ...prev.activity,
      ],
    }));
  }, []);

  const toggleMethodologyItem = useCallback((phaseId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      methodology: prev.methodology.map((phase) =>
        phase.id !== phaseId
          ? phase
          : {
              ...phase,
              items: phase.items.map((item) =>
                item.id === itemId ? { ...item, done: !item.done } : item,
              ),
            },
      ),
    }));
  }, []);

  const logIntegrityCheck = useCallback((artifactId: string, matched: boolean, fileName: string) => {
    const ts = formatCurrentTimestamp();
    setState((prev) => ({
      ...prev,
      activity: [
        {
          id: `act-${Date.now()}`,
          timestamp: ts.short,
          title: matched ? `Integridad verificada · ${artifactId}` : `Diferencia de hash · ${artifactId}`,
          detail: `${fileName} · SHA-256`,
        },
        ...prev.activity,
      ],
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    setState(INITIAL_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const activeCase =
    state.cases.find((c) => c.id === state.activeCaseId) ?? state.cases[0] ?? INITIAL_STATE.cases[0];

  return {
    state,
    activeCase,
    login,
    register,
    setActiveCaseId,
    setActiveScenario,
    createCase,
    updateCustody,
    addCustodyEvent,
    toggleMethodologyItem,
    logIntegrityCheck,
    resetDemoData,
  };
}
