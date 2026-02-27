import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="p-6">
        <h1 className="text-3xl font-semibold mb-4">Welcome to Organic Products Store</h1>
        <p>Shop the freshest organic products directly from farmers.</p>
      </main>
    </>
  );
}
