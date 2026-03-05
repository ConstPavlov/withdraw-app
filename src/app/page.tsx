import Link from "next/link";

const HomePage = () => (
  <main className="homeWrap">
    <h1 className="homeTitle">Withdraw App</h1>
    <Link href="/withdraw" className="linkButton">
      Перейти к выводу средств
    </Link>
  </main>
);
export default HomePage;
