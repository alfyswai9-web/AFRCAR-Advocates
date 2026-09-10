import afrcarLogoDark from "@/assets/afrcar-logo-dark.png";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-12">
    <div className="container">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <img src={afrcarLogoDark} alt="AFRCAR Advocates logo" width={44} height={48} />
          <div className="leading-none">
            <span className="font-serif text-2xl font-bold">AFRCAR</span>
            <span className="block font-sans text-sm text-primary-foreground/60 mt-0.5">Advocates</span>
          </div>
        </div>
        <p className="font-sans text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} AFRCAR Advocates. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
