import type {
  ArtifactRecord,
  ArtifactStatus,
  ForensicCase,
  RouteId,
  ScenarioId,
} from '../types/forensia';
import { SCENARIOS } from '../data/seedData';
import { Boton, Etiqueta, type EtiquetaEstado } from '../components/ui';

function scenarioBadge(status: ArtifactStatus): EtiquetaEstado {
  switch (status) {
    case 'Persistente':
      return 'Éxito';
    case 'Recuperable':
      return 'Advertencia';
    default:
      return 'Error';
  }
}

interface ScenariosViewProps {
  activeCase: ForensicCase;
  artifacts: ArtifactRecord[];
  activeScenario: ScenarioId;
  onInspectScenarioInMatrix: (scenario: ScenarioId) => void;
  onNavigate: (route: RouteId) => void;
}

export function ScenariosView({
  activeCase,
  artifacts,
  activeScenario,
  onInspectScenarioInMatrix,
  onNavigate,
}: ScenariosViewProps) {
  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
        <div className="flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            04 &nbsp;/&nbsp; COMPARACIÓN · {activeCase.code}
          </p>
          <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
            Escenarios
          </h1>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            Compara la persistencia de artefactos en cinco situaciones de laboratorio.
          </p>
        </div>

        <Boton
          estado="Normal"
          onClick={() => onNavigate('custodia')}
          className="w-full sm:w-auto shrink-0"
        >
          Abrir custodia &nbsp;→
        </Boton>
      </div>

      {/* Tarjeta de interpretación */}
      <section className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[16px]">
        <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[15px]">
          Interpretación
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
          <div className="flex flex-col items-start gap-[8px]">
            <Etiqueta estado="Éxito">Persistente</Etiqueta>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#506477] text-[13px]">
              Permanece disponible.
            </p>
          </div>
          <div className="flex flex-col items-start gap-[8px]">
            <Etiqueta estado="Advertencia">Recuperable</Etiqueta>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#506477] text-[13px]">
              Se obtuvo en la revisión de laboratorio.
            </p>
          </div>
          <div className="flex flex-col items-start gap-[8px]">
            <Etiqueta estado="Error">Perdido</Etiqueta>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#506477] text-[13px]">
              No se obtuvo en el escenario.
            </p>
          </div>
        </div>
      </section>

      {/* Resultados de ejemplo */}
      <section className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[16px]">
        <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
          Resultados de ejemplo
        </h2>

        <div className="flex flex-col divide-y divide-[#d7e2ea]">
          {SCENARIOS.map((sc) => {
            const recovered = artifacts.filter((a) => a.statusByScenario[sc.id] !== 'Perdido').length;
            const isCurrent = sc.id === activeScenario;
            return (
              <div
                key={sc.id}
                onClick={() => onInspectScenarioInMatrix(sc.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectScenarioInMatrix(sc.id);
                  }
                }}
                className={`py-[16px] first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-[12px] cursor-pointer rounded-[10px] px-[8px] -mx-[8px] transition-colors ${
                  isCurrent ? 'bg-[#f4f7fa]/80' : 'hover:bg-[#f4f7fa]/60'
                }`}
              >
                <div className="flex flex-col gap-[4px] md:w-[48%]">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[15px]">
                    {sc.codeLabel}
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#506477] text-[13px]">
                    {sc.description}
                  </p>
                </div>

                <div className="flex flex-col gap-[2px] md:w-[32%]">
                  <p className="font-['Inter:Medium'] font-medium leading-[20px] text-[#00746d] text-[13px]">
                    {recovered} de {artifacts.length} artefactos recuperados
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#506477] text-[13px]">
                    Muestra: {sc.sampleId}
                  </p>
                </div>

                <div className="flex items-center md:justify-end md:w-[20%]">
                  <Etiqueta estado={scenarioBadge(sc.status)}>{sc.status}</Etiqueta>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
