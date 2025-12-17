import { motion } from "framer-motion";
import AnimatedSection from "../../@/components/AnimatedSection";
import { useLanguage } from "../contexts/LanguageContext";

export default function PlayerCard({
  image,
  name,
  realNameEn,
  realNameKr,
  roleEn,
  roleKr,
  game,
  delay = 0,
}) {
  const { language, t } = useLanguage();

  return (
    <AnimatedSection delay={delay}>
      <motion.div
        whileHover={{ y: -10 }}
        className="group relative cursor-target rounded-lg overflow-hidden border border-border hover:border-[red] transition-all duration-500"
      >
        {/* Player Image */}
        <div className="relative h-64 ">
          <motion.img
            src={image}
            alt={name}
            className="w-full h-full object-cover object-[0_-30px]"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          

          {/* Hover Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-[pink]/25 flex items-center justify-center   "
          >
            <span className="font-orbitron text-sm font-bold px-4 py-2 bg-primary text-[red] rounded-md">
              {t("teams.viewTeam")}
            </span>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-4">
          <span className="text-xs text-[red] font-orbitron">{game}</span>
          <h3 className="font-orbitron text-xl font-bold mt-1 group-hover:text-[red] transition-colors">
            {name}
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            {language === "en" ? realNameEn : realNameKr}
          </p>

          <div className="mt-3 pt-3 border-t border-border ">
            <span className="text-xs text-[white] font-orbitron uppercase tracking-wider">
              {language === "en" ? roleEn : roleKr}
            </span>
          </div>
        </div>

        {/* Red accent line */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-primary"
          initial={{ width: 0 }}
          whileHover={{ width: "100%" }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </AnimatedSection>
  );
}
