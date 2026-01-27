import styles from "./list.module.scss";
export const List = ({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) => {
  return (
    <div className={styles.list}>
      <div className={styles.listTitle}>{title}</div>
      <div className={styles.listContent}>{children}</div>
    </div>
  );
};
