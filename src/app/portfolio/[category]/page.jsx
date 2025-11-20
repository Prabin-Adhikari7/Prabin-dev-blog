import Image from "next/image";
import styles from "./page.module.css";
import Button from "../../../components/button/Button";
import { items } from "./data";
import { notFound } from "next/navigation";

// Get category data
const getData = (category) => {
  const data = items[category];
  if (!data) return notFound();
  return data;
};

export default async function Category({ params }) {
  const { category } = await params; // IMPORTANT 
  const data = getData(category);

  return (
    <div className={styles.container}>
      <h1 className={styles.catTitle}>{category}</h1>

      {data.map((item) => (
        <div className={styles.item} key={item.id}>
          <div className={styles.content}>
            <h1 className={styles.title}>{item.title}</h1>
            <p className={styles.desc}>{item.desc}</p>
            <Button text="See More" url="#" />
          </div>

          <div className={styles.imgContainer}>
            <Image
              className={styles.img}
              src={item.image}
              alt={item.title}
              fill
            />
          </div>
        </div>
      ))}
    </div>
  );
}
