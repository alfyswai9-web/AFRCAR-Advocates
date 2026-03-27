const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-12">
    <div className="container">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="font-serif text-2xl font-bold">AFRCAR</span>
          <span className="ml-2 font-sans text-sm text-primary-foreground/60">Advocates</span>
        </div>
        <p className="font-sans text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} AFRCAR Advocates. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
