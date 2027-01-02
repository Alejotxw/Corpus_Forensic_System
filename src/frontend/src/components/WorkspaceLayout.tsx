import React, { useState } from 'react';
import type { RouteId, WorkspaceRouteId } from '../types/forensia';
import { ForensiaLogo, IMG_MENU } from './ui';

const assetPathPrefix = '/assets';

interface NavItem {
  id: WorkspaceRouteId;
  label: string;
  iconInactive: string;
  iconActive: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'panel',
    label: 'Panel',
    iconInactive: `${assetPathPrefix}/8e071711122c1d7a.svg`,
    iconActive: `${assetPathPrefix}/b72257a92cf3999b.svg`,
  },
  {
    id: 'casos',
    label: 'Casos',
    iconInactive: `${assetPathPrefix}/9629116c81c56ab2.svg`,
    iconActive: `${assetPathPrefix}/7d8117d62033831a.svg`,
  },
  {
    id: 'matriz',
    label: 'Matriz de artefactos',
    iconInactive: `${assetPathPrefix}/451e9f3374199afa.svg`,
    iconActive: `${assetPathPrefix}/95c4a9934b5143de.svg`,
  },
  {
    id: 'escenarios',
    label: 'Escenarios',
    iconInactive: `${assetPathPrefix}/f5d7adfac82a5e2c.svg`,
    iconActive: `${assetPathPrefix}/96552da5fb65ee9c.svg`,
  },
  {
    id: 'custodia',
    label: 'Cadena de custodia',
    iconInactive: `${assetPathPrefix}/dfedac8098def261.svg`,
    iconActive: `${assetPathPrefix}/43e75e164108b794.svg`,
  },
  {
    id: 'integridad',
    label: 'Verificador de integridad',
    iconInactive: `${assetPathPrefix}/2364dbda2c5c4f9d.svg`,
    iconActive: `${assetPathPrefix}/7ccb1591b6b206a9.svg`,
  },
  {
    id: 'metodologia',
    label: 'Metodología',
    iconInactive: `${assetPathPrefix}/a6a21a64a0575096.svg`,
    iconActive: `${assetPathPrefix}/94772baee538007c.svg`,
  },
  {
    id: 'reportes',
    label: 'Reportes',
    iconInactive: `${assetPathPrefix}/c254eccd2ad348b1.svg`,
    iconActive: `${assetPathPrefix}/79a83d8021544b86.svg`,
  },
];

