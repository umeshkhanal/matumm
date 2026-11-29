import { Link } from "react-router-dom";
import { cx } from "../../utils/format";
import { assets } from "../../assets/assets";

export default function Logo({ dark = false, className }) {
  return (
    <Link
      to="/"
      className={cx("group inline-flex items-center gap-2.5", className)}
      aria-label="Matumm Tech home"
    >
      <img
        src={assets.logoname}
        alt="MATUMM TECH"
        className="h-11 w-auto object-contain"
      />
    </Link>
  );
}
