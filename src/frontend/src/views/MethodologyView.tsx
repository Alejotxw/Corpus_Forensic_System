import type { MethodologyPhase, RouteId } from '../types/forensia';
import { Boton } from '../components/ui';

interface MethodologyViewProps {
  phases: MethodologyPhase[];
  onToggleItem: (phaseId: string, itemId: string) => void;
  onNavigate: (route: RouteId) => void;
}

export function MethodologyView({ phases, onToggleItem, onNavigate }: MethodologyViewProps) {
  const topPhases = phases.slice(0, 3);
  const bottomPhases = phases.slice(3, 5);

  const renderPhaseCard = (phase: MethodologyPhase) => (
    <article
      key={phase.id}
      className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[12px]"
    >
      <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
        {phase.code}
      </p>
      <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
        {phase.title}
      </h2>
      <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
        {phase.description}
      </p>

      <ul className="flex flex-col gap-[10px] pt-[4px]">
        {phase.items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onToggleItem(phase.id, item.id)}
              aria-pressed={item.done}
              className="flex items-start gap-[8px] text-left w-full rounded-[8px] p-[4px] -m-[4px] hover:bg-[#f4f7fa] transition-colors cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`font-['Inter:Bold'] font-bold text-[13px] leading-[20px] shrink-0 w-[16px] ${
                  item.done ? 'text-[#00746d]' : 'text-[#506477]'
                }`}
              >
                {item.done ? '✓' : '□'}
              </span>
              <span className="font-['Inter:Medium'] font-medium leading-[20px] text-[#142639] text-[13px]">
                <span className={item.done ? 'text-[#00746d]' : 'text-[#506477]'}>
                  {item.done ? 'Hecho' : 'Pendiente'} ·{' '}
                </span>
                {item.text}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </article>
  );

  return (
    <div className="flex flex-col gap-[24px] w-full">
      <div className="flex flex-col gap-[6px]">
        <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
          07 &nbsp;/&nbsp; PROTOCOLO DE TRABAJO
        </p>
        <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
          Metodología
        </h1>
        <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
          Lista de verificación por fase para documentar un análisis de IA generativa local.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px]">
        {topPhases.map(renderPhaseCard)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px]">
        {bottomPhases.map(renderPhaseCard)}
      </div>

      <div>
        <Boton estado="Secundario" onClick={() => onNavigate('panel')}>
          Volver al panel &nbsp;→
        </Boton>
      </div>
    </div>
  );
}
