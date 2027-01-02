import React, { useState } from 'react';
import type { RouteId } from '../types/forensia';
import { Boton, CampoInput, ForensiaLogo } from '../components/ui';

interface AuthViewProps {
  mode: 'login' | 'registro';
  onNavigate: (route: RouteId) => void;
  onLogin: (email: string, password: string) => { ok: boolean; error?: string };
  onRegister: (
    name: string,
    email: string,
    password: string,
    confirmPassword: string,
  ) => { ok: boolean; message?: string };
}

export function AuthView({ mode, onNavigate, onLogin, onRegister }: AuthViewProps) {
  const [email, setEmail] = useState('perito@ejemplo.test');
  const [password, setPassword] = useState('forensia-demo-2026');
  const [confirmPassword, setConfirmPassword] = useState('forensia-demo-2026');
  const [name, setName] = useState('Ana Rivera · ejemplo');

  const [showErrorExample, setShowErrorExample] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [registerFeedback, setRegisterFeedback] = useState<string | undefined>();

  const isLogin = mode === 'login';

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (showErrorExample) {
      setShowErrorExample(false);
      setEmailError(undefined);
      setPasswordError(undefined);
      return;
    }
    const res = onLogin(email, password);
    if (!res.ok) {
      setShowErrorExample(true);
      setEmailError(res.error === 'email' ? 'Revisa el formato del correo.' : undefined);
      setPasswordError(res.error === 'password' ? 'Comprueba tu contraseña.' : undefined);
      return;
    }
    setEmailError(undefined);
    setPasswordError(undefined);
    onNavigate('panel');
  };

  const handleTriggerErrorExample = () => {
    setShowErrorExample(true);
    setEmailError('Revisa el formato del correo.');
    setPasswordError('Comprueba tu contraseña.');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.replace(/\s*·\s*ejemplo$/i, '').trim() || name;
    const res = onRegister(cleanName, email, password, confirmPassword);
    if (!res.ok) {
      setRegisterFeedback(res.message);
      return;
    }
    setRegisterFeedback(undefined);
    onNavigate('login');
  };

  return (
    <div className="bg-[#f4f7fa] min-h-dvh flex flex-col w-full">
      {/* Barra superior */}
      <header className="bg-white border-b border-[#d7e2ea] w-full">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between px-[16px] md:px-[32px] py-[16px]">
          <ForensiaLogo onClick={() => onNavigate('inicio')} />

          <div className="flex items-center gap-[16px]">
            <span className="hidden md:inline font-['Inter:Bold'] font-bold leading-[16px] text-[#506477] text-[11px] tracking-[1.2px] uppercase whitespace-nowrap">
              CUADERNO DIGITAL FORENSE
            </span>
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="hidden md:flex bg-[#142639] hover:bg-[#1d344d] transition-colors items-center min-h-[40px] px-[16px] py-[8px] rounded-[8px] cursor-pointer"
            >
              <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-white text-[14px] whitespace-nowrap">
                Volver al inicio
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="md:hidden bg-white hover:bg-[#f4f7fa] flex items-center min-h-[40px] px-[16px] py-[8px] rounded-[8px] cursor-pointer"
            >
              <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px] whitespace-nowrap">
                Inicio
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-[16px] md:px-[32px] pt-[24px] pb-[40px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-stretch">
          {/* Contexto oscuro izquierdo */}
          <section className="lg:col-span-7 bg-[#0b1a2b] rounded-[20px] p-[24px] md:p-[40px] flex flex-col gap-[16px] lg:min-h-[560px]">
            <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#58e0c4] text-[11px] tracking-[1.2px] uppercase">
              FORENSIA &nbsp;/&nbsp; ESPACIO DE LABORATORIO
            </p>
            <h1 className="font-['Inter:Bold'] font-bold leading-[36px] text-[28px] md:text-[36px] md:leading-[44px] text-white">
              {isLogin ? 'Continúa tu investigación.' : 'Abre tu cuaderno forense.'}
            </h1>
            <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#aec3d3] text-[14px] max-w-[560px]">
              Organiza lo obtenido en el laboratorio, conserva la trazabilidad y prepara el informe
              del caso.
            </p>
            <div className="hidden lg:block bg-[#243952] h-px w-full mt-[8px]" />
            <p className="hidden lg:block font-['Inter:Bold'] font-bold leading-[16px] text-[#58e0c4] text-[11px] tracking-[1.2px] uppercase">
              OLLAMA &nbsp;/&nbsp; LM STUDIO
            </p>
          </section>

          {/* Formulario derecho */}
          <section className="lg:col-span-5 bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] md:p-[32px] flex flex-col gap-[16px] self-start">
            <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
              ACCESO
            </p>
            <h2 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
              {isLogin ? 'Iniciar sesión' : 'Crear cuenta'}
            </h2>
            <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
              {isLogin
                ? 'Accede al espacio de trabajo de ejemplo.'
                : 'Configura tu perfil de perito.'}
            </p>

            {isLogin ? (
              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-[14px] w-full" noValidate>
                {showErrorExample && (
                  <div
                    role="alert"
                    className="bg-[#fdecf0] border border-[#a32841] rounded-[12px] p-[16px] flex flex-col gap-[4px]"
                  >
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#a32841] text-[14px]">
                      No se pudo iniciar sesión
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[20px] text-[#a32841] text-[13px]">
                      Revisa los campos indicados y vuelve a intentarlo.
                    </p>
                  </div>
                )}

                <CampoInput
                  id="login-email"
                  label="Correo electrónico"
                  type="email"
                  value={showErrorExample ? '' : email}
                  onChange={(v) => {
                    setShowErrorExample(false);
                    setEmailError(undefined);
                    setEmail(v);
                  }}
                  placeholder="perito@ejemplo.test"
                  errorText={emailError}
                />

                <CampoInput
                  id="login-password"
                  label="Contraseña"
                  type="password"
                  value={showErrorExample ? '' : password}
                  onChange={(v) => {
                    setShowErrorExample(false);
                    setPasswordError(undefined);
                    setPassword(v);
                  }}
                  placeholder="••••••••••••"
                  errorText={passwordError}
                />

                <div className="flex flex-col gap-[8px] pt-[4px] w-full">
                  <Boton type="submit" estado="Normal" fullWidth>
                    {showErrorExample ? 'Reintentar  →' : 'Entrar al panel  →'}
                  </Boton>
                  <Boton
                    estado="Secundario"
                    fullWidth
                    onClick={() => {
                      setShowErrorExample(false);
                      setEmailError(undefined);
                      setPasswordError(undefined);
                      onNavigate('registro');
                    }}
                  >
                    Crear una cuenta
                  </Boton>
                  {!showErrorExample && (
                    <Boton estado="Secundario" fullWidth onClick={handleTriggerErrorExample}>
                      Ver ejemplo de error
                    </Boton>
                  )}
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-[14px] w-full" noValidate>
                {registerFeedback && (
                  <div
                    role="alert"
                    className="bg-[#fdecf0] border border-[#a32841] rounded-[12px] p-[14px] text-[#a32841] text-[13px] font-['Inter:Medium']"
                  >
                    {registerFeedback}
                  </div>
                )}

                <CampoInput
                  id="reg-name"
                  label="Nombre del perito"
                  value={name}
                  onChange={setName}
                  placeholder="Ana Rivera · ejemplo"
                />
                <CampoInput
                  id="reg-email"
                  label="Correo electrónico"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="perito@ejemplo.test"
                />
                <CampoInput
                  id="reg-password"
                  label="Contraseña"
                  type="password"
                  value={password}
                  onChange={setPassword}
                  placeholder="••••••••••••"
                />
                <CampoInput
                  id="reg-confirm"
                  label="Confirmar contraseña"
                  type="password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  placeholder="••••••••••••"
                />

                <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
                  Usa al menos 12 caracteres. Las dos contraseñas deben coincidir.
                </p>

                <div className="flex flex-col gap-[8px] pt-[4px] w-full">
                  <Boton type="submit" estado="Normal" fullWidth>
                    Crear cuenta &nbsp;→
                  </Boton>
                  <Boton estado="Secundario" fullWidth onClick={() => onNavigate('login')}>
                    Ya tengo una cuenta
                  </Boton>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
