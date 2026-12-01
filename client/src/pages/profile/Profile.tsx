import { FaRegUser, FaUserShield } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { MdOutlineWorkspacePremium } from "react-icons/md";
import { useAppSelector } from "../../stores/storeHook";
import { getUsage } from "../../api/usageApi";
import { useEffect } from "react";

const displayValue = (value: string) => value || "Not available";

export default function Profile() {
  const { firstName, lastName, email, userRole, plan } = useAppSelector((state) => state.user);
  const fullName = [firstName, lastName].filter(Boolean).join(" ") || "Guest";
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "?";

  const profileDetails = [
    { label: "Email", value: displayValue(email), icon: HiOutlineMail },
    { label: "Role", value: displayValue(userRole), icon: FaUserShield },
    { label: "Plan", value: displayValue(plan), icon: MdOutlineWorkspacePremium },
  ];


  return (
    <main className="flex h-full min-h-0 items-center justify-center bg-primary px-5 py-3 sm:px-8 sm:py-4 lg:px-16 lg:py-5">
      <section
        className="relative w-full max-w-4xl overflow-hidden border-3 border-primary bg-secondary px-7 py-6 text-primary shadow-primary sm:px-10 sm:py-8"
        aria-labelledby="profile-title"
      >
        <div className="absolute right-5 top-5 size-4.5 border-3 border-primary bg-tertiary" aria-hidden="true" />
        <div className="absolute bottom-5 left-5 size-4.5 border-3 border-primary bg-tertiary" aria-hidden="true" />

        <header className="flex flex-col items-center border-b-3 border-primary pb-6 text-center sm:flex-row sm:text-left">
          <div
            className="mb-4 flex size-22 shrink-0 items-center justify-center border-3 border-primary bg-primary-inverted font-Archivo-Black text-3xl text-[var(--bg-primary)] shadow-[5px_5px_0_var(--text-primary)] sm:mb-0 sm:mr-7"
            aria-label={`${fullName}'s initials`}
          >
            {initials}
          </div>
          <div>
            <p className="mb-1 font-Oswald text-xs font-bold tracking-[0.18em]">USER PROFILE</p>
            <h1 id="profile-title" className="font-Archivo-Black text-4xl leading-none tracking-tighter uppercase sm:text-6xl">
              {fullName}
            </h1>
            <p className="mt-3 font-Bitcount-Grid-Double text-sm font-bold text-secondary sm:text-base">
              {displayValue(email)}
            </p>
          </div>
        </header>

        <div className="my-6 flex items-center gap-3" aria-hidden="true">
          <div className="h-0.75 flex-1 bg-primary-inverted" />
          <span className="text-xl">✦</span>
          <div className="h-0.75 flex-1 bg-primary-inverted" />
        </div>

        <dl className="grid gap-3 sm:grid-cols-2">
          {profileDetails.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4 border-2 border-primary bg-tertiary p-4 shadow-[4px_4px_0_var(--text-primary)]">
              <Icon className="size-6 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="font-Oswald text-xs font-bold tracking-[0.14em] text-secondary uppercase">{label}</dt>
                <dd className="truncate font-Archivo-Black text-sm tracking-tight sm:text-base" title={value}>{value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <footer className="mt-6 flex items-center justify-center gap-2 border-t-3 border-primary pt-5 font-Oswald text-sm font-bold tracking-[0.14em] uppercase">
          <FaRegUser aria-hidden="true" />
          Account details
        </footer>
      </section>
    </main>
  );
}
