import { LoginForm } from '@/features/auth/LoginForm/LoginForm';
import { AuthLogoIcon } from '@/shared/ui/icons';

export function AuthPage() {
  return (
    <main className="m-0 min-h-screen font-sans bg-[#f9f9f9] text-[#232323] grid place-items-center p-6">
      <section className="w-[527px] rounded-[40px] bg-white p-1.5 shadow-lg [box-shadow:0_24px_28px_rgba(0,0,0,0.04)] max-[640px]:w-full max-[640px]:max-w-[527px]">
        <div
          className="rounded-[34px] p-[1px] bg-[linear-gradient(180deg,rgba(237,237,237,1)_19.5%,rgba(237,237,237,0)_100%)]"
          aria-hidden="true"
        >
          <div className="rounded-[34px] bg-white relative">
            <div
              className="absolute inset-0 rounded-[34px] bg-[linear-gradient(180deg,rgba(35,35,35,0.03)_0%,rgba(35,35,35,0)_50%)]"
              aria-hidden="true"
            />

            <div className="relative p-12 flex flex-col gap-8 max-[640px]:py-9 max-[640px]:px-6 items-center">
              <div
                className="rounded-full p-[1px] bg-[linear-gradient(180deg,rgba(237,237,237,0.7)_0%,rgba(237,237,237,0)_70%)] mx-auto"
                aria-hidden="true"
              >
                <div
                  className="w-[52px] h-[52px] rounded-full grid place-items-center bg-white bg-[linear-gradient(180deg,rgba(35,35,35,0)_50%,rgba(35,35,35,0.06)_100%),#fff] shadow-[0_12px_7px_rgba(0,0,0,0.03),0_0_0_2px_#fff]"
                  aria-hidden="true"
                >
                  <div className="w-[35px] h-[34px] flex items-end justify-center gap-[1.6px]">
                    <AuthLogoIcon />
                  </div>
                </div>
              </div>

              <header className="flex flex-col gap-3 text-center">
                <h1 className="m-0 text-[40px] font-semibold leading-tight tracking-tight tracking-[-0.6px]">
                  Добро пожаловать!
                </h1>
                <p className="m-0 text-[18px] font-medium leading-normal text-[#e0e0e0]">
                  Пожалуйста, авторизируйтесь
                </p>
              </header>

              <LoginForm />

              <a
                href="#"
                className="text-center text-[#6c6c6c] no-underline text-lg leading-normal cursor-pointer"
              >
                Нет аккаунта? <b className="text-[#242EDB] underline">Создать</b>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
