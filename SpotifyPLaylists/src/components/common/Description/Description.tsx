import { useTranslation } from "react-i18next";
import { Button } from "../Button/Button";
import styles from "./description.module.scss";

type SectionProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

const Section = ({ title, children, className }: SectionProps) => (
  <section className={`${styles.section}${className ? ` ${className}` : ""}`}>
    <h3>{title}</h3>
    {children}
  </section>
);

export const Description = () => {
  const { t } = useTranslation("description");

  const howSteps = t("how.steps", { returnObjects: true }) as string[];

  const whyParagraphs = [t("why.p1"), t("why.p2")];

  return (
    <div className={styles.description}>
      <div className={styles.hero}>
        <h2>{t("hero.title")}</h2>
        <p className={styles.heroText}>{t("hero.text")}</p>

        <Button className={styles.ctaButton}>{t("hero.cta")}</Button>
      </div>

      <Section title={t("why.title")}>
        {whyParagraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>

      <Section title={t("how.title")}>
        <div className={styles.steps}>
          {howSteps.map((step, idx) => (
            <div key={`${idx}-${step}`} className={styles.step}>
              <span className={styles.stepNumber}>{idx + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t("merge.title")}>
        <p>{t("merge.text")}</p>

        <div className={styles.mergeVisual}>
          <div className={styles.playlistMock}>{t("merge.a")}</div>
          <span className={styles.plus}>+</span>
          <div className={styles.playlistMock}>{t("merge.b")}</div>
          <span className={styles.arrow}>→</span>
          <div className={styles.resultMock}>{t("merge.result")}</div>
        </div>
      </Section>

      <Section title={t("final.title")} className={styles.final}>
        <p>{t("final.text")}</p>
        <Button className={styles.ctaButton}>{t("final.cta")}</Button>
      </Section>
    </div>
  );
};
