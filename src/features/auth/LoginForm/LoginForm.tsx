import { useLoginFormModel } from './model/useLoginFormModel';
import { CloseIcon, CheckboxIcon, EyeIcon, LockIcon, UserIcon } from '@/shared/ui/icons';

export function LoginForm() {
  const {
    username,
    setUsername,
    password,
    setPassword,
    remember,
    setRemember,
    showPassword,
    setShowPassword,
    error,
    isSubmitting,
    handleSubmit,
    clearLogin,
  } = useLoginFormModel();

  return (
    <form
      className="form flex flex-col gap-5 w-[399px]"
      action="#"
      method="post"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="fields flex flex-col gap-4">
        <label className="field-group flex flex-col gap-1.5">
          <span className="field-label text-lg font-medium leading-normal tracking-[-0.27px]">
            Логин
          </span>
          <span className="input-wrap rounded-xl border-[1.5px] border-[#ededed] bg-white flex items-center gap-3.5 py-3.5 px-4 max-[640px]:w-full">
            <UserIcon />

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-label="Логин"
              autoComplete="username"
              className="border-0 outline-none w-full p-0 font-medium text-lg text-[#232323] bg-transparent tracking-[-0.27px] leading-[1.5]"
            />
            <button
              type="button"
              className="clear border-0 p-0 bg-transparent text-[#c9c9c9] w-6 h-6 grid place-items-center cursor-pointer"
              aria-label="Очистить"
              onClick={clearLogin}
            >
              <CloseIcon className="w-[18px] h-[18px]" />
            </button>
          </span>
        </label>

        <label className="field-group flex flex-col gap-1.5">
          <span className="field-label text-lg font-medium leading-normal tracking-[-0.27px]">
            Пароль
          </span>
          <span className="input-wrap rounded-xl border-[1.5px] border-[#ededed] bg-white flex items-center gap-3.5 py-3.5 px-4 max-[640px]:w-full">
            <LockIcon className="icon w-6 h-6 text-[#c9c9c9] shrink-0" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-label="Пароль"
              autoComplete="current-password"
              className="border-0 outline-none w-full p-0 font-medium text-lg text-[#232323] bg-transparent tracking-[-0.27px] leading-[1.5]"
            />
            <button
              type="button"
              className="eye border-0 p-0 bg-transparent text-[#c9c9c9] w-6 h-6 grid place-items-center cursor-pointer"
              aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
              onClick={() => setShowPassword((v) => !v)}
            >
              <EyeIcon className="w-[18px] h-[18px]" />
            </button>
          </span>
        </label>
      </div>

      {error && (
        <p className="form-error" style={{ margin: 0, color: '#c00', fontSize: 14 }}>
          {error}
        </p>
      )}

      <label className="remember flex items-center gap-2.5 text-[#9c9c9c] text-base font-medium leading-normal relative">
        <span className="checkbox w-6 h-6 text-[#ededed]" aria-hidden="true">
          <CheckboxIcon className="w-full h-full" />
        </span>
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
          className="absolute opacity-0 pointer-events-none"
        />
        <span>Запомнить данные</span>
      </label>

      <div className="actions flex flex-col gap-4">
        <button
          className="submit w-full rounded-xl border border-[#367aff] py-4 px-2 text-white font-semibold text-lg tracking-[-0.18px] leading-[1.2] [background:linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.12)_100%),#242edb] shadow-[0_8px_7px_rgba(54,122,255,0.03)] cursor-pointer"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Вход...' : 'Войти'}
        </button>
        <div className="divider w-full flex items-center gap-2.5" role="separator" aria-label="или">
          <span className="h-px flex-1 bg-[#ededed]" />
          <em className="not-italic text-[#ebebeb] text-base font-medium leading-normal">или</em>
          <span className="h-px flex-1 bg-[#ededed]" />
        </div>
      </div>
    </form>
  );
}