export function WorkspaceLayout({
  activeRoute,
  onNavigate,
  currentUserName,
  onResetDemo,
  children,
}: {
  activeRoute: WorkspaceRouteId;
  onNavigate: (route: RouteId) => void;
  currentUserName?: string;
  onResetDemo: () => void;
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const effectiveNavId: WorkspaceRouteId = activeRoute === 'nuevo-caso' ? 'casos' : activeRoute;

  const handleNav = (route: RouteId) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="bg-[#f4f7fa] min-h-dvh flex flex-col w-full">
      {/* Barra superior */}
      <header className="bg-white border-b border-[#d7e2ea] sticky top-0 z-30 no-print">
        <div className="flex items-center justify-between px-[16px] lg:px-[32px] py-[14px] w-full">
          <ForensiaLogo onClick={() => handleNav('inicio')} />

          {/* Contexto desktop */}
          <div className="hidden md:flex items-center gap-[16px]">
            <span className="font-['Inter:Bold'] font-bold leading-[16px] text-[#506477] text-[11px] tracking-[1.2px] uppercase whitespace-nowrap">
              LABORATORIO LOCAL
            </span>
            <button
              type="button"
              onClick={onResetDemo}
              title="Restablecer datos de ejemplo"
              className="bg-[#daf7f0] hover:bg-[#c8f1e7] transition-colors flex items-center min-h-[40px] px-[16px] py-[8px] rounded-[8px] cursor-pointer"
            >
              <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#00746d] text-[14px] whitespace-nowrap">
                Datos de ejemplo
              </span>
            </button>
          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú del espacio de trabajo"
            className="md:hidden inline-flex items-center gap-[8px] min-h-[40px] px-[12px] py-[8px] rounded-[8px] bg-white hover:bg-[#f4f7fa] cursor-pointer"
          >
            <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
              Menú
            </span>
            <img alt="" src={IMG_MENU} width={18} height={18} className="block size-[18px]" />
          </button>
        </div>
      </header>

      {/* Cuerpo con barra lateral */}
      <div className="flex flex-1 w-full">
        <aside className="hidden md:flex flex-col justify-between w-[252px] shrink-0 bg-white border-r border-[#d7e2ea] p-[16px] min-h-[calc(100dvh-69px)] no-print">
          <nav aria-label="Espacio de trabajo" className="flex flex-col gap-[4px]">
            <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#506477] text-[11px] tracking-[1.2px] px-[8px] py-[8px] uppercase">
              ESPACIO DE TRABAJO
            </p>
            {NAV_ITEMS.map((item) => {
              const isActive = effectiveNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-[10px] min-h-[42px] px-[10px] py-[8px] rounded-[8px] w-full text-left cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#daf7f0] text-[#00746d]'
                      : 'text-[#506477] hover:bg-[#f4f7fa] hover:text-[#142639]'
                  }`}
                >
                  <img
                    alt=""
                    src={isActive ? item.iconActive : item.iconInactive}
                    width={18}
                    height={18}
                    className="block size-[18px] shrink-0"
                  />
                  <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[14px] truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}

            <div className="bg-[#d7e2ea] h-px my-[12px] w-full" />

            <div className="px-[8px] flex flex-col gap-[4px]">
              <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
                ENTORNO DE EJEMPLO
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
                Documentación local
              </p>
              {currentUserName && (
                <p className="font-['Inter:Regular'] font-normal leading-[18px] text-[#506477] text-[12px] mt-[4px]">
                  Perito: <span className="text-[#142639] font-medium">{currentUserName}</span>
                </p>
              )}
            </div>
          </nav>

          <div className="pt-[16px]">
            <button
              type="button"
              onClick={() => handleNav('inicio')}
              className="w-full text-left px-[10px] py-[8px] rounded-[8px] text-[#506477] hover:bg-[#f4f7fa] hover:text-[#142639] font-['Inter:Medium'] font-medium text-[12px] cursor-pointer transition-colors"
            >
              ← Volver al inicio
            </button>
          </div>
        </aside>

        {/* Contenido principal */}
        <main className="flex-1 min-w-0 px-[16px] sm:px-[24px] lg:px-[36px] py-[24px] lg:py-[32px]">
          <div className="max-w-[1120px] mx-auto w-full">{children}</div>
        </main>
      </div>

      {/* Menú desplegable / Móvil (3:163) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-[#0b1a2b]/40 p-[16px] flex items-start justify-center overflow-y-auto no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Menú del espacio de trabajo"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="bg-white flex flex-col gap-[8px] items-start p-[16px] rounded-[16px] w-full max-w-[420px] shadow-xl border border-[#d7e2ea]">
            <div className="flex items-center justify-between w-full">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
                Espacio de trabajo
              </p>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#f4f7fa] hover:bg-[#e8f0fa] flex items-center min-h-[40px] px-[16px] py-[8px] rounded-[8px] cursor-pointer"
              >
                <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
                  Cerrar ×
                </span>
              </button>
            </div>

            <div className="bg-[#d7e2ea] h-px w-full" />

            {NAV_ITEMS.map((item) => {
              const isActive = effectiveNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex gap-[8px] items-center min-h-[42px] p-[8px] rounded-[8px] w-full text-left cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#daf7f0] text-[#00746d]'
                      : 'text-[#506477] hover:bg-[#f4f7fa] hover:text-[#142639]'
                  }`}
                >
                  <img
                    alt=""
                    src={isActive ? item.iconActive : item.iconInactive}
                    width={18}
                    height={18}
                    className="block size-[18px] shrink-0"
                  />
                  <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[14px]">
                    {item.label}
                  </span>
                </button>
              );
            })}

            <div className="flex flex-wrap gap-[8px] pt-[4px] w-full">
              <button
                type="button"
                onClick={() => handleNav('inicio')}
                className="bg-[#f4f7fa] hover:bg-[#e8f0fa] flex items-center min-h-[40px] px-[16px] py-[8px] rounded-[8px] cursor-pointer"
              >
                <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
                  Volver al inicio
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDemo();
                  setMobileMenuOpen(false);
                }}
                className="bg-[#daf7f0] hover:bg-[#c8f1e7] flex items-center min-h-[40px] px-[16px] py-[8px] rounded-[8px] cursor-pointer"
              >
                <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#00746d] text-[14px]">
                  Restablecer ejemplo
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
