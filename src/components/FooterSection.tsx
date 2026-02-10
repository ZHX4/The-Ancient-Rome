const FooterSection = () => {
  return (
    <footer className="relative py-16 px-6 lg:px-16 border-t border-border/30">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="text-gold-gradient text-xl font-display font-bold tracking-wider">
            ROMA
          </span>
          <span className="text-muted-foreground text-xs tracking-widest uppercase">
            Aeterna
          </span>
        </div>
        <p className="text-muted-foreground text-sm italic font-display">
          "Roma non fu fatta in un giorno"
        </p>
        <p className="text-muted-foreground text-xs">
          © MMXXVI — All roads lead to Rome
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
