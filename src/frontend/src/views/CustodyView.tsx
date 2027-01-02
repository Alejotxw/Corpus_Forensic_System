import React, { useState } from 'react';
import type { CustodyRecord, ForensicCase, RouteId } from '../types/forensia';
import { Boton, CampoInput } from '../components/ui';

interface CustodyViewProps {
  activeCase: ForensicCase;
  custody: CustodyRecord;
  onUpdateCustody: (patch: Partial<CustodyRecord>) => void;
  onAddEvent: (title: string, detail: string, time?: string) => void;
  onNavigate: (route: RouteId) => void;
}

export function CustodyView({
  activeCase,
  custody,
  onUpdateCustody,
  onAddEvent,
  onNavigate,
}: CustodyViewProps) {
  const [showNewEvent, setShowNewEvent] = useState(false);
  const [eventTitle, setEventTitle] = useState('');
  const [eventDetail, setEventDetail] = useState('');
  const [eventTime, setEventTime] = useState('');

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventDetail.trim()) return;
    onAddEvent(eventTitle, eventDetail, eventTime);
    setEventTitle('');
    setEventDetail('');
    setEventTime('');
    setShowNewEvent(false);
  };

  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Cabecera */}
      <div className="flex flex-col gap-[12px]">
        <div className="flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            05 &nbsp;/&nbsp; TRAZABILIDAD · {activeCase.code}
          </p>
          <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
            Cadena de custodia
          </h1>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            Documenta el manejo de la evidencia desde su identificación hasta cada transferencia.
          </p>
        </div>

        <div className="flex flex-wrap gap-[10px]">
          <Boton estado="Normal" onClick={() => onNavigate('reportes')}>
            Ir a reportes &nbsp;→
          </Boton>
          <Boton estado="Secundario" onClick={() => onNavigate('integridad')}>
            Verificar integridad
          </Boton>
        </div>
      </div>

      {/* Contenido dos columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[16px] items-start">
        {/* Ficha de custodia */}
        <section className="lg:col-span-7 bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[18px]">
          <div className="flex flex-col gap-[4px]">
            <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
              Ficha de custodia · {custody.evidenceId}
            </h2>
            <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
              {custody.contextNote}
            </p>
          </div>

          <div className="bg-[#d7e2ea] h-px w-full" />

          {/* 01 · Identificación */}
          <div className="flex flex-col gap-[12px]">
            <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
              01 · Identificación
            </h3>
            <CampoInput
              id="custody-evidence"
              label="Evidencia"
              value={custody.evidenceLabel}
              onChange={(v) => onUpdateCustody({ evidenceLabel: v })}
            />
            <CampoInput
              id="custody-responsible"
              label="Responsable"
              value={custody.responsible}
              onChange={(v) => onUpdateCustody({ responsible: v })}
            />
          </div>

          <div className="bg-[#d7e2ea] h-px w-full" />

          {/* 02 · Etiquetado */}
          <div className="flex flex-col gap-[12px]">
            <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
              02 · Etiquetado
            </h3>
            <CampoInput
              id="custody-tag"
              label="Etiqueta"
              value={custody.tag}
              onChange={(v) => onUpdateCustody({ tag: v })}
            />
            <CampoInput
              id="custody-tag-dt"
              label="Fecha y hora"
              value={custody.tagDateTime}
              onChange={(v) => onUpdateCustody({ tagDateTime: v })}
            />
          </div>

          <div className="bg-[#d7e2ea] h-px w-full" />

          {/* 03 · Embalaje */}
          <div className="flex flex-col gap-[12px]">
            <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
              03 · Embalaje
            </h3>
            <CampoInput
              id="custody-container"
              label="Contenedor"
              value={custody.container}
              onChange={(v) => onUpdateCustody({ container: v })}
            />
            <CampoInput
              id="custody-seal"
              label="Sello"
              value={custody.seal}
              onChange={(v) => onUpdateCustody({ seal: v })}
            />
          </div>

          <div className="bg-[#d7e2ea] h-px w-full" />

          {/* 04 · Transferencia */}
          <div className="flex flex-col gap-[12px]">
            <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
              04 · Transferencia
            </h3>
            <CampoInput
              id="custody-delivered"
              label="Entrega"
              value={custody.deliveredBy}
              onChange={(v) => onUpdateCustody({ deliveredBy: v })}
            />
            <CampoInput
              id="custody-received"
              label="Recepción"
              value={custody.receivedBy}
              onChange={(v) => onUpdateCustody({ receivedBy: v })}
            />
            <CampoInput
              id="custody-reason"
              label="Motivo y destino"
              value={custody.reasonAndDestination}
              onChange={(v) => onUpdateCustody({ reasonAndDestination: v })}
            />
            <CampoInput
              id="custody-transfer-dt"
              label="Fecha y hora"
              value={custody.transferDateTime}
              onChange={(v) => onUpdateCustody({ transferDateTime: v })}
            />
          </div>
        </section>

        {/* Línea de tiempo */}
        <section className="lg:col-span-5 bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[4px]">
            <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
              Línea de tiempo
            </h2>
            <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
              {custody.timelineDateHeader}
            </p>
          </div>

          <div className="flex flex-col divide-y divide-[#d7e2ea]">
            {custody.timeline.map((item) => (
              <div key={item.id} className="py-[14px] first:pt-0 flex items-start gap-[12px]">
                <span className="bg-[#daf7f0] text-[#00746d] font-['Inter:Semi_Bold'] font-semibold text-[12px] leading-[18px] px-[8px] py-[4px] rounded-[8px] shrink-0">
                  {item.time}
                </span>
                <div className="flex flex-col gap-[2px] min-w-0">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
                    {item.title}
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#506477] text-[13px]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {!showNewEvent ? (
            <Boton estado="Secundario" onClick={() => setShowNewEvent(true)}>
              + Registrar evento de custodia
            </Boton>
          ) : (
            <form
              onSubmit={handleAddEvent}
              className="bg-[#f4f7fa] border border-[#d7e2ea] rounded-[12px] p-[14px] flex flex-col gap-[10px]"
            >
              <CampoInput
                id="new-event-title"
                label="Etapa o acción"
                value={eventTitle}
                onChange={setEventTitle}
                placeholder="Ej. Resguardo en bóveda"
                required
              />
              <CampoInput
                id="new-event-detail"
                label="Detalle"
                value={eventDetail}
                onChange={setEventDetail}
                placeholder="Ej. Se verificó integridad del sello S-083."
                required
              />
              <CampoInput
                id="new-event-time"
                label="Hora (opcional, HH:MM)"
                value={eventTime}
                onChange={setEventTime}
                placeholder="14:30"
              />
              <div className="flex gap-[8px]">
                <Boton type="submit" estado="Normal">
                  Añadir
                </Boton>
                <Boton estado="Secundario" onClick={() => setShowNewEvent(false)}>
                  Cancelar
                </Boton>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
