import Image from "next/image";

export default function Dogs() {
  return (
    <main>
      <h1>Hi this is My first dog Page</h1>
      <Image src="/dog1.jpg" alt="dog alone" width={500} height={500} />
      <Image src="/dog12.jpg" alt="dog pair" width={500} height={500} />
    </main>
  );
}
