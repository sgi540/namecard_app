import Link from "next/link";

const navigation = [
  { href: "/", label: "Overview" },
  { href: "/request", label: "Request" },
  { href: "/admin", label: "Admin" }
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link className="brand-lockup" href="/">
          <span className="brand-mark">BC</span>
          <span>
            <strong>Business Card Studio</strong>
            <small>Base PDF overlay MVP scaffold</small>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
