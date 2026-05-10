import Image from "next/image";

export default function Cats() {
  return (
    <main>
      <h1>Hi👋🏾This is my first Cats page 🐈</h1>
      <Image src="/cat.jpg" alt="cat-flower" width={500} height={500} />
      <Image src="/cat2.jpg" alt="cat-wild" width={500} height={500} />
    </main>
  );
}
