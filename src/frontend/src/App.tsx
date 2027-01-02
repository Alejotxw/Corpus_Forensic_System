import { useCallback, useEffect, useState } from 'react';
import type { RouteId, ScenarioId, WorkspaceRouteId } from './types/forensia';
import { useForensiaStore } from './state/useForensiaStore';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { LandingView } from './views/LandingView';
import { AuthView } from './views/AuthView';
import { DashboardView } from './views/DashboardView';
import { CasesView, NewCaseView } from './views/CasesView';
import { MatrixView } from './views/MatrixView';
import { ScenariosView } from './views/ScenariosView';
import { CustodyView } from './views/CustodyView';
import { IntegrityView } from './views/IntegrityView';
import { MethodologyView } from './views/MethodologyView';
import { ReportsView } from './views/ReportsView';

const VALID_ROUTES: RouteId[] = [
  'inicio',
  'login',
  'registro',
  'panel',
  'casos',
  'nuevo-caso',
  'matriz',
  'escenarios',
  'custodia',
  'integridad',
  'metodologia',
  'reportes',
];

function readRouteFromHash(): RouteId {
  if (typeof window === 'undefined') return 'inicio';
  const clean = window.location.hash.replace(/^#\/?/, '') as RouteId;
  return VALID_ROUTES.includes(clean) ? clean : 'inicio';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(readRouteFromHash);
  const {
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
  } = useForensiaStore();

  useEffect(() => {
    document.title = 'Forensia — Cuaderno digital forense';
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: RouteId) => {
    setRoute(next);
    if (typeof window !== 'undefined') {
      window.location.hash = `#/${next}`;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleSelectCaseAndOpenMatrix = useCallback(
    (caseId: string) => {
      setActiveCaseId(caseId);
      navigate('matriz');
    },
    [navigate, setActiveCaseId],
  );

  const handleInspectScenarioInMatrix = useCallback(
    (scenario: ScenarioId) => {
      setActiveScenario(scenario);
      navigate('matriz');
    },
    [navigate, setActiveScenario],
  );

  if (route === 'inicio') {
    return <LandingView onNavigate={navigate} />;
  }

  if (route === 'login' || route === 'registro') {
    return (
      <AuthView
        mode={route}
        onNavigate={navigate}
        onLogin={login}
        onRegister={register}
      />
    );
  }

  const workspaceRoute: WorkspaceRouteId = route;

  return (
    <WorkspaceLayout
      activeRoute={workspaceRoute}
      onNavigate={navigate}
      currentUserName={state.currentUser?.name}
      onResetDemo={resetDemoData}
    >
      {workspaceRoute === 'panel' && (
        <DashboardView
          activeCase={activeCase}
          casesCount={state.cases.length}
          artifacts={state.artifacts}
          activeScenario={state.activeScenario}
          activity={state.activity}
          onNavigate={navigate}
          onSelectScenario={setActiveScenario}
        />
      )}

      {workspaceRoute === 'casos' && (
        <CasesView
          cases={state.cases}
          activeCaseId={activeCase.id}
          onSelectCaseAndOpenMatrix={handleSelectCaseAndOpenMatrix}
          onNavigate={navigate}
        />
      )}

      {workspaceRoute === 'nuevo-caso' && (
        <NewCaseView
          defaultAnalyst={state.currentUser?.name ?? 'Ana Rivera'}
          onCreateCase={(input) => {
            createCase(input);
            navigate('casos');
          }}
          onCancel={() => navigate('casos')}
        />
      )}

      {workspaceRoute === 'matriz' && (
        <MatrixView
          activeCase={activeCase}
          artifacts={state.artifacts}
          activeScenario={state.activeScenario}
          onSelectScenario={setActiveScenario}
          onNavigate={navigate}
        />
      )}

      {workspaceRoute === 'escenarios' && (
        <ScenariosView
          activeCase={activeCase}
          artifacts={state.artifacts}
          activeScenario={state.activeScenario}
          onInspectScenarioInMatrix={handleInspectScenarioInMatrix}
          onNavigate={navigate}
        />
      )}

      {workspaceRoute === 'custodia' && (
        <CustodyView
          activeCase={activeCase}
          custody={state.custody}
          onUpdateCustody={updateCustody}
          onAddEvent={addCustodyEvent}
          onNavigate={navigate}
        />
      )}

      {workspaceRoute === 'integridad' && (
        <IntegrityView
          activeCase={activeCase}
          artifacts={state.artifacts}
          onLogCheck={logIntegrityCheck}
        />
      )}

      {workspaceRoute === 'metodologia' && (
        <MethodologyView
          phases={state.methodology}
          onToggleItem={toggleMethodologyItem}
          onNavigate={navigate}
        />
      )}

      {workspaceRoute === 'reportes' && (
        <ReportsView
          activeCase={activeCase}
          artifacts={state.artifacts}
          activeScenario={state.activeScenario}
          custody={state.custody}
        />
      )}
    </WorkspaceLayout>
  );
}
