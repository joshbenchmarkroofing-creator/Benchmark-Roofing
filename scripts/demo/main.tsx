import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { useRoute, navigate } from "./router";
import { NotFoundError } from "./next-navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCTA } from "@/components/MobileCTA";
import { RevealObserver } from "@/components/Reveal";
import { PlaceholderNotice, showNotice, NOTICE_HEIGHT } from "@/components/PlaceholderNotice";
import Home from "@/app/page";
import Services from "@/app/services/page";
import Service from "@/app/services/[slug]/page";
import Materials from "@/app/materials/page";
import Estimator from "@/app/cost-estimator/page";
import About from "@/app/about/page";
import Gallery from "@/app/gallery/page";
import Financing from "@/app/financing/page";
import Areas from "@/app/service-areas/page";
import Area from "@/app/service-areas/[slug]/page";
import Contact from "@/app/contact/page";
import Schedule from "@/app/schedule-inspection/page";
import Faq from "@/app/faq/page";
import Privacy from "@/app/privacy/page";
import NotFound from "@/app/not-found";

type PageFn = (props: { params: Promise<Record<string, string>> }) => React.ReactNode | Promise<React.ReactNode>;
const fixed: Record<string, PageFn> = {
  "/": Home, "/services": Services, "/materials": Materials, "/cost-estimator": Estimator, "/about": About,
  "/gallery": Gallery, "/financing": Financing, "/service-areas": Areas, "/contact": Contact,
  "/schedule-inspection": Schedule, "/faq": Faq, "/privacy": Privacy,
} as unknown as Record<string, PageFn>;

function resolve(path: string): [PageFn, Record<string, string>] | null {
  if (fixed[path]) return [fixed[path], {}];
  let m = path.match(/^\/services\/([\w-]+)$/);
  if (m) return [Service as unknown as PageFn, { slug: m[1] }];
  m = path.match(/^\/service-areas\/([\w-]+)$/);
  if (m) return [Area as unknown as PageFn, { slug: m[1] }];
  return null;
}

function App() {
  const route = useRoute();
  const [view, setView] = useState<{ key: string; node: React.ReactNode } | null>(null);
  useEffect(() => {
    let live = true;
    const r = resolve(route.path);
    const key = route.path + "?" + route.query;
    const render = async () => {
      if (!r) return <NotFound />;
      try {
        return await r[0]({ params: Promise.resolve(r[1]) });
      } catch (e) {
        if (e instanceof NotFoundError) return <NotFound />;
        throw e;
      }
    };
    render().then((node) => live && setView({ key, node }));
    return () => { live = false; };
  }, [route]);

  return (
    <>
      <PlaceholderNotice />
      <Header />
      <main id="main" className="flex-1" key={"main:" + view?.key}>{view?.node}</main>
      <Footer />
      <MobileCTA />
      <RevealObserver key={"reveal:" + view?.key} />
    </>
  );
}

document.documentElement.style.setProperty("--notice-h", showNotice() ? `${NOTICE_HEIGHT}px` : "0px");
document.documentElement.classList.add("antialiased");
document.body.classList.add("flex", "min-h-screen", "flex-col");
const start = (location.hash || "").replace(/^#/, "");
createRoot(document.getElementById("root")!).render(<App />);
navigate(start.startsWith("/") ? start : "/");
