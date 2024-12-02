import { cn } from "@/lib/utils";

const Footer = () => {
  return (
    <footer className={cn("py-4 text-center text-sm", "text-gray-600")}>
      <p>
        <span className="font-semibold">linkinPurry</span> © 2024
      </p>
    </footer>
  );
};

export default Footer;
