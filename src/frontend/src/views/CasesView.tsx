import React, { useMemo, useState } from 'react';
import type { CasePlatform, CaseStatus, ForensicCase, RouteId } from '../types/forensia';
import { Boton, CampoInput, CampoSelect, Etiqueta, type EtiquetaEstado } from '../components/ui';

function statusBadgeVariant(status: CaseStatus): EtiquetaEstado {
  switch (status) {
    case 'En análisis':
      return 'Éxito';
    case 'Preservación':
      return 'Advertencia';
    case 'Reportado':
      return 'Éxito';
    default:
      return 'Normal';
  }
}

interface CasesListViewProps {
  cases: ForensicCase[];
  activeCaseId: string;
  onSelectCaseAndOpenMatrix: (caseId: string) => void;
  onNavigate: (route: RouteId) => void;
}

export function CasesView({
  cases,
  activeCaseId,
  onSelectCaseAndOpenMatrix,
  onNavigate,
}: CasesListViewProps) {
  const [query, setQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('Todas');
  const [statusFilter, setStatusFilter] = useState('Todos');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter((c) => {
      const matchesQuery =
        !q ||
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.analyst.toLowerCase().includes(q) ||
        c.workstation.toLowerCase().includes(q) ||
        c.os.toLowerCase().includes(q);

      const matchesPlatform =
        platformFilter === 'Todas' ||
        c.platform === platformFilter ||
        c.platform.includes(platformFilter);

      const matchesStatus = statusFilter === 'Todos' || c.status === statusFilter;

      return matchesQuery && matchesPlatform && matchesStatus;
    });
  }, [cases, query, platformFilter, statusFilter]);

  const hasFilters = query.trim() !== '' || platformFilter !== 'Todas' || statusFilter !== 'Todos';

  const clearFilters = () => {
    setQuery('');
    setPlatformFilter('Todas');
    setStatusFilter('Todos');
  };

  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
        <div className="flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            02 &nbsp;/&nbsp; EXPEDIENTES
          </p>
          <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
            Casos
          </h1>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            Busca y administra los expedientes registrados en el laboratorio.
          </p>
        </div>

        <Boton
          estado="Normal"
          onClick={() => onNavigate('nuevo-caso')}
          className="w-full sm:w-auto shrink-0"
        >
          + Nuevo caso
        </Boton>
      </div>

      {/* Tarjeta de filtros */}
      <section className="bg-white border border-[#d7e2ea] rounded-[16px] p-[16px] sm:p-[20px] flex flex-col gap-[12px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px]">
          <CampoInput
            id="search-cases"
            label="Buscar casos"
            value={query}
            onChange={setQuery}
            placeholder="Código, perito o equipo"
          />
          <CampoSelect
            id="filter-platform"
            label="Plataforma"
            value={platformFilter}
            onChange={setPlatformFilter}
            options={['Todas', 'Ollama', 'LM Studio', 'Ollama + LM Studio']}
          />
          <CampoSelect
            id="filter-status"
            label="Estado"
            value={statusFilter}
            onChange={setStatusFilter}
            options={['Todos', 'Identificación', 'Preservación', 'En análisis', 'Reportado']}
          />
        </div>

        <div className="flex flex-wrap gap-[8px]">
          {hasFilters ? (
            <Boton estado="Secundario" onClick={clearFilters} className="w-full sm:w-auto">
              Limpiar búsqueda
            </Boton>
          ) : (
            <Boton
              estado="Secundario"
              onClick={() => setQuery('F-999')}
              className="w-full sm:w-auto"
            >
              Simular búsqueda sin resultados
            </Boton>
          )}
        </div>
      </section>

      {/* Lista de casos o estado vacío (3:99) */}
      <section className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[16px]">
        {filtered.length === 0 ? (
          <div className="flex flex-col gap-[16px] items-start">
            <div className="border border-[#d7e2ea] rounded-[12px] p-[20px] w-full flex flex-col gap-[6px]">
              <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[15px]">
                No se encontraron casos
              </h2>
              <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
                No hay coincidencias para {query.trim() || 'los filtros actuales'}. Cambia los
                filtros o registra un caso nuevo.
              </p>
            </div>
            <Boton estado="Secundario" onClick={clearFilters}>
              Mostrar todos los casos
            </Boton>
          </div>
        ) : (
          <>
            <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
              Casos de ejemplo
            </h2>

            <div className="flex flex-col divide-y divide-[#d7e2ea]">
              {filtered.map((item) => {
                const isCurrent = item.id === activeCaseId;
                return (
                  <div
                    key={item.id}
                    className="py-[16px] first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-[14px]"
                  >
                    <div className="flex flex-col gap-[2px] md:w-[40%]">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[15px]">
                        {item.code} · {item.title}
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#506477] text-[13px]">
                        {item.analyst} / {item.workstation} · {item.os}
                      </p>
                    </div>

                    <div className="flex flex-col gap-[2px] md:w-[25%]">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[14px]">
                        {item.platform}
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#506477] text-[13px]">
                        {item.date}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center md:justify-end gap-[10px] md:w-[35%]">
                      <Etiqueta estado={statusBadgeVariant(item.status)}>{item.status}</Etiqueta>
                      <Boton
                        estado="Secundario"
                        onClick={() => onSelectCaseAndOpenMatrix(item.id)}
                        className={isCurrent ? 'w-full sm:w-auto' : 'w-full sm:w-auto'}
                      >
                        Abrir matriz &nbsp;→
                      </Boton>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

interface NewCaseViewProps {
  defaultAnalyst: string;
  onCreateCase: (input: {
    code: string;
    title?: string;
    analyst: string;
    workstation: string;
    os: string;
    platform: CasePlatform;
    date: string;
    status: CaseStatus;
  }) => void;
  onCancel: () => void;
}

export function NewCaseView({ defaultAnalyst, onCreateCase, onCancel }: NewCaseViewProps) {
  const [code, setCode] = useState('F-025');
  const [title, setTitle] = useState('Revisión de entorno local');
  const [analyst, setAnalyst] = useState(defaultAnalyst || 'Ana Rivera');
  const [workstation, setWorkstation] = useState('LAB-03');
  const [os, setOs] = useState('Windows 11');
  const [platform, setPlatform] = useState<CasePlatform>('Ollama');
  const [date, setDate] = useState('19/11/2026');
  const [status, setStatus] = useState<CaseStatus>('Identificación');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !analyst.trim() || !workstation.trim() || !date.trim()) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    setError(null);
    onCreateCase({
      code,
      title,
      analyst,
      workstation,
      os,
      platform,
      date,
      status,
    });
  };

  return (
    <div className="flex flex-col gap-[24px] w-full">
      <div className="flex flex-col gap-[6px]">
        <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
          02 &nbsp;/&nbsp; EXPEDIENTES
        </p>
        <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
          Nuevo caso
        </h1>
        <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
          Registra los datos de identificación del entorno de laboratorio.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[16px]"
        noValidate
      >
        <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
          Identificación del caso
        </h2>

        {error && (
          <div
            role="alert"
            className="bg-[#fdecf0] border border-[#a32841] rounded-[12px] p-[14px] text-[#a32841] text-[13px] font-['Inter:Medium']"
          >
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
          <CampoInput
            id="new-case-code"
            label="Código"
            value={code}
            onChange={setCode}
            placeholder="F-025 · ejemplo"
            required
          />
          <CampoInput
            id="new-case-analyst"
            label="Perito"
            value={analyst}
            onChange={setAnalyst}
            placeholder="Ana Rivera · ejemplo"
            required
          />
          <CampoInput
            id="new-case-workstation"
            label="Equipo"
            value={workstation}
            onChange={setWorkstation}
            placeholder="LAB-03 · ejemplo"
            required
          />
          <CampoSelect
            id="new-case-os"
            label="Sistema operativo"
            value={os}
            onChange={setOs}
            options={['Windows 11', 'Ubuntu 24.04', 'macOS 15', 'Debian 12']}
          />
          <CampoSelect
            id="new-case-platform"
            label="Plataforma"
            value={platform}
            onChange={(v) => setPlatform(v as CasePlatform)}
            options={['Ollama', 'LM Studio', 'Ollama + LM Studio']}
          />
          <CampoInput
            id="new-case-date"
            label="Fecha"
            value={date}
            onChange={setDate}
            placeholder="19/11/2026"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
          <CampoSelect
            id="new-case-status"
            label="Estado"
            value={status}
            onChange={(v) => setStatus(v as CaseStatus)}
            options={['Identificación', 'Preservación', 'En análisis', 'Reportado']}
          />
          <CampoInput
            id="new-case-title"
            label="Descripción breve del expediente"
            value={title}
            onChange={setTitle}
            placeholder="Revisión de asistentes locales"
          />
        </div>

        <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
          Todos los campos son obligatorios. Los datos del formulario son ficticios.
        </p>

        <div className="flex flex-wrap gap-[10px] pt-[4px]">
          <Boton type="submit" estado="Normal">
            Guardar caso &nbsp;→
          </Boton>
          <Boton estado="Secundario" onClick={onCancel}>
            Cancelar
          </Boton>
        </div>
      </form>
    </div>
  );
}
