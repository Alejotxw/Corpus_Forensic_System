import type {
  ActivityEntry,
  ArtifactRecord,
  ForensicCase,
  RouteId,
  ScenarioId,
} from '../types/forensia';
import { SCENARIOS } from '../data/seedData';
import { BarraProgreso, Boton } from '../components/ui';

interface DashboardViewProps {
  activeCase: ForensicCase;
  casesCount: number;
  artifacts: ArtifactRecord[];
  activeScenario: ScenarioId;
  activity: ActivityEntry[];
  onNavigate: (route: RouteId) => void;
  onSelectScenario: (scenario: ScenarioId) => void;
}

export function DashboardView({
  activeCase,
  casesCount,
  artifacts,
  activeScenario,
  activity,
  onNavigate,
  onSelectScenario,
}: DashboardViewProps) {
  const totalArtifacts = artifacts.length;
  const recoveredInActive = artifacts.filter(
    (a) => a.statusByScenario[activeScenario] !== 'Perdido',
  ).length;
  const recoveredPct = Math.round((recoveredInActive / Math.max(1, totalArtifacts)) * 100);

  const ollamaArtifacts = artifacts.filter((a) => a.platform === 'Ollama');
  const ollamaRecovered = ollamaArtifacts.filter(
    (a) => a.statusByScenario[activeScenario] !== 'Perdido',
  ).length;
  const ollamaPct = Math.round((ollamaRecovered / Math.max(1, ollamaArtifacts.length)) * 100);

  const lmArtifacts = artifacts.filter((a) => a.platform === 'LM Studio');
  const lmRecovered = lmArtifacts.filter(
    (a) => a.statusByScenario[activeScenario] !== 'Perdido',
  ).length;
  const lmPct = Math.round((lmRecovered / Math.max(1, lmArtifacts.length)) * 100);

  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Cabecera */}
      <div className="flex flex-col gap-[6px]">
        <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
          01 &nbsp;/&nbsp; VISTA GENERAL
        </p>
        <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
          Panel de laboratorio
        </h1>
        <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
          Consulta el avance de tu investigación y retoma el trabajo reciente.
        </p>
      </div>

      {/* Banner de expediente activo */}
      <section className="bg-[#0b1a2b] rounded-[20px] p-[24px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[16px]">
        <div className="flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#58e0c4] text-[11px] tracking-[1.2px] uppercase">
            EXPEDIENTE ACTIVO &nbsp;/&nbsp; EJEMPLO
          </p>
          <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[20px] text-white">
            {activeCase.code} · {activeCase.title}
          </h2>
          <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#aec3d3] text-[12px]">
            Última actualización: {activeCase.updatedAt}
          </p>
        </div>
        <Boton estado="Claro" onClick={() => onNavigate('casos')} className="w-full sm:w-auto shrink-0">
          Ver casos &nbsp;→
        </Boton>
      </section>

      {/* 3 indicadores KPI */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-[16px]">
        <div className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            INDICADOR 01
          </p>
          <p className="font-['Inter:Bold'] font-bold leading-[36px] text-[#142639] text-[28px]">
            {casesCount}
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            Casos activos
          </p>
        </div>

        <div className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            INDICADOR 02
          </p>
          <p className="font-['Inter:Bold'] font-bold leading-[36px] text-[#142639] text-[28px]">
            {21 + casesCount}
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            Evidencias registradas
          </p>
        </div>

        <div className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            INDICADOR 03
          </p>
          <p className="font-['Inter:Bold'] font-bold leading-[36px] text-[#142639] text-[28px]">
            {recoveredPct} %
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            Artefactos recuperados · {recoveredInActive} de {totalArtifacts}
          </p>
        </div>
      </section>

      {/* Dos columnas inferiores: Recuperación de artefactos + Actividad reciente */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[16px] items-start">
        <div className="lg:col-span-7 bg-white border border-[#d7e2ea] rounded-[16px] p-[24px] flex flex-col gap-[20px]">
          <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
            Recuperación de artefactos
          </h2>

          {/* Por plataforma */}
          <div className="flex flex-col gap-[12px]">
            <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
              Por plataforma · caso {activeCase.code} · ejemplo
            </p>

            <div className="flex flex-col gap-[6px]">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-['Inter:Medium'] font-medium text-[#142639]">
                  Ollama · {ollamaRecovered} de {ollamaArtifacts.length}
                </span>
                <span className="font-['Inter:Semi_Bold'] font-semibold text-[#00746d]">
                  {ollamaPct} %
                </span>
              </div>
              <BarraProgreso percent={ollamaPct} />
            </div>

            <div className="flex flex-col gap-[6px]">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-['Inter:Medium'] font-medium text-[#142639]">
                  LM Studio · {lmRecovered} de {lmArtifacts.length}
                </span>
                <span className="font-['Inter:Semi_Bold'] font-semibold text-[#00746d]">
                  {lmPct} %
                </span>
              </div>
              <BarraProgreso percent={lmPct} />
            </div>
          </div>

          <div className="bg-[#d7e2ea] h-px w-full" />

          {/* Por escenario */}
          <div className="flex flex-col gap-[12px]">
            <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
              Por escenario · sobre {totalArtifacts} artefactos
            </p>

            {SCENARIOS.map((sc) => {
              const count = artifacts.filter((a) => a.statusByScenario[sc.id] !== 'Perdido').length;
              const pct = Math.round((count / Math.max(1, totalArtifacts)) * 100);
              const isSelected = sc.id === activeScenario;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onSelectScenario(sc.id)}
                  className={`flex flex-col gap-[6px] w-full text-left rounded-[8px] p-[4px] -m-[4px] transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#f4f7fa]' : 'hover:bg-[#f4f7fa]/70'
                  }`}
                >
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-['Inter:Medium'] font-medium text-[#142639]">
                      {sc.codeLabel}
                    </span>
                    <span className="font-['Inter:Semi_Bold'] font-semibold text-[#00746d]">
                      {pct} %
                    </span>
                  </div>
                  <BarraProgreso percent={pct} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Actividad reciente */}
        <div className="lg:col-span-5 bg-white border border-[#d7e2ea] rounded-[16px] p-[24px] flex flex-col gap-[16px]">
          <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
            Actividad reciente
          </h2>

          <div className="flex flex-col divide-y divide-[#d7e2ea]">
            {activity.slice(0, 5).map((entry) => (
              <div key={entry.id} className="py-[14px] first:pt-0 flex flex-col gap-[4px]">
                <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
                  {entry.timestamp}
                </p>
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[24px] text-[#142639] text-[17px]">
                  {entry.title}
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
                  {entry.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-[4px]">
            <Boton
              estado="Secundario"
              onClick={() => onNavigate('custodia')}
              className="w-full sm:w-auto"
            >
              Ir a cadena de custodia
            </Boton>
          </div>
        </div>
      </section>
    </div>
  );
}
